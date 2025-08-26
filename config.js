// PDF Viewer Configuration
const config = {
    // Server Configuration
    server: {
        port: process.env.PORT || 3000,
        host: '0.0.0.0',
        cors: {
            origin: '*',
            methods: ['GET', 'HEAD'],
            allowedHeaders: ['Range'],
            exposedHeaders: ['Content-Length', 'Content-Range', 'Accept-Ranges']
        }
    },

    // PDF.js Configuration
    pdfjs: {
        workerSrc: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
        version: '3.11.174'
    },

    // File Paths
    paths: {
        samplePdf: 'sample.pdf',
        pdfDirectory: 'pdf',
        staticFiles: '.'
    },

    // Rendering Configuration
    rendering: {
        minScale: 0.5,
        maxScale: 3.0,
        defaultScale: 1.0,
        margin: 20,
        pageSpacing: 10
    },

    // Telegram WebApp Configuration
    telegram: {
        initOnLoad: true,
        expandOnLoad: true,
        enableBackButton: true,
        enableMainButton: false
    },

    // Proxy Configuration
    proxy: {
        allowedHosts: [
            'example.com',
            'github.com',
            'raw.githubusercontent.com'
        ],
        userAgent: 'TelegramPDFViewer/1.0',
        timeout: 30000
    },

    // Cache Configuration
    cache: {
        pdf: {
            maxAge: 3600, // 1 hour
            public: true
        },
        static: {
            maxAge: 86400 // 24 hours
        }
    },

    // Error Messages
    messages: {
        noFile: 'No PDF file specified. Use ?file=URL parameter.',
        fileNotFound: 'PDF file not found.',
        loadingError: 'Error loading PDF. This might be due to invalid URL, CORS restrictions, or file not accessible.',
        renderingError: 'Error rendering page',
        proxyError: 'Failed to fetch PDF',
        invalidUrl: 'Invalid URL',
        hostNotAllowed: 'Host not allowed for proxy'
    },

    // URLs (for easy updates)
    urls: {
        // Update these when deploying
        local: {
            base: 'http://localhost:3000',
            sample: 'http://localhost:3000/pdf/sample.pdf',
            viewer: 'http://localhost:3000?file=http://localhost:3000/pdf/sample.pdf'
        },
        ngrok: {
            base: 'https://0494a1c786f2.ngrok-free.app',
            sample: 'https://0494a1c786f2.ngrok-free.app/pdf/sample.pdf',
            viewer: 'https://0494a1c786f2.ngrok-free.app?file=https://0494a1c786f2.ngrok-free.app/pdf/sample.pdf'
        },
        // Add more deployment URLs here
        render: {
            base: 'https://your-app-name.onrender.com',
            sample: 'https://your-app-name.onrender.com/pdf/sample.pdf',
            viewer: 'https://your-app-name.onrender.com?file=https://your-app-name.onrender.com/pdf/sample.pdf'
        },
        railway: {
            base: 'https://your-app-name.up.railway.app',
            sample: 'https://your-app-name.up.railway.app/pdf/sample.pdf',
            viewer: 'https://your-app-name.up.railway.app?file=https://your-app-name.up.railway.app/pdf/sample.pdf'
        }
    },

    // Development Configuration
    development: {
        debug: process.env.NODE_ENV !== 'production',
        logLevel: process.env.LOG_LEVEL || 'info',
        enableHotReload: process.env.NODE_ENV !== 'production'
    }
};

// Helper functions
config.getUrl = (environment, type) => {
    return config.urls[environment]?.[type] || config.urls.local[type];
};

config.isAllowedHost = (host) => {
    return config.proxy.allowedHosts.includes(host);
};

config.getCurrentEnvironment = () => {
    if (process.env.RENDER) return 'render';
    if (process.env.RAILWAY) return 'railway';
    if (process.env.NGROK) return 'ngrok';
    return 'local';
};

module.exports = config; 