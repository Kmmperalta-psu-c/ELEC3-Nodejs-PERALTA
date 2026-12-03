/*
 * Name: Kristine Mae M. Peralta
 * Section: BSIT-C
 * Activity: N4 - Basic HTTP Server
 * Date: December 3, 2026
 */

const http = require('http');

const PORT = 8000;

// Create the HTTP server
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    res.end(`
        <h1>Welcome to my HTTP Server!</h1>
        <p>Name: Kristine Mae M. Peralta</p>
        <p>Section: BSIT-C</p>
    `);
});

// Start the server
server.listen(PORT, () => {
    console.log('Server is running at http://localhost:8000');
    console.log('Kristine Mae M. Peralta | BSIT-C');
});
