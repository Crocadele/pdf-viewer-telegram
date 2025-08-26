# Deployment Guide

This guide will help you deploy the PDF viewer to production for use with Telegram WebApps.

## Prerequisites

- Node.js 14+ installed
- A public domain with HTTPS support
- Git repository (optional but recommended)

## Quick Deployment Options

### 1. Heroku

#### Setup
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-pdf-viewer-app

# Add environment variables
heroku config:set NODE_ENV=production

# Deploy
git add .
git commit -m "Initial deployment"
git push heroku main
```

#### Heroku Configuration
- Add `"start": "node server.js"` to package.json (already included)
- Heroku automatically assigns a port via `process.env.PORT`

### 2. Vercel

#### Setup
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow the prompts to configure your project
```

#### Vercel Configuration
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/server.js"
    }
  ]
}
```

### 3. Railway

#### Setup
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up
```

### 4. DigitalOcean App Platform

1. Connect your GitHub repository
2. Select Node.js as the environment
3. Set build command: `npm install`
4. Set run command: `npm start`
5. Deploy

## Environment Variables

Set these environment variables in your deployment platform:

```bash
NODE_ENV=production
PORT=3000  # Most platforms set this automatically
```

## Security Considerations

### 1. CORS Configuration
For production, update the CORS settings in `server.js`:

```javascript
// Replace the current CORS setup with:
app.use(cors({
  origin: ['https://your-domain.com', 'https://your-telegram-bot-domain.com'],
  methods: ['GET', 'HEAD'],
  allowedHeaders: ['Range']
}));
```

### 2. Rate Limiting
Add rate limiting to prevent abuse:

```bash
npm install express-rate-limit
```

Then in `server.js`:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);
```

### 3. Input Validation
Add URL validation for the proxy endpoint:

```javascript
const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

app.get('/proxy', async (req, res) => {
  const url = req.query.url;
  
  if (!url || !isValidUrl(url)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }
  
  // ... rest of the proxy logic
});
```

## Telegram WebApp Configuration

### 1. Bot Setup
1. Create a bot with @BotFather
2. Set up your WebApp URL: `https://your-domain.com`
3. Configure the bot to handle WebApp commands

### 2. WebApp URL Format
Your WebApp URL should be:
```
https://your-domain.com?file=https://your-domain.com/pdf/document.pdf
```

### 3. Testing
Test your deployment:
1. Open the URL in a browser
2. Test with different PDF sizes
3. Verify mobile responsiveness
4. Test the fallback mechanism

## Monitoring and Logging

### 1. Add Logging
```bash
npm install winston
```

Create `logger.js`:
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

### 2. Health Checks
The server already includes a health endpoint at `/health`. Use this for:
- Load balancer health checks
- Monitoring services
- Uptime monitoring

## Performance Optimization

### 1. Caching
Add caching headers for PDFs:

```javascript
app.get('/pdf/:filename', (req, res) => {
  // ... existing code ...
  
  const head = {
    // ... existing headers ...
    'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
    'ETag': `"${fileSize}-${stat.mtime.getTime()}"`
  };
  
  // ... rest of the code
});
```

### 2. Compression
Add compression for HTML and other assets:

```bash
npm install compression
```

```javascript
const compression = require('compression');
app.use(compression());
```

## Troubleshooting

### Common Issues

1. **Port Issues**: Most platforms set `PORT` automatically
2. **CORS Errors**: Ensure your domain is in the CORS origin list
3. **PDF Loading**: Check that PDFs are accessible and have proper headers
4. **Memory Issues**: For large PDFs, consider streaming and chunking

### Debug Mode
For debugging, add more detailed logging:

```javascript
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});
```

## SSL/HTTPS

Most deployment platforms provide SSL automatically. For custom deployments:

1. **Let's Encrypt**: Free SSL certificates
2. **Cloudflare**: Free SSL proxy
3. **Platform SSL**: Use built-in SSL from your hosting provider

## Backup and Recovery

1. **Code Backup**: Use Git for version control
2. **Environment Backup**: Document all environment variables
3. **Database Backup**: If you add a database later
4. **File Backup**: Backup any uploaded PDFs

## Scaling Considerations

For high traffic:
1. Use a CDN for static assets
2. Implement caching layers
3. Consider using a load balancer
4. Monitor resource usage
5. Set up auto-scaling if available 