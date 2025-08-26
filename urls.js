#!/usr/bin/env node

const config = require('./config');

// Display current URLs
function showUrls() {
    const env = config.getCurrentEnvironment();
    const baseUrl = config.getUrl(env, 'base');
    
    console.log('\n🌐 PDF Viewer URLs');
    console.log('==================');
    console.log(`Environment: ${env}`);
    console.log(`Base URL: ${baseUrl}`);
    console.log('');
    console.log('📖 Test URLs:');
    console.log(`  Viewer: ${config.getUrl(env, 'viewer')}`);
    console.log(`  Sample PDF: ${config.getUrl(env, 'sample')}`);
    console.log(`  Health: ${baseUrl}/health`);
    console.log('');
    console.log('📱 Telegram WebApp URL:');
    console.log(`  ${config.getUrl(env, 'viewer')}`);
    console.log('');
    console.log('🔧 Other Environments:');
    
    Object.keys(config.urls).forEach(envName => {
        if (envName !== env) {
            console.log(`  ${envName}: ${config.getUrl(envName, 'viewer')}`);
        }
    });
}

// Update ngrok URL
function updateNgrokUrl(newUrl) {
    if (!newUrl.includes('ngrok-free.app')) {
        console.error('❌ Invalid ngrok URL. Should contain "ngrok-free.app"');
        return;
    }
    
    const baseUrl = newUrl.replace(/\/$/, ''); // Remove trailing slash
    config.urls.ngrok = {
        base: baseUrl,
        sample: `${baseUrl}/pdf/sample.pdf`,
        viewer: `${baseUrl}?file=${baseUrl}/pdf/sample.pdf`
    };
    
    console.log('✅ Updated ngrok URLs:');
    console.log(`  Base: ${config.urls.ngrok.base}`);
    console.log(`  Viewer: ${config.urls.ngrok.viewer}`);
}

// Update deployment URLs
function updateDeploymentUrl(environment, baseUrl) {
    if (!config.urls[environment]) {
        console.error(`❌ Unknown environment: ${environment}`);
        console.log('Available environments:', Object.keys(config.urls).join(', '));
        return;
    }
    
    const cleanUrl = baseUrl.replace(/\/$/, '');
    config.urls[environment] = {
        base: cleanUrl,
        sample: `${cleanUrl}/pdf/sample.pdf`,
        viewer: `${cleanUrl}?file=${cleanUrl}/pdf/sample.pdf`
    };
    
    console.log(`✅ Updated ${environment} URLs:`);
    console.log(`  Base: ${config.urls[environment].base}`);
    console.log(`  Viewer: ${config.urls[environment].viewer}`);
}

// CLI interface
if (require.main === module) {
    const args = process.argv.slice(2);
    const command = args[0];
    
    switch (command) {
        case 'show':
        case undefined:
            showUrls();
            break;
            
        case 'update-ngrok':
            const ngrokUrl = args[1];
            if (!ngrokUrl) {
                console.error('❌ Please provide ngrok URL');
                console.log('Usage: node urls.js update-ngrok <url>');
                process.exit(1);
            }
            updateNgrokUrl(ngrokUrl);
            break;
            
        case 'update-deployment':
            const env = args[1];
            const url = args[2];
            if (!env || !url) {
                console.error('❌ Please provide environment and URL');
                console.log('Usage: node urls.js update-deployment <env> <url>');
                console.log('Example: node urls.js update-deployment render https://my-app.onrender.com');
                process.exit(1);
            }
            updateDeploymentUrl(env, url);
            break;
            
        default:
            console.log('📋 Available commands:');
            console.log('  node urls.js show                    - Show current URLs');
            console.log('  node urls.js update-ngrok <url>      - Update ngrok URL');
            console.log('  node urls.js update-deployment <env> <url> - Update deployment URL');
            console.log('');
            console.log('📝 Examples:');
            console.log('  node urls.js update-ngrok https://abc123.ngrok-free.app');
            console.log('  node urls.js update-deployment render https://my-app.onrender.com');
            console.log('  node urls.js update-deployment railway https://my-app.up.railway.app');
    }
}

module.exports = {
    showUrls,
    updateNgrokUrl,
    updateDeploymentUrl
}; 