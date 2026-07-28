import jsPDF from 'jspdf';
import { Booking } from '../types';
import { formatFRW } from './currency';

export function generateInvoicePDF(booking: Booking): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // Color Palette
  const primaryColor = [15, 23, 42]; // Slate 900
  const accentColor = [217, 119, 6]; // Amber 600
  const secondaryColor = [71, 85, 105]; // Slate 600
  const lightBg = [248, 250, 252]; // Slate 50

  // Header Banner
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 35, 'F');

  // Brand Name & Tagline
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('AUTOSTAY', 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(217, 119, 6);
  doc.text('LUXURY RENTALS & CONCIERGE SERVICES', 15, 25);

  // Invoice Title Right Aligned
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text('OFFICIAL INVOICE RECEIPT', 195, 18, { align: 'right' });

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`ID: ${booking.id}`, 195, 25, { align: 'right' });

  let y = 45;

  // Status Banner
  doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
  doc.roundedRect(15, y, 180, 24, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('RESERVATION & PAYMENT CONFIRMATION', 22, y + 9);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(`Issued On: ${booking.bookingDate} | Admin Verification: Approved`, 22, y + 17);

  // Status Stamp Right
  if (booking.paymentConfirmed || booking.status === 'confirmed' || booking.status === 'completed' || booking.status === 'active') {
    doc.setFillColor(22, 101, 52); // Green
    doc.roundedRect(140, y + 5, 48, 14, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('PAYMENT CONFIRMED', 164, y + 13, { align: 'center' });
  } else {
    doc.setFillColor(180, 83, 9); // Amber
    doc.roundedRect(140, y + 5, 48, 14, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('PENDING CONFIRMATION', 164, y + 13, { align: 'center' });
  }

  y += 34;

  // Two Column Customer & Provider Info
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('CUSTOMER DETAILS', 15, y);
  doc.text('ISSUED BY', 115, y);

  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);

  // Customer Details
  doc.text(`Name: ${booking.userName}`, 15, y);
  doc.text(`Email: ${booking.userEmail}`, 15, y + 5);
  doc.text(`Phone: ${booking.userPhone}`, 15, y + 10);
  if (booking.idNumber) {
    doc.text(`ID Number: ${booking.idNumber}`, 15, y + 15);
  } else if (booking.userProfile?.idNumber) {
    doc.text(`ID Number: ${booking.userProfile.idNumber}`, 15, y + 15);
  }

  // Provider Details
  doc.text('AutoStay Concierge Ltd.', 115, y);
  doc.text('KG 7 Ave, Kigali City Center, Rwanda', 115, y + 5);
  doc.text('Support: concierge@autostay.rw', 115, y + 10);
  doc.text('Phone: +250 788 555 019', 115, y + 15);

  y += 28;

  // Reservation Details Section
  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, 180, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('DESCRIPTION / ITEM', 20, y + 5.5);
  doc.text('DATES & DURATION', 115, y + 5.5);
  doc.text('AMOUNT (FRW)', 188, y + 5.5, { align: 'right' });

  y += 12;

  // Primary Listing Item
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(booking.itemTitle, 20, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
  doc.text(`Type: ${booking.listingType.toUpperCase()} | Location: ${booking.location}`, 20, y + 5);
  doc.text(`Rate: ${formatFRW(booking.dailyRate)} / day x ${booking.totalDays} day(s)`, 20, y + 10);

  doc.text(`${booking.startDate} to ${booking.endDate}`, 115, y + 5);
  doc.text(`Total: ${booking.totalDays} Day(s)`, 115, y + 10);

  const baseItemTotal = booking.dailyRate * booking.totalDays;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(formatFRW(baseItemTotal), 188, y + 5, { align: 'right' });

  y += 18;

  // Extra Services list if any
  if (booking.selectedServices && booking.selectedServices.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text('ADDITIONAL CONCIERGE SERVICES:', 20, y);
    y += 6;

    booking.selectedServices.forEach((srv) => {
      let srvPrice = srv.price;
      if (srv.priceUnit === 'per_day') {
        srvPrice = srv.price * booking.totalDays;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);
      doc.text(`+ ${srv.title} (${srv.priceUnit.replace('_', ' ')})`, 25, y);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(formatFRW(srvPrice), 188, y, { align: 'right' });
      y += 6;
    });
    y += 4;
  }

  doc.setDrawColor(226, 232, 240);
  doc.line(15, y, 195, y);
  y += 8;

  // Financial Summary Table Right Aligned
  const summaryX = 115;
  const valX = 188;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(secondaryColor[0], secondaryColor[1], secondaryColor[2]);

  doc.text('Subtotal:', summaryX, y);
  doc.text(formatFRW(booking.subtotal), valX, y, { align: 'right' });
  y += 6;

  doc.text('Service & Handling Fee (5%):', summaryX, y);
  doc.text(formatFRW(booking.serviceFee), valX, y, { align: 'right' });
  y += 6;

  doc.text('Taxes & Local Levy (8%):', summaryX, y);
  doc.text(formatFRW(booking.tax), valX, y, { align: 'right' });
  y += 8;

  // Total Box
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(110, y - 2, 85, 12, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('TOTAL PAID:', 115, y + 6);
  doc.setTextColor(217, 119, 6); // Amber
  doc.text(formatFRW(booking.totalPrice), valX, y + 6, { align: 'right' });

  y += 24;

  // Notes or Instructions
  if (booking.notes) {
    doc.setFillColor(254, 243, 199); // Amber light
    doc.roundedRect(15, y, 180, 16, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(180, 83, 9);
    doc.text('SPECIAL REQUESTS / NOTES:', 20, y + 5);
    doc.setFont('helvetica', 'normal');
    doc.text(booking.notes, 20, y + 11);
    y += 22;
  }

  // Footer Disclaimer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // Slate 400
  doc.text('Thank you for choosing AutoStay Luxury Rentals Rwanda. For assistance, contact concierge@autostay.rw.', 105, 280, { align: 'center' });
  doc.text('AutoStay Ltd. • Verified Admin Approval • Official Tax Invoice Receipt', 105, 285, { align: 'center' });

  // Save the PDF
  doc.save(`AutoStay_Receipt_${booking.id}.pdf`);
}
