import React, { useState, useRef, useEffect } from 'react';
import { createChatSession, handleToolCall } from '../services/geminiService';
import { ChatMessage } from '../types';

const QuoteAgent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Olá! Sou o assistente virtual da Ultras Kingdom. Estou aqui para ajudar a criar a tua bandeira ou cachecol personalizado. O que tens em mente hoje?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize chat session on mount
  useEffect(() => {
    try {
      const session = createChatSession();
      setChatSession(session);
    } catch (error) {
      console.error("Failed to init chat:", error);
    }
  }, []);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatSession) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let response = await chatSession.sendMessage(userMsg.text);
      let text = response.response.text();
      
      // Handle Function Calling loop
      // Note: Current SDK allows accessing functionCalls directly.
      // A simpler loop for prototype: check if tool call exists, execute it, send result back.
      
      const functionCalls = response.response.functionCalls();
      
      if (functionCalls && functionCalls.length > 0) {
          // There is a tool call
          const call = functionCalls[0];
          const toolResult = handleToolCall(call);
          
          // Send tool result back to model
          const toolResponse = await chatSession.sendMessage([
            {
              functionResponse: {
                name: call.name,
                response: { result: toolResult }
              }
            }
          ]);
          
          // Get final text after tool execution
          text = toolResponse.response.text();
      }

      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: text,
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, modelMsg]);

    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'system',
        text: 'Desculpe, ocorreu um erro ao processar o seu pedido. Por favor, tente novamente.',
        isError: true,
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="quote" className="py-20 bg-gradient-to-b from-uk-dark to-uk-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white uppercase mb-2">
            Orçamento <span className="text-uk-gold">Inteligente</span>
          </h2>
          <p className="text-gray-400">
            Fala com o nosso assistente para obter uma estimativa imediata para o teu material.
          </p>
        </div>

        <div className="bg-uk-black border border-uk-gray rounded-lg shadow-2xl overflow-hidden flex flex-col h-[600px]">
          {/* Chat Window */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-neutral-900/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-lg px-4 py-3 ${
                    msg.role === 'user'
                      ? 'bg-uk-gold text-uk-black font-medium rounded-br-none'
                      : msg.isError 
                        ? 'bg-red-900/50 text-red-200 border border-red-800'
                        : 'bg-uk-gray text-gray-100 rounded-bl-none border border-gray-700'
                  }`}
                >
                  {msg.role === 'model' && (
                    <div className="text-xs text-uk-gold mb-1 font-bold uppercase tracking-wider">
                      Ultras Agent
                    </div>
                  )}
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-uk-gray rounded-lg rounded-bl-none px-4 py-3 flex items-center gap-2 border border-gray-700">
                  <div className="w-2 h-2 bg-uk-gold rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-uk-gold rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-uk-gold rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-uk-dark border-t border-uk-gray">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ex: Quero 20 cachecóis personalizados..."
                disabled={isLoading}
                className="flex-1 bg-uk-black text-white border border-uk-gray rounded-md px-4 py-3 focus:outline-none focus:border-uk-gold transition-colors placeholder-gray-600 disabled:opacity-50"
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-uk-gold text-uk-black font-bold uppercase px-6 py-3 rounded-md hover:bg-uk-goldhover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Enviar
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              *Os preços apresentados são estimativos. O valor final depende da complexidade do design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteAgent;