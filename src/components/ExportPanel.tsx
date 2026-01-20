import React, { useState } from 'react';
import { ExportOptions } from '../types/qr';
import { QRConfig } from '../types/qr';
import { exportAsPNG, exportAsSVG, exportAsPDF, copyToClipboard } from '../utils/exportUtils';

interface ExportPanelProps {
  canvas: HTMLCanvasElement | null;
  config: QRConfig;
}

const ExportPanel: React.FC<ExportPanelProps> = ({ canvas, config }) => {
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: 'png',
    resolution: 300,
    filename: 'qr-code'
  });
  const [isExporting, setIsExporting] = useState(false);
  const [message, setMessage] = useState<string>('');

  const showMessage = (msg: string, isError = false) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleExport = async () => {
    if (!canvas) {
      showMessage('No QR code to export', true);
      return;
    }

    setIsExporting(true);
    try {
      switch (exportOptions.format) {
        case 'png':
          await exportAsPNG(canvas, exportOptions);
          showMessage('PNG exported successfully!');
          break;
        case 'svg':
          await exportAsSVG(config, exportOptions);
          showMessage('SVG exported successfully!');
          break;
        case 'pdf':
          await exportAsPDF(canvas, exportOptions);
          showMessage('PDF exported successfully!');
          break;
      }
    } catch (error) {
      showMessage('Export failed', true);
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyToClipboard = async () => {
    if (!canvas) {
      showMessage('No QR code to copy', true);
      return;
    }

    try {
      await copyToClipboard(canvas);
      showMessage('Copied to clipboard!');
    } catch (error) {
      showMessage('Failed to copy to clipboard', true);
      console.error('Clipboard error:', error);
    }
  };
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-4 h-fit">
      <h2 className="text-xl font-semibold text-center">Export & Download</h2>
      
      {message && (
        <div className={`p-3 rounded-md border ${
          message.includes('failed') || message.includes('No') 
            ? 'bg-red-50 border-red-200 text-red-800' 
            : 'bg-green-50 border-green-200 text-green-800'
        }`}>
          <div className="flex items-center">
            <span className="mr-2">
              {message.includes('failed') || message.includes('No') ? '❌' : '✅'}
            </span>
            {message}
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filename
          </label>
          <input
            type="text"
            value={exportOptions.filename}
            onChange={(e) => setExportOptions(prev => ({ ...prev, filename: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="qr-code"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Export Format
          </label>
          <div className="grid grid-cols-1 gap-2">
            {[
              { value: 'png', label: 'PNG', desc: 'Raster image for web/print' },
              { value: 'svg', label: 'SVG', desc: 'Vector format (scalable)' },
              { value: 'pdf', label: 'PDF', desc: 'Print-ready document' }
            ].map((format) => (
              <button
                key={format.value}
                type="button"
                onClick={() => setExportOptions(prev => ({ ...prev, format: format.value as 'png' | 'svg' | 'pdf' }))}
                className={`p-3 text-left rounded-md border transition-colors ${
                  exportOptions.format === format.value
                    ? 'bg-blue-50 border-blue-300 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium">{format.label}</div>
                <div className="text-sm opacity-75">{format.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {(exportOptions.format === 'png' || exportOptions.format === 'pdf') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resolution (DPI)
            </label>
            <select
              value={exportOptions.resolution}
              onChange={(e) => setExportOptions(prev => ({ ...prev, resolution: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={150}>150 DPI (Web Quality)</option>
              <option value={300}>300 DPI (Print Quality)</option>
              <option value={600}>600 DPI (High Quality)</option>
            </select>
          </div>
        )}

        <div className="space-y-3 pt-4 border-t">
          <button
            onClick={handleExport}
            disabled={!canvas || isExporting}
            className="w-full px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
          >
            {isExporting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Exporting...
              </>
            ) : (
              <>
                📥 Export as {exportOptions.format.toUpperCase()}
              </>
            )}
          </button>

          <button
            onClick={handleCopyToClipboard}
            disabled={!canvas}
            className="w-full px-4 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center"
          >
            📋 Copy to Clipboard
          </button>
        </div>

        {!canvas && (
          <div className="text-center text-sm text-gray-500 p-4 bg-gray-50 rounded-md">
            Generate a QR code first to enable export options
          </div>
        )}
      </div>
    </div>
  );
};

export default ExportPanel;