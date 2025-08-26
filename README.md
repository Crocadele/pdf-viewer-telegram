# PDF Viewer for Telegram WebApp

A scroll-down PDF viewer designed specifically for Telegram WebApps, built with PDF.js and Node.js.

## Features

- ✅ **PDF.js Integration**: Uses pdfjs-dist with proper worker configuration
- ✅ **Query Parameter Support**: Reads PDF URL from `?file=...` parameter
- ✅ **Multi-page Rendering**: Loops through all pages and renders each on canvas
- ✅ **Responsive Design**: Automatically scales PDF pages to fit screen width
- ✅ **Vertical Scrolling**: Creates a scrollable container for all pages
- ✅ **Telegram WebApp Fallback**: Opens PDF externally if loading fails
- ✅ **CORS Support**: Server configured with proper CORS headers
- ✅ **Range Request Support**: Handles partial content requests for better performance
- ✅ **Error Handling**: Graceful error handling with user-friendly messages

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Sample PDF (Optional)

```bash
node create-sample-pdf.js
```

### 3. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### 4. Test the Viewer

```bash
# Show all available URLs
node urls.js show

# Or use these direct URLs:
# Local PDF: http://localhost:3000?file=http://localhost:3000/pdf/sample.pdf
# External PDF: http://localhost:3000?file=http://localhost:3000/proxy?url=https://example.com/sample.pdf
```

## Configuration & URL Management

### Show All URLs
```bash
node urls.js show
```

### Update ngrok URL
```bash
node urls.js update-ngrok https://your-new-url.ngrok-free.app
```

### Update Deployment URLs
```bash
node urls.js update-deployment render https://your-app.onrender.com
node urls.js update-deployment railway https://your-app.up.railway.app
```

## Usage Examples

### Basic Usage
```bash
# Get the current viewer URL
node urls.js show

# Or use directly:
http://localhost:3000?file=https://example.com/document.pdf
```

### Using the Proxy (for CORS-restricted PDFs)
```
http://localhost:3000?file=http://localhost:3000/proxy?url=https://example.com/document.pdf
```

### Local PDF Files
```
http://localhost:3000?file=http://localhost:3000/pdf/your-file.pdf
```

## Server Configuration

The server includes the following features:

### CORS Headers
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, HEAD`
- `Access-Control-Allow-Headers: Range`

### PDF Headers
- `Content-Type: application/pdf`
- `Accept-Ranges: bytes`
- `Content-Length` (for full requests)
- `Content-Range` (for range requests)

### Range Request Support
The server properly handles HTTP Range requests, which is essential for:
- Large PDF files
- Progressive loading
- Better performance in Telegram WebApp

## Telegram WebApp Integration

### Fallback Mechanism
When PDF loading fails, the viewer automatically:
1. Shows an error message
2. Provides a button to open the PDF externally
3. Uses `Telegram.WebApp.openLink()` if available

### Testing in Telegram
1. Deploy this server to a public URL
2. Create a Telegram Bot with WebApp support
3. Use the URL with `?file=` parameter in your WebApp

## Development

### Development Mode
```bash
npm run dev
```

### File Structure
```
pdfFile/
├── index.html          # Main PDF viewer page
├── server.js           # Express server with PDF serving
├── config.js           # Centralized configuration
├── urls.js             # URL management utility
├── package.json        # Dependencies and scripts
├── create-sample-pdf.js # Script to generate test PDF
├── sample.pdf          # Generated sample PDF (after running create-sample-pdf.js)
└── README.md           # This file
```

### Customization

#### Configuration
All settings are centralized in `config.js`:
- Server settings (port, CORS, etc.)
- PDF.js configuration
- Rendering options
- Telegram WebApp settings
- Proxy allowed hosts
- Cache settings
- Error messages

#### Styling
Modify the CSS in `index.html` to customize the appearance:
- Page canvas styling (`.page-canvas`)
- Loading states (`.loading`)
- Error messages (`.error`)
- Page info display (`.page-info`)

#### Server Configuration
Edit `config.js` to:
- Change the port (default: 3000)
- Modify CORS settings
- Add authentication
- Customize PDF serving logic
- Update allowed proxy hosts

## Troubleshooting

### Common Issues

1. **CORS Errors**: Use the proxy endpoint for external PDFs
2. **PDF Not Loading**: Check the URL and ensure the PDF is accessible
3. **Large PDFs**: The server supports range requests for better performance
4. **Telegram WebApp Issues**: Ensure proper HTTPS setup for production

### Debug Mode
Open browser developer tools to see console logs for:
- PDF loading progress
- Page rendering status
- Error details

## Production Deployment

### Requirements
- Node.js 14+ 
- HTTPS (required for Telegram WebApp)
- Public domain

### Environment Variables
- `PORT`: Server port (default: 3000)

### Security Considerations
- Implement authentication if needed
- Validate PDF URLs
- Set appropriate CORS origins
- Add rate limiting for production use

## License

MIT License - feel free to use and modify as needed. 