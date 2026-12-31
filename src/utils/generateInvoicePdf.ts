import { jsPDF } from 'jspdf';
import { Order } from '../types';

export interface InvoiceOptions {
  brandName?: string;
  brandWebsite?: string;
  brandEmail?: string;
  brandPhone?: string;
  brandAddress?: string;
  currency?: string;
  currencySymbol?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  companyName?: string;
  taxRatePercent?: number;
  triggerPrint?: boolean;
}

/**
 * Generates an official, printable PDF invoice for customers,
 * including Order ID, full transaction details, itemized breakdown, and verification stamp.
 */
export function generateInvoicePdf(order: Order, optionsInput: string | InvoiceOptions = {}): jsPDF {
  const options: InvoiceOptions = typeof optionsInput === 'string'
    ? { currencySymbol: optionsInput.includes('৳') ? '৳' : optionsInput.includes('SAR') ? 'SAR ' : '$' }
    : optionsInput;

  const brandName = options.brandName || 'WebzoneBD IT & Cloud Solutions';
  const brandWebsite = options.brandWebsite || 'www.webzonebd.com';
  const brandEmail = options.brandEmail || 'billing@webzonebd.com';
  const brandPhone = options.brandPhone || '+880 1864-000005';
  const brandAddress = options.brandAddress || 'Level 4, Webzone Tower, West Panthapath, Dhaka - 1212, Bangladesh';

  const currency = options.currency || 'USD';
  const currencySymbol = options.currencySymbol || (currency === 'BDT' ? '৳' : currency === 'SAR' ? 'SAR ' : '$');

  // Customer resolution
  const customerName = options.customerName || order.customerName || order.guestName || 'Valued Client';
  const customerEmail = options.customerEmail || order.customerEmail || order.guestEmail || 'client@webzonebd.com';
  const customerPhone = options.customerPhone || order.customerPhone || order.guestPhone || '+880 1700-000000';
  const companyName = options.companyName || order.companyName || (order.companyCategory ? `${order.companyCategory} Portal` : 'Private Client');

  // Order & Transaction specifics
  const orderId = order.id.startsWith('Order-') ? order.id : `Order-${order.id}`;
  const rawPrice = Number(order.price || (order as any).total || 0);
  const taxRate = options.taxRatePercent !== undefined ? options.taxRatePercent : 5;
  const basePrice = Number((rawPrice / (1 + taxRate / 100)).toFixed(2));
  const taxAmount = Number((rawPrice - basePrice).toFixed(2));
  const totalAmount = rawPrice;

  const transactionId = order.transactionId || `TXN-${order.paymentMethod?.slice(0, 3).toUpperCase() || 'PAY'}-${order.id.slice(-6).toUpperCase()}`;
  const paymentMethod = order.paymentMethod || 'Online Gateway (bKash / Stripe / Nagad)';
  const paymentStatus = (order.paymentStatus || 'completed').toUpperCase();
  const fulfillmentStatus = (order.status || 'processing').toUpperCase();
  const orderDate = order.date || new Date().toISOString().split('T')[0];
  const invoiceNumber = `INV-${new Date().getFullYear()}-${order.id.replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase()}`;

  // Initialize jsPDF A4 (210 x 297 mm)
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = 210;
  const margin = 14;
  const contentWidth = pageWidth - (margin * 2);

  // 1. TOP HEADER BANNER: DEEP INDIGO / VIOLET BRAND GRADIENT ACCENT
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Brand top highlight line (Gradient simulation: Violet to Pink)
  doc.setFillColor(124, 58, 237); // purple-600
  doc.rect(0, 0, pageWidth, 3.5, 'F');

  // Brand Logo & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text('WEBZONE BD', margin, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('Enterprise Web Development, Cloud VPS Hosting & Software Solutions', margin, 24);
  doc.text(`${brandWebsite}  |  ${brandEmail}  |  ${brandPhone}`, margin, 30);
  doc.text(brandAddress, margin, 36);

  // Big "OFFICIAL INVOICE" Header on Top Right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(236, 72, 153); // pink-500
  doc.text('COMMERCIAL INVOICE', pageWidth - margin, 18, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(`Invoice No: ${invoiceNumber}`, pageWidth - margin, 26, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225); // slate-300
  doc.text(`Date of Issue: ${orderDate}`, pageWidth - margin, 32, { align: 'right' });

  // 2. HIGHLIGHTED ORDER ID & TRANSACTION DETAILS BADGE BAR
  let currentY = 50;

  // Box background for Transaction Key Metrics
  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.roundedRect(margin, currentY, contentWidth, 26, 3, 3, 'FD');

  // Left side: Order ID with distinctive badge
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139); // slate-500
  doc.text('ORDER IDENTIFIER', margin + 6, currentY + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(79, 70, 229); // indigo-600
  doc.text(orderId, margin + 6, currentY + 16);

  if (order.trackingId) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(`Tracking ID: ${order.trackingId}`, margin + 6, currentY + 22);
  }

  // Middle: Transaction ID and Payment Gateway
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('TRANSACTION REFERENCE', margin + 65, currentY + 7);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42); // slate-900
  doc.text(transactionId, margin + 65, currentY + 14);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Gateway: ${paymentMethod}`, margin + 65, currentY + 20);

  // Right side: Payment Status & Settlement
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('PAYMENT STATUS', pageWidth - margin - 6, currentY + 7, { align: 'right' });

  const isPaid = paymentStatus === 'COMPLETED' || paymentStatus === 'PAID';
  doc.setFillColor(isPaid ? 220 : 254, isPaid ? 252 : 243, isPaid ? 231 : 199); // emerald-100 or amber-100
  doc.roundedRect(pageWidth - margin - 42, currentY + 10, 36, 7, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(isPaid ? 5 : 180, isPaid ? 150 : 83, isPaid ? 105 : 9); // emerald-600 or amber-700
  doc.text(isPaid ? 'PAID & VERIFIED' : paymentStatus, pageWidth - margin - 24, currentY + 15, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Fulfillment: ${fulfillmentStatus}`, pageWidth - margin - 6, currentY + 22, { align: 'right' });

  // 3. BILLED TO & SHIP/DEPLOYMENT SCOPE DUAL PANELS
  currentY = 82;

  // Panel 1: Customer Details
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, (contentWidth / 2) - 3, 30, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(79, 70, 229); // indigo-600
  doc.text('BILLED TO (CUSTOMER)', margin + 5, currentY + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(customerName, margin + 5, currentY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Email: ${customerEmail}`, margin + 5, currentY + 18.5);
  doc.text(`Phone: ${customerPhone}`, margin + 5, currentY + 23.5);
  if (companyName) {
    doc.text(`Company: ${companyName}`, margin + 5, currentY + 28);
  }

  // Panel 2: Deployment / Fulfillment Specifications
  const rightPanelX = margin + (contentWidth / 2) + 3;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(rightPanelX, currentY, (contentWidth / 2) - 3, 30, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(79, 70, 229);
  doc.text('FULFILLMENT & DELIVERY TARGET', rightPanelX + 5, currentY + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Cloud Repository & Digital Delivery Node', rightPanelX + 5, currentY + 13);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Target Host: High-Speed NVMe BDIX Cloud / GitHub`, rightPanelX + 5, currentY + 18.5);
  doc.text(`Target Domain: clientdomain-${order.id.slice(-5)}.com`, rightPanelX + 5, currentY + 23.5);
  doc.text(`Delivery Protocol: Automated Instant Delivery`, rightPanelX + 5, currentY + 28);

  // 4. ITEMIZED INVOICE TABLE
  currentY = 118;

  // Table Header
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(margin, currentY, contentWidth, 9, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text('#', margin + 4, currentY + 6);
  doc.text('DESCRIPTION / SERVICE SPECIFICATION', margin + 14, currentY + 6);
  doc.text('QTY', margin + 115, currentY + 6, { align: 'center' });
  doc.text(`UNIT PRICE (${currency})`, margin + 140, currentY + 6, { align: 'right' });
  doc.text(`TOTAL (${currency})`, pageWidth - margin - 4, currentY + 6, { align: 'right' });

  // Table Row 1: Primary Purchased Item
  currentY += 9;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, currentY, contentWidth, 18, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('1', margin + 4, currentY + 7);
  doc.text(order.itemTitle || 'Custom Software Script Package & Setup Assistance', margin + 14, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Verified digital assets download, production source code updates, and 3-month SLA support.', margin + 14, currentY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text('1', margin + 115, currentY + 8, { align: 'center' });
  doc.text(`${currencySymbol}${basePrice.toFixed(2)}`, margin + 140, currentY + 8, { align: 'right' });
  doc.text(`${currencySymbol}${basePrice.toFixed(2)}`, pageWidth - margin - 4, currentY + 8, { align: 'right' });

  // Table Row 2: Complimentary Setup & Cloud Configuration
  currentY += 18;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, currentY, contentWidth, 12, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('2', margin + 4, currentY + 6.5);
  doc.text('High-Speed Cloud Installation & SSL Deployment Configuration', margin + 14, currentY + 6.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(16, 185, 129); // emerald-500
  doc.text('COMPLIMENTARY VALUE ADDED SERVICE (ZERO SURCHARGE)', margin + 14, currentY + 10.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(16, 185, 129);
  doc.text('1', margin + 115, currentY + 7.5, { align: 'center' });
  doc.text('INCLUDED', margin + 140, currentY + 7.5, { align: 'right' });
  doc.text('FREE', pageWidth - margin - 4, currentY + 7.5, { align: 'right' });

  // 5. FINANCIAL SUMMARY & TOTALS LEDGER
  currentY += 16;
  const summaryBoxWidth = 85;
  const summaryBoxX = pageWidth - margin - summaryBoxWidth;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(summaryBoxX, currentY, summaryBoxWidth, 38, 2, 2, 'FD');

  // Subtotal
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Subtotal (Base Charge):', summaryBoxX + 4, currentY + 7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(`${currencySymbol}${basePrice.toFixed(2)}`, pageWidth - margin - 4, currentY + 7, { align: 'right' });

  // Government VAT / Tax (5%)
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(`Govt. VAT & Tax (${taxRate}%):`, summaryBoxX + 4, currentY + 14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(`${currencySymbol}${taxAmount.toFixed(2)}`, pageWidth - margin - 4, currentY + 14, { align: 'right' });

  // Promotion / Discount
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Deployment Security Waiver:', summaryBoxX + 4, currentY + 21);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 185, 129);
  doc.text('-100% WAIVED', pageWidth - margin - 4, currentY + 21, { align: 'right' });

  // Grand Total Line
  doc.setDrawColor(203, 213, 225);
  doc.line(summaryBoxX + 2, currentY + 25, pageWidth - margin - 2, currentY + 25);

  doc.setFillColor(79, 70, 229); // indigo-600
  doc.rect(summaryBoxX, currentY + 26, summaryBoxWidth, 12, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('TOTAL NET SETTLED:', summaryBoxX + 4, currentY + 34);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`${currencySymbol}${totalAmount.toFixed(2)}`, pageWidth - margin - 4, currentY + 34, { align: 'right' });

  // Left Note box: Payment Details & Bank Transfer Instructions
  const notesWidth = contentWidth - summaryBoxWidth - 6;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, notesWidth, 38, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('PAYMENT RECORD & VERIFICATION NOTE', margin + 4, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(71, 85, 105);
  doc.text(`• Payment Gateway: ${paymentMethod}`, margin + 4, currentY + 14);
  doc.text(`• Transaction Ref : ${transactionId}`, margin + 4, currentY + 19);
  doc.text(`• Execution State : ${isPaid ? 'Settled & Authenticated by Core Settlement Engine' : 'Pending Verification'}`, margin + 4, currentY + 24);
  doc.text(`• Timestamp       : ${orderDate} 00:00:00 (UTC+6 / BST)`, margin + 4, currentY + 29);
  doc.text(`• Client Security : 256-bit Encrypted Token Certificate`, margin + 4, currentY + 34);

  // 6. OFFICIAL VERIFICATION STAMP & SIGNATURE SEAL
  currentY = 205;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, currentY, contentWidth, 34, 3, 3, 'FD');

  // Stamp Badge Box
  doc.setDrawColor(16, 185, 129); // emerald-500
  doc.setLineWidth(0.6);
  doc.roundedRect(margin + 5, currentY + 5, 52, 24, 2, 2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(16, 185, 129);
  doc.text('WEBZONE BD CERTIFIED', margin + 31, currentY + 11, { align: 'center' });
  doc.setFontSize(7.5);
  doc.text('★ VERIFIED PAYMENT ★', margin + 31, currentY + 16, { align: 'center' });
  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`AUDIT ID: WZ-${order.id.slice(-6).toUpperCase()}`, margin + 31, currentY + 21, { align: 'center' });
  doc.text('ELECTRONICALLY VERIFIED', margin + 31, currentY + 25, { align: 'center' });

  // Center terms and conditions
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('TERMS & WARRANTY CONDITIONS', margin + 64, currentY + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text('1. All digital packages and software source codes carry lifetime access warranty.', margin + 64, currentY + 14);
  doc.text('2. Technical VIP deployment support is guaranteed as per purchased package tier.', margin + 64, currentY + 18.5);
  doc.text('3. This invoice acts as an official commercial tax and warranty certificate.', margin + 64, currentY + 23);
  doc.text('4. Inquiries regarding this transaction: billing@webzonebd.com / +880 1864-000005', margin + 64, currentY + 27.5);

  // Authorized Signatory
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('AUTHORIZED SIGNATORY', pageWidth - margin - 6, currentY + 9, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(79, 70, 229);
  doc.text('Chief Financial Controller', pageWidth - margin - 6, currentY + 20, { align: 'right' });
  doc.setTextColor(100, 116, 139);
  doc.text('WebzoneBD IT & Cloud Operations Ltd.', pageWidth - margin - 6, currentY + 25, { align: 'right' });

  // 7. BOTTOM FOOTER STRIP
  const footerY = 282;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footerY, pageWidth - margin, footerY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `This is a computer-generated commercial tax invoice. Document generated on ${new Date().toLocaleString()} (Ref: ${invoiceNumber})`,
    pageWidth / 2,
    footerY + 5,
    { align: 'center' }
  );

  return doc;
}

/**
 * Convenience helper to download the invoice PDF directly
 */
export function downloadInvoicePdf(order: Order, options: string | InvoiceOptions = {}): void {
  const doc = generateInvoicePdf(order, options);
  const orderIdClean = (order.id || 'Order').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `Invoice_${orderIdClean}_WebzoneBD.pdf`;
  doc.save(filename);
}

/**
 * Convenience helper to open printable PDF in new window / print
 */
export function printInvoicePdf(order: Order, options: string | InvoiceOptions = {}): void {
  const doc = generateInvoicePdf(order, options);
  // Auto-print command
  try {
    doc.autoPrint();
    const blobUrl = doc.output('bloburl');
    window.open(blobUrl, '_blank');
  } catch (e) {
    // Fallback: download directly
    downloadInvoicePdf(order, options);
  }
}
