# QR Code Generator

A professional, standalone QR Code Generator with advanced customization features for business use.

## Features

### QR Code Generation
- **Multiple Data Types**: URLs, plain text, email addresses, phone numbers, Wi-Fi credentials
- **Error Correction Levels**: Low (7%), Medium (15%), Quartile (25%), High (30%)
- **Customizable Size**: 200px to 800px with adjustable margins

### Visual Customization
- **Colors**: Custom foreground and background colors with hex input
- **Transparency**: Optional transparent background
- **Contrast Validation**: Automatic warning for low contrast combinations
- **Logo Integration**: Upload and embed logos with size and shape controls

### Export Options
- **Multiple Formats**: PNG (raster), SVG (vector), PDF (print-ready)
- **Resolution Control**: 150 DPI (web), 300 DPI (print), 600 DPI (high quality)
- **Copy to Clipboard**: One-click copying for quick sharing
- **Custom Filenames**: Specify export filenames

### User Experience
- **Live Preview**: Real-time QR code generation as you type
- **Responsive Design**: Works on desktop and tablet devices
- **Professional UI**: Clean, minimal interface with clear controls
- **Reset Function**: Quick return to default settings

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **QR Generation**: qrcode library
- **PDF Export**: jsPDF
- **Build Tool**: Vite

## Installation

1. **Clone or download** the project files
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Usage

### Basic QR Code Generation
1. Select your data type (URL, Text, Email, Phone, Wi-Fi)
2. Enter your content in the data field
3. The QR code generates automatically in the preview panel

### Customization
- **Colors**: Use color pickers or enter hex values directly
- **Size**: Adjust using the size slider (200-800px)
- **Margin**: Control white space around the QR code
- **Error Correction**: Higher levels allow more damage tolerance

### Adding Logos
1. Click "Upload Logo" and select an image file
2. Adjust logo size (5-25% of QR code size)
3. Choose square or circular logo shape
4. Logo automatically includes white background for better scanning

### Exporting
1. Choose your export format (PNG, SVG, or PDF)
2. Set resolution for raster formats
3. Enter desired filename
4. Click export or copy to clipboard

## Data Type Examples

### URL
```
https://example.com
example.com (automatically adds https://)
```

### Email
```
user@example.com
```

### Phone
```
+1234567890
```

### Wi-Fi
```
NetworkName,password123,WPA
MyWiFi,mypassword,WEP
GuestNetwork,,nopass
```

## Recent Improvements

### UI Enhancements
- **Improved Layout**: Better responsive grid layout for different screen sizes
- **Enhanced Visual Design**: Color-coded sections with improved typography
- **Better Form Controls**: Custom styled sliders and improved input fields
- **Loading States**: Animated loading indicators and better error states
- **Professional Styling**: Consistent spacing, shadows, and modern design elements

### Logo Integration Fixes
- **Centered Logo Placement**: Logos now properly center in QR codes
- **Better Logo Handling**: Improved file processing and canvas rendering
- **Shape Options**: Square and circular logo shapes with proper clipping
- **Safe Area Handling**: Automatic white background padding for better scannability
- **Size Validation**: Logo size limits to maintain QR code functionality

### Technical Improvements
- **Optimized Rendering**: Better canvas handling and image processing
- **Error Handling**: Improved error states and user feedback
- **Performance**: Faster QR generation and smoother interactions
- **Code Organization**: Cleaner component structure and better separation of concerns

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## File Structure

```
src/
├── components/
│   ├── QRPreview.tsx      # Live preview with canvas rendering
│   ├── ControlPanel.tsx   # Settings and customization controls
│   └── ExportPanel.tsx    # Export options and functionality
├── types/
│   └── qr.ts             # TypeScript type definitions
├── utils/
│   ├── qrGenerator.ts    # QR code generation logic
│   └── exportUtils.ts    # Export functionality
├── App.tsx               # Main application component
├── main.tsx             # React entry point
└── index.css            # Global styles
```

## Customization

The generator is built with modularity in mind. Key customization points:

- **QR Library**: Swap `qrcode` library in `qrGenerator.ts`
- **Styling**: Modify Tailwind classes or add custom CSS
- **Export Formats**: Add new formats in `exportUtils.ts`
- **Data Types**: Extend `QRDataType` and add formatting logic

## Security Notes

- All processing happens client-side
- No data is sent to external servers
- Logo files are processed locally in the browser
- Generated QR codes contain only the data you input

## Performance

- Real-time generation optimized for smooth interaction
- Canvas-based rendering for high-quality exports
- Efficient re-rendering only when settings change
- Memory management for logo file handling

## Troubleshooting

### QR Code Won't Scan
- Check contrast warning and adjust colors
- Ensure error correction level is appropriate for your use case
- Reduce logo size if scanning fails
- Test with different QR code readers

### Export Issues
- Ensure modern browser with clipboard API support
- Check file permissions for downloads
- Try different export formats if one fails

### Performance Issues
- Reduce QR code size for faster generation
- Avoid very large logo files
- Clear browser cache if issues persist