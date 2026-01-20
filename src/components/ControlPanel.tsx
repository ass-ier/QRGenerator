import React from 'react';
import { QRConfig, QRDataType, ErrorCorrectionLevel } from '../types/qr';

interface ControlPanelProps {
  config: QRConfig;
  onConfigChange: (config: Partial<QRConfig>) => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ config, onConfigChange, onReset }) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onConfigChange({ logoFile: file });
    }
  };

  const dataTypeLabels: Record<QRDataType, string> = {
    url: 'URL',
    text: 'Plain Text',
    email: 'Email',
    phone: 'Phone',
    wifi: 'Wi-Fi'
  };

  const errorLevelLabels: Record<ErrorCorrectionLevel, string> = {
    L: 'Low (~7%)',
    M: 'Medium (~15%)',
    Q: 'Quartile (~25%)',
    H: 'High (~30%)'
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-xl font-semibold text-gray-900">QR Code Settings</h2>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors font-medium"
        >
          Reset All
        </button>
      </div>

      {/* Content Section */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          <h3 className="font-semibold text-gray-900">Content</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data Type
            </label>
            <select
              value={config.dataType}
              onChange={(e) => onConfigChange({ dataType: e.target.value as QRDataType })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Object.entries(dataTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Error Correction
            </label>
            <select
              value={config.errorCorrectionLevel}
              onChange={(e) => onConfigChange({ errorCorrectionLevel: e.target.value as ErrorCorrectionLevel })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Object.entries(errorLevelLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {config.dataType === 'wifi' ? 'Network Info (SSID,Password,Security)' : 'Data Content'}
          </label>
          <textarea
            value={config.data}
            onChange={(e) => onConfigChange({ data: e.target.value })}
            placeholder={
              config.dataType === 'url' ? 'https://example.com' :
              config.dataType === 'email' ? 'user@example.com' :
              config.dataType === 'phone' ? '+1234567890' :
              config.dataType === 'wifi' ? 'MyNetwork,password123,WPA' :
              'Enter your text here'
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={3}
          />
        </div>
      </div>

      {/* Size & Layout Settings */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
          <h3 className="font-semibold text-gray-900">Size & Layout</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Size: <span className="font-mono text-blue-600">{config.size}px</span>
            </label>
            <input
              type="range"
              min="200"
              max="800"
              step="50"
              value={config.size}
              onChange={(e) => onConfigChange({ size: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>200px</span>
              <span>800px</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Margin: <span className="font-mono text-blue-600">{config.margin}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={config.margin}
              onChange={(e) => onConfigChange({ margin: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Colors & Styling */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
          <h3 className="font-semibold text-gray-900">Colors & Styling</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foreground Color
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.foregroundColor}
                onChange={(e) => onConfigChange({ foregroundColor: e.target.value })}
                className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
              />
              <input
                type="text"
                value={config.foregroundColor}
                onChange={(e) => onConfigChange({ foregroundColor: e.target.value })}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                placeholder="#000000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Background Color
            </label>
            <div className="flex items-center space-x-3">
              <input
                type="color"
                value={config.backgroundColor}
                onChange={(e) => onConfigChange({ backgroundColor: e.target.value })}
                className="w-12 h-10 border border-gray-300 rounded-md cursor-pointer"
                disabled={config.transparentBackground}
              />
              <input
                type="text"
                value={config.backgroundColor}
                onChange={(e) => onConfigChange({ backgroundColor: e.target.value })}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                disabled={config.transparentBackground}
                placeholder="#ffffff"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
          <input
            type="checkbox"
            id="transparent-bg"
            checked={config.transparentBackground}
            onChange={(e) => onConfigChange({ transparentBackground: e.target.checked })}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="transparent-bg" className="text-sm font-medium text-gray-700 cursor-pointer">
            Transparent Background
          </label>
        </div>
      </div>

      {/* Logo Settings */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
          <h3 className="font-semibold text-gray-900">Logo Integration</h3>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Logo Image
          </label>
          <div className="relative">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          {config.logoFile && (
            <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-800 flex items-center">
                <span className="mr-2">✓</span>
                Selected: <span className="font-medium ml-1">{config.logoFile.name}</span>
              </p>
            </div>
          )}
        </div>

        {config.logoFile && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-md border">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo Size: <span className="font-mono text-blue-600">{config.logoSize}%</span>
              </label>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={config.logoSize}
                onChange={(e) => onConfigChange({ logoSize: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>5%</span>
                <span>30%</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Larger logos may affect QR code scannability
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo Shape
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onConfigChange({ logoShape: 'square' })}
                  className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                    config.logoShape === 'square'
                      ? 'bg-blue-100 border-blue-300 text-blue-700'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  ⬜ Square
                </button>
                <button
                  type="button"
                  onClick={() => onConfigChange({ logoShape: 'circle' })}
                  className={`px-3 py-2 text-sm rounded-md border transition-colors ${
                    config.logoShape === 'circle'
                      ? 'bg-blue-100 border-blue-300 text-blue-700'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  ⭕ Circle
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;