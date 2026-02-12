// Quick test to verify redirect works
const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/',
  method: 'GET',
  headers: {
    'Accept': 'text/html'
  }
};

const req = http.request(options, (res) => {
  console.log('Status:', res.statusCode);
  console.log('Location:', res.headers.location);
  
  if (res.statusCode === 307 && res.headers.location === '/ru') {
    console.log('✓ Redirect works correctly!');
  } else {
    console.log('✗ Unexpected redirect');
  }
  
  process.exit(0);
});

req.on('error', (e) => {
  console.error('Request failed:', e.message);
  process.exit(1);
});

req.end();
