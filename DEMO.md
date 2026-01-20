# QR Code Generator Demo

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser** to `http://localhost:5173`

## Demo Steps

### Basic QR Code
1. Select "URL" as data type
2. Enter: `https://github.com`
3. See instant QR code generation

### Customization Demo
1. Change foreground color to blue (#0066cc)
2. Change background to light gray (#f5f5f5)
3. Adjust size to 600px
4. Set margin to 2

### Logo Integration
1. Upload a small logo image (PNG/JPG)
2. Set logo size to 20%
3. Choose circular logo shape
4. Notice automatic safe-area handling

### Wi-Fi QR Code
1. Select "Wi-Fi" data type
2. Enter: `MyNetwork,password123,WPA`
3. Generate scannable Wi-Fi credentials

### Export Options
1. Try PNG export at 300 DPI
2. Export as SVG for vector graphics
3. Generate PDF for print materials
4. Use copy-to-clipboard feature

## Features Demonstrated

✅ **Real-time Generation**: QR updates as you type
✅ **Multiple Data Types**: URL, text, email, phone, Wi-Fi
✅ **Visual Customization**: Colors, size, margins
✅ **Logo Integration**: Safe embedding with shape options
✅ **Export Formats**: PNG, SVG, PDF with quality control
✅ **Contrast Validation**: Automatic scannability warnings
✅ **Professional UI**: Clean, responsive design

## Browser Testing

Test in multiple browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari

## Production Build

```bash
npm run build
npm run preview
```

The built files will be in the `dist/` folder, ready for deployment to any static hosting service.