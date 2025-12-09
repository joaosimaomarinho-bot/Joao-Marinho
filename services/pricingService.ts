import { QuoteParams, QuoteResult, ProductType } from '../types';

/**
 * MOCK PRICE TABLE
 * This logic should be replaced by your actual supplier table later.
 */
export const calculateEstimate = (params: QuoteParams): QuoteResult => {
  const { productType, quantity, width, height } = params;

  let baseUnitPrice = 0;
  let details = '';

  // Basic logic for demonstration
  if (productType.includes(ProductType.FLAG) || productType.toLowerCase().includes('bandeira')) {
    // Example: Flags calculated by Area (m2)
    const area = width * height;
    const pricePerM2 = 25.00; // Example price
    baseUnitPrice = area * pricePerM2;
    details = `Cálculo baseado em ${area.toFixed(2)}m² a €${pricePerM2}/m².`;
  } else if (productType.includes(ProductType.SCARF) || productType.toLowerCase().includes('cachecol')) {
    // Example: Scarves fixed unit price
    baseUnitPrice = 12.50;
    details = `Preço base unitário para cachecóis personalizados.`;
  } else if (productType.includes(ProductType.BANNER) || productType.toLowerCase().includes('estandarte')) {
    baseUnitPrice = 35.00; // Fixed start price
    details = `Preço base para estandartes verticais.`;
  } else {
    baseUnitPrice = 20.00; // Fallback
    details = `Estimativa genérica.`;
  }

  // Apply Quantity Discounts
  let discountMultiplier = 1;
  if (quantity >= 10) discountMultiplier = 0.90; // 10% off
  if (quantity >= 50) discountMultiplier = 0.80; // 20% off
  if (quantity >= 100) discountMultiplier = 0.70; // 30% off

  const finalUnitPrice = baseUnitPrice * discountMultiplier;
  const totalPrice = finalUnitPrice * quantity;

  if (discountMultiplier < 1) {
    details += ` Inclui desconto de quantidade de ${(1 - discountMultiplier) * 100}%.`;
  }

  return {
    unitPrice: parseFloat(finalUnitPrice.toFixed(2)),
    totalPrice: parseFloat(totalPrice.toFixed(2)),
    currency: 'EUR',
    details
  };
};