import QRCode from 'qrcode';
import { QRConfig } from '../types/qr';

/**
 * Generates QR code data URL with custom styling
 */
export const generateQRCode = async (config: QRConfig): Promise<string> => {
  const { data, errorCorrectionLevel, size, margin, foregroundColor, backgroundColor, transparentBackground } = config;
  
  try {
    // QR Code generation options
    const options = {
      errorCorrectionLevel,
      type: 'image/png' as const,
      quality: 0.92,
      margin,
      color: {
        dark: foregroundColor,
        light: transparentBackground ? '#00000000' : backgroundColor,
      },
      width: size,
    };

    const qrDataUrl = await QRCode.toDataURL(data, options);
    return qrDataUrl;
  } catch (error) {
    console.error('Error generating QR code:', error);
    throw new Error('Failed to generate QR code');
  }
};

/**
 * Generates QR code with logo overlay
 */
export const generateQRCodeWithLogo = async (config: QRConfig): Promise<string> => {
  return new Promise((resolve, reject) => {
    // First generate the base QR code
    generateQRCode(config).then(qrDataUrl => {
      if (!config.logoFile) {
        resolve(qrDataUrl);
        return;
      }

      // Create canvas for combining QR + logo
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(qrDataUrl);
        return;
      }

      canvas.width = config.size;
      canvas.height = config.size;

      // Load QR code image
      const qrImg = new Image();
      qrImg.onload = () => {
        // Draw QR code
        ctx.drawImage(qrImg, 0, 0, config.size, config.size);

        // Load and draw logo
        const reader = new FileReader();
        reader.onload = (e) => {
          const logoImg = new Image();
          logoImg.onload = () => {
            const logoSize = (config.size * config.logoSize) / 100;
            const x = (config.size - logoSize) / 2;
            const y = (config.size - logoSize) / 2;
            const padding = Math.max(4, logoSize * 0.1);

            ctx.save();
            
            // Add white background with padding
            ctx.fillStyle = 'white';
            if (config.logoShape === 'circle') {
              ctx.beginPath();
              ctx.arc(config.size / 2, config.size / 2, (logoSize / 2) + padding, 0, 2 * Math.PI);
              ctx.fill();
              
              // Create circular clipping path
              ctx.beginPath();
              ctx.arc(config.size / 2, config.size / 2, logoSize / 2, 0, 2 * Math.PI);
              ctx.clip();
            } else {
              ctx.fillRect(x - padding, y - padding, logoSize + (padding * 2), logoSize + (padding * 2));
            }
            
            // Draw logo
            ctx.drawImage(logoImg, x, y, logoSize, logoSize);
            ctx.restore();
            
            // Return combined image
            resolve(canvas.toDataURL('image/png', 0.95));
          };
          logoImg.crossOrigin = 'anonymous';
          logoImg.src = e.target?.result as string;
        };
        reader.readAsDataURL(config.logoFile);
      };
      qrImg.src = qrDataUrl;
    }).catch(reject);
  });
};

/**
 * Generates SVG QR code for vector export
 */
export const generateQRCodeSVG = async (config: QRConfig): Promise<string> => {
  const { data, errorCorrectionLevel, size, margin, foregroundColor, backgroundColor, transparentBackground } = config;
  
  try {
    const options = {
      errorCorrectionLevel,
      type: 'svg' as const,
      margin,
      color: {
        dark: foregroundColor,
        light: transparentBackground ? 'transparent' : backgroundColor,
      },
      width: size,
    };

    const svgString = await QRCode.toString(data, options);
    return svgString;
  } catch (error) {
    console.error('Error generating SVG QR code:', error);
    throw new Error('Failed to generate SVG QR code');
  }
};

/**
 * Validates QR code scannability based on contrast
 */
export const validateContrast = (foreground: string, background: string): boolean => {
  // Convert hex to RGB
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  // Calculate relative luminance
  const getLuminance = (r: number, g: number, b: number) => {
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const fg = hexToRgb(foreground);
  const bg = hexToRgb(background);
  
  if (!fg || !bg) return false;

  const fgLum = getLuminance(fg.r, fg.g, fg.b);
  const bgLum = getLuminance(bg.r, bg.g, bg.b);
  
  const contrast = (Math.max(fgLum, bgLum) + 0.05) / (Math.min(fgLum, bgLum) + 0.05);
  
  // QR codes need at least 3:1 contrast ratio for reliable scanning
  return contrast >= 3;
};

/**
 * Formats data based on type
 */
export const formatQRData = (data: string, type: string): string => {
  switch (type) {
    case 'email':
      return `mailto:${data}`;
    case 'phone':
      return `tel:${data}`;
    case 'wifi':
      // Expected format: SSID,Password,Security (WPA/WEP/nopass)
      const [ssid, password, security = 'WPA'] = data.split(',');
      return `WIFI:T:${security};S:${ssid};P:${password};;`;
    case 'url':
      return data.startsWith('http') ? data : `https://${data}`;
    default:
      return data;
  }
};