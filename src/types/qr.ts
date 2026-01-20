export type QRDataType = 'url' | 'text' | 'email' | 'phone' | 'wifi';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type GradientType = 'linear' | 'radial' | 'none';

export interface QRConfig {
  // Content
  data: string;
  dataType: QRDataType;
  
  // QR Settings
  errorCorrectionLevel: ErrorCorrectionLevel;
  size: number;
  margin: number;
  
  // Colors & Styling
  foregroundColor: string;
  backgroundColor: string;
  gradientType: GradientType;
  gradientColors: string[];
  gradientDirection: number; // degrees for linear
  transparentBackground: boolean;
  
  // Shape & Layout
  moduleShape: 'square' | 'rounded';
  cornerStyle: 'square' | 'rounded' | 'extra-rounded';
  
  // Logo
  logoFile: File | null;
  logoSize: number; // percentage
  logoShape: 'square' | 'circle';
}

export interface ExportOptions {
  format: 'png' | 'svg' | 'pdf';
  resolution: number; // DPI for PNG/PDF
  filename: string;
}