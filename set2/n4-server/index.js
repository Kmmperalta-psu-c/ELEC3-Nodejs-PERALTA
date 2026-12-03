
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

    // Set the response content type
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    // Home page
    if (req.url === '/') {
        res.statusCode = 200;

        res.end(`
            <h1>Welcome to my HTTP Server!</h1>
            <p>Name: Kristine Mae M. Peralta</p>
            <p>Section: BSIT-C</p>
            <hr>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);
    }

    // About page
    else if (req.url === '/about') {
        res.statusCode = 200;

        res.end(`
            <h1>About Me</h1>
            <p>My name is Kristine Mae M. Peralta.</p>
            <p>I am a BSIT-C student who is interested in
            learning programming and web development.</p>
            <p>I am currently learning how to create
            web servers using Node.js.</p>
            <hr>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);
    }

    // Contact page
    else if (req.url === '/contact') {
        res.statusCode = 200;

        res.end(`
            <h1>Contact Me</h1>
            <p>Name: Kristine Mae M. Peralta</p>
            <p>Section: BSIT-C</p>
            <p>GitHub:
                <a href="https://github.com/Kmmperalta-psu-c">
                    Kmmperalta-psu-c
                </a>
            </p>
            <hr>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);
    }

    // Handle invalid URLs
    else {
        res.statusCode = 404;

        res.end(`
            <h1>404 - Page not found</h1>
            <p>The requested page does not exist.</p>
            <p>Kristine Mae M. Peralta | BSIT-C</p>
            <a href="/">Return to Home</a>
        `);
    }
});

// Start the server
server.listen(PORT, () => {
    console.log('Server is running at http://localhost:8000');
    console.log('Kristine Mae M. Peralta | BSIT-C');
});
