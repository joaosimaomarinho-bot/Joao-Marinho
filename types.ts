export interface PortfolioItem {
  id: number;
  title: string;
  category: 'Bandeiras' | 'Cachecóis' | 'Estandartes' | 'Outros';
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  isError?: boolean;
  timestamp: number;
}

// Pricing structures to simulate the table you will provide later
export interface PriceConfig {
  basePrice: number;
  materialFactor: number; // 1.0 for standard, 1.2 for premium
  bulkDiscount: number; // Percentage off per 10 units
}

export enum ProductType {
  FLAG = 'Bandeira',
  SCARF = 'Cachecol',
  BANNER = 'Estandarte'
}

export interface QuoteParams {
  productType: string;
  quantity: number;
  width: number; // meters
  height: number; // meters
}

export interface QuoteResult {
  totalPrice: number;
  unitPrice: number;
  currency: string;
  details: string;
}