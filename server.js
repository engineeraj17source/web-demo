const express = require('express');
const net = require('net');
const qrcode = require('qrcode-terminal');
const os = require('os');
const app = express();

// Middleware
app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

// Serve demo HTML
app.use('/demo', express.static('public'));

// Web demo route
const webDemoRouter = require('./routes/webDemo');
app.use('/web-demo', webDemoRouter);

// Health check
app.get('/', (req, res) => {
  res.send('Web Demo server is running.');
});

// Find a free port
function findFreePort(startPort = 8080, maxPort = 8999) {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', () => {
      if (startPort < maxPort) {
        resolve(findFreePort(startPort + 1, maxPort));
      } else {
        reject(new Error('No free ports available'));
      }
    });
    server.listen(startPort, () => {
      const port = server.address().port;
      server.close(() => resolve(port));
    });
  });
}

// Start server
(async () => {
  try {
    const port = await findFreePort(8080);

    app.listen(port, '0.0.0.0', () => {
      const interfaces = os.networkInterfaces();
      let ip = 'localhost';
      for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
          if (iface.family === 'IPv4' && !iface.internal) {
            ip = iface.address;
            break;
          }
        }
      }

      const url = `http://${ip}:${port}/demo/demo.html`;
      console.log(`Server listening on ${url}`);

      // Generate QR code in console
      qrcode.generate(url, { small: true });
      console.log('Scan this QR code from your phone to open the demo.');
    });

  } catch (err) {
    console.error('Failed to find free port:', err.message);
  }
})();
