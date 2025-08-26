const http = require('http');

// Test the server health endpoint
const testServer = () => {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3000/health', (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                try {
                    const result = JSON.parse(data);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            });
        });
        
        req.on('error', (error) => {
            reject(error);
        });
        
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error('Request timeout'));
        });
    });
};

// Test PDF endpoint
const testPDF = () => {
    return new Promise((resolve, reject) => {
        const req = http.get('http://localhost:3000/pdf/sample.pdf', (res) => {
            resolve({
                statusCode: res.statusCode,
                contentType: res.headers['content-type'],
                contentLength: res.headers['content-length'],
                acceptRanges: res.headers['accept-ranges'],
                cors: res.headers['access-control-allow-origin']
            });
        });
        
        req.on('error', (error) => {
            reject(error);
        });
        
        req.setTimeout(5000, () => {
            req.destroy();
            reject(new Error('Request timeout'));
        });
    });
};

// Run tests
async function runTests() {
    console.log('🧪 Testing PDF Viewer Server...\n');
    
    try {
        // Test server health
        console.log('1. Testing server health...');
        const health = await testServer();
        console.log('✅ Server is running:', health);
        
        // Test PDF endpoint
        console.log('\n2. Testing PDF endpoint...');
        const pdf = await testPDF();
        console.log('✅ PDF endpoint working:', pdf);
        
        console.log('\n🎉 All tests passed!');
        console.log('\n📖 You can now test the PDF viewer:');
        console.log('   http://localhost:3000?file=http://localhost:3000/pdf/sample.pdf');
        console.log('\n📱 For Telegram WebApp testing, deploy to a public URL and use:');
        console.log('   https://your-domain.com?file=https://your-domain.com/pdf/sample.pdf');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.log('\n💡 Make sure the server is running with: npm start');
    }
}

runTests(); 