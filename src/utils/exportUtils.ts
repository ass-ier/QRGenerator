import jsPDF from 'jspdf';
import { QRConfig, ExportOptions } from '../types/qr';
import { generateQRCodeSVG, generateQRCodeWithLogo } from './qrGenerator';

/**
 * Downloads a file with the given content
 */
const downloadFile = (content: string | Blob, filename: string, mimeType: string) => {
  const blob = typeof content === 'string' 
    ? new Blob([content], { type: mimeType })
    : content;
    
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Exports QR code as PNG
 */
export const exportAsPNG = async (canvas: HTMLCanvasElement, options: ExportOptions) => {
  return new Promise<void>((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        downloadFile(blob, `${options.filename}.png`, 'image/png');
      }
      resolve();
    }, 'image/png', 0.95);
  });
};

/**
 * Exports QR code as SVG
 */
export const exportAsSVG = async (config: QRConfig, options: ExportOptions) => {
  try {
    // For SVG export, we'll use the base QR without logo for now
    // since SVG logo integration is more complex
    const svgString = await generateQRCodeSVG(config);
    downloadFile(svgString, `${options.filename}.svg`, 'image/svg+xml');
  } catch (error) {
    console.error('Error exporting SVG:', error);
    throw error;
  }
};

/**
 * Exports QR code as PDF
 */
export const exportAsPDF = async (canvas: HTMLCanvasElement, options: ExportOptions) => {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Convert canvas to image data
  const imgData = canvas.toDataURL('image/png');
  
  // Calculate dimensions to fit on page with margins
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const maxWidth = pageWidth - (margin * 2);
  const maxHeight = pageHeight - (margin * 2);
  
  // Maintain aspect ratio
  const imgWidth = Math.min(maxWidth, 100); // Max 100mm width
  const imgHeight = imgWidth; // QR codes are square
  
  // Center the QR code on the page
  const x = (pageWidth - imgWidth) / 2;
  const y = (pageHeight - imgHeight) / 2;
  
  pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
  pdf.save(`${options.filename}.pdf`);
};

/**
 * Copies canvas content to clipboard
 */
export const copyToClipboard = async (canvas: HTMLCanvasElement) => {
  return new Promise<void>((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error('Failed to create blob'));
        return;
      }

      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        resolve();
      } catch (error) {
        console.error('Error copying to clipboard:', error);
        reject(error);
      }
    }, 'image/png');
  });
};