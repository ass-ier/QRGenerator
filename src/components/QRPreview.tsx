import React, { useEffect, useRef, useState } from 'react';
import { QRConfig } from '../types/qr';
import { generateQRCodeWithLogo, validateContrast, formatQRData } from '../utils/qrGenerator';

interface QRPreviewProps {
  config: QRConfig;
  onCanvasReady: (canvas: HTMLCanvasElement) => void;
}

const QRPreview: React.FC<QRPreviewProps> = ({ config, onCanvasReady }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [contrastWarning, setContrastWarning] = useState(false);

  useEffect(() => {
    generateQR();
  }, [config]);

  const generateQR = async () => {
    if (!config.data.trim()) {
      setQrDataUrl('');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Validate contrast
      if (!config.transparentBackground) {
        const hasGoodContrast = validateContrast(config.foregroundColor, config.backgroundColor);
        setContrastWarning(!hasGoodContrast);
      } else {
        setContrastWarning(false);
      }

      // Format data based on type
      const formattedData = formatQRData(config.data, config.dataType);
      const configWithFormattedData = { ...config, data: formattedData };
      
      // Generate QR code with logo if present
      const dataUrl = await generateQRCodeWithLogo(configWithFormattedData);
      setQrDataUrl(dataUrl);
      
      // Update canvas for export functionality
      if (canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = () => {
          canvas.width = config.size;
          canvas.height = config.size;
          
          // Clear canvas and draw final QR code with logo
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
          ctx?.drawImage(img, 0, 0, config.size, config.size);
          
          onCanvasReady(canvas);
        };
        
        img.src = dataUrl;
      }
    } catch (err) {
      setError('Failed to generate QR code');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 h-fit">
      <h2 className="text-xl font-semibold mb-4 text-center">Preview</h2>
      
      {contrastWarning && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <div className="flex items-center">
            <div className="text-yellow-600 mr-2">⚠️</div>
            <p className="text-yellow-800 text-sm">
              Low contrast detected. QR code may be difficult to scan.
            </p>
          </div>
        </div>
      )}
      
      <div className="flex flex-col items-center">
        {isLoading && (
          <div className="flex items-center justify-center w-80 h-80 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <div className="text-gray-500">Generating...</div>
            </div>
          </div>
        )}
        
        {error && (
          <div className="flex items-center justify-center w-80 h-80 border-2 border-dashed border-red-300 rounded-lg bg-red-50">
            <div className="text-red-500 text-center">
              <div className="text-4xl mb-2">❌</div>
              <p className="font-medium">Error</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}
        
        {qrDataUrl && !isLoading && !error && (
          <div className="relative bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <img
              src={qrDataUrl}
              alt="QR Code Preview"
              className="max-w-full h-auto rounded"
              style={{ 
                maxWidth: '320px',
                imageRendering: 'pixelated' 
              }}
            />
            {config.logoFile && (
              <div className="mt-2 text-center text-xs text-gray-500">
                Logo: {config.logoFile.name}
              </div>
            )}
          </div>
        )}
        
        {!config.data.trim() && !isLoading && (
          <div className="flex items-center justify-center w-80 h-80 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
            <div className="text-gray-500 text-center">
              <div className="text-4xl mb-2">📱</div>
              <p className="font-medium">Enter data to generate</p>
              <p className="text-sm">QR code will appear here</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Hidden canvas for export */}
      <canvas
        ref={canvasRef}
        style={{ display: 'none' }}
        width={config.size}
        height={config.size}
      />
    </div>
  );
};

export default QRPreview;