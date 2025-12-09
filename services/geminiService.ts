import { GoogleGenAI, FunctionDeclaration, Type, Tool } from "@google/genai";
import { calculateEstimate } from "./pricingService";
import { QuoteParams } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize Gemini Client
// Note: In a real production app, API calls should go through a backend to hide the Key.
// For this prototype, we assume the environment variable is injected safely.
const ai = new GoogleGenAI({ apiKey: API_KEY });

// Define the Tool for Price Calculation
const calculateQuoteTool: FunctionDeclaration = {
  name: 'calculateQuote',
  description: 'Calculates a price estimate for custom merchandise (flags, scarves, banners) based on dimensions and quantity.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      productType: {
        type: Type.STRING,
        description: 'The type of product (e.g., Bandeira, Cachecol, Estandarte).',
      },
      quantity: {
        type: Type.NUMBER,
        description: 'The number of items ordered.',
      },
      width: {
        type: Type.NUMBER,
        description: 'The width of the item in meters (if applicable, otherwise 0).',
      },
      height: {
        type: Type.NUMBER,
        description: 'The height of the item in meters (if applicable, otherwise 0).',
      },
    },
    required: ['productType', 'quantity'],
  },
};

const tools: Tool[] = [{ functionDeclarations: [calculateQuoteTool] }];

const systemInstruction = `
Você é o Agente de Vendas Oficial da 'Ultras Kingdom Shop'.
A sua missão é ajudar adeptos, claques e grupos organizados a criar merchandising personalizado (Bandeiras, Cachecóis, Estandartes).

**Seu Tom de Voz:**
- Profissional, mas apaixonado pela cultura de bancada/ultras.
- Direto e prestável.
- Use "nós" para falar pela marca.

**Fluxo de Conversa:**
1. Entenda o que o cliente quer (tipo de produto, ideia de design).
2. Para dar um orçamento, você PRECISA saber:
   - Quantidade.
   - Dimensões (para bandeiras/estandartes).
   - Tipo de material (se o cliente perguntar, diga que temos Cetim e Poliéster de alta qualidade).
3. Quando tiver os dados (Quantidade e Dimensões), CHAME a função 'calculateQuote'. NÃO invente preços aleatórios.
4. Apresente o valor devolvido pela ferramenta e explique que é uma estimativa sujeita a confirmação final com o design.

**Sobre a Marca:**
- Focada em design exclusivo.
- Alta personalização.
- Trabalhos anteriores visíveis no portfólio.

Se o utilizador perguntar algo fora do contexto da loja, traga a conversa de volta para o merchandising de forma educada.
`;

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      tools,
      temperature: 0.7, 
    },
  });
};

export const handleToolCall = (functionCall: any) => {
  const { name, args } = functionCall;
  
  if (name === 'calculateQuote') {
    const params: QuoteParams = {
      productType: args.productType,
      quantity: args.quantity,
      width: args.width || 1, // Default defaults if missing logic inside tool definition wasn't enough
      height: args.height || 1,
    };
    
    const result = calculateEstimate(params);
    return result;
  }
  
  return { error: 'Função desconhecida' };
};