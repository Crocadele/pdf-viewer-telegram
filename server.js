const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const config = require('./config');

const app = express();
const PORT = config.server.port;

// Enable CORS for all routes
app.use(cors(config.server.cors));

// Serve static files (HTML, CSS, JS)
app.use(express.static(config.paths.staticFiles));

// Sample PDF endpoint - serves files from local /pdf directory or root for sample.pdf
app.get('/pdf/:filename', (req, res) => {
    const requested = req.params.filename;
    const safeName = path.basename(requested); // prevent path traversal
    const candidatePaths = [
        path.join(__dirname, config.paths.pdfDirectory, safeName),
        path.join(__dirname, safeName),
    ];

    const filePath = candidatePaths.find(p => fs.existsSync(p));
    if (!filePath) {
        return res.status(404).json({ error: config.messages.fileNotFound });
    }

    const stat = fs.statSync(filePath);
    const fileSize = stat.size;
    const range = req.headers.range;

    // Common headers
    const common = {
        'Content-Type': 'application/pdf',
        'Accept-Ranges': 'bytes',
        'Access-Control-Allow-Origin': config.server.cors.origin,
        'Access-Control-Allow-Methods': config.server.cors.methods.join(', '),
        'Access-Control-Allow-Headers': config.server.cors.allowedHeaders.join(', '),
        'Access-Control-Expose-Headers': config.server.cors.exposedHeaders.join(', '),
        'Content-Disposition': 'inline',
        'Cache-Control': `public, max-age=${config.cache.pdf.maxAge}`
    };

    if (range) {
        const parts = range.replace(/bytes=/, "").split("-");
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        if (isNaN(start) || start >= fileSize) {
            return res.status(416).set({
                ...common,
                'Content-Range': `bytes */${fileSize}`
            }).end();
        }
        const chunkSize = (end - start) + 1;
        const file = fs.createReadStream(filePath, { start, end });
        res.writeHead(206, {
            ...common,
            'Content-Range': `bytes ${start}-${end}/${fileSize}`,
            'Content-Length': chunkSize,
        });
        file.pipe(res);
    } else {
        res.writeHead(200, {
            ...common,
            'Content-Length': fileSize,
        });
        fs.createReadStream(filePath).pipe(res);
    }
});

// Simple allowlist for proxy to reduce abuse risk
const ALLOWED_PROXY_HOSTS = new Set(config.proxy.allowedHosts);

// Proxy endpoint for external PDFs (to handle CORS)
app.get('/proxy', async (req, res) => {
    const url = req.query.url;
    if (!url) {
        return res.status(400).json({ error: config.messages.invalidUrl });
    }

    let target;
    try {
        target = new URL(url);
    } catch (_) {
        return res.status(400).json({ error: config.messages.invalidUrl });
    }

    // Optional allowlist check (comment out if you want to proxy any host)
    if (ALLOWED_PROXY_HOSTS.size && !ALLOWED_PROXY_HOSTS.has(target.host)) {
        return res.status(403).json({ error: config.messages.hostNotAllowed });
    }

    try {
        const https = require('https');
        const http = require('http');
        const client = target.protocol === 'https:' ? https : http;

        const reqHeaders = {
            Range: req.headers.range || undefined,
            'User-Agent': config.proxy.userAgent,
        };

        client.get(url, { headers: reqHeaders }, (response) => {
            const status = response.statusCode || 500;
            const headers = response.headers;
            res.writeHead(status, {
                'Content-Type': headers['content-type'] || 'application/pdf',
                'Accept-Ranges': headers['accept-ranges'] || 'bytes',
                'Content-Length': headers['content-length'] || undefined,
                'Content-Range': headers['content-range'] || undefined,
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, HEAD',
                'Access-Control-Allow-Headers': 'Range',
                'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges',
                'Content-Disposition': 'inline',
            });
            response.pipe(res);
        }).on('error', (err) => {
            console.error('Proxy error:', err);
            res.status(500).json({ error: config.messages.proxyError });
        });
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ error: config.messages.proxyError });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, config.server.host, () => {
    const env = config.getCurrentEnvironment();
    const baseUrl = config.getUrl(env, 'base');
    
    console.log(`PDF Viewer Server running on ${baseUrl}`);
    console.log(`Environment: ${env}`);
    console.log(`Sample usage:`);
    console.log(`- Local PDF: ${config.getUrl(env, 'viewer')}`);
    console.log(`- External PDF: ${baseUrl}?file=${baseUrl}/proxy?url=https://example.com/sample.pdf`);
    console.log(`- Health check: ${baseUrl}/health`);
}); 