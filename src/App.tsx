import React, { useState } from 'react';
import { QRConfig } from './types/qr';
import QRPreview from './components/QRPreview';
import ControlPanel from './components/ControlPanel';
import ExportPanel from './components/ExportPanel';

const defaultConfig: QRConfig = {
  data: '',
  dataType: 'url',
  errorCorrectionLevel: 'M',
  size: 400,
  margin: 4,
  foregroundColor: '#000000',
  backgroundColor: '#ffffff',
  gradientType: 'none',
  gradientColors: ['#000000', '#333333'],
  gradientDirection: 0,
  transparentBackground: false,
  moduleShape: 'square',
  cornerStyle: 'square',
  logoFile: null,
  logoSize: 15,
  logoShape: 'square'
};

function App() {
  const [config, setConfig] = useState<QRConfig>(defaultConfig);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);

  const handleConfigChange = (updates: Partial<QRConfig>) => {
    setConfig(prev => ({ ...prev, ...updates }));
  };

  const handleReset = () => {
    setConfig(defaultConfig);
  };

  const handleCanvasReady = (newCanvas: HTMLCanvasElement) => {
    setCanvas(newCanvas);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">QR Code Generator</h1>
          <p className="text-gray-600 mt-1">Create customizable QR codes for your business needs</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 gap-6">
          {/* Control Panel */}
          <div className="xl:col-span-2 lg:col-span-2">
            <ControlPanel
              config={config}
              onConfigChange={handleConfigChange}
              onReset={handleReset}
            />
          </div>

          {/* Preview */}
          <div className="xl:col-span-1 lg:col-span-1">
            <QRPreview
              config={config}
              onCanvasReady={handleCanvasReady}
            />
          </div>

          {/* Export Panel */}
          <div className="xl:col-span-1 lg:col-span-3 xl:row-start-1 lg:row-start-2">
            <ExportPanel
              canvas={canvas}
              config={config}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            QR Code Generator - Professional QR codes for business use
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;