/*
 * Name: Kristine Mae M. Peralta
 * Section: BSIT-C
 * Activity: N5 - REST-style API
 * Date: December 4, 2026
 */

const http = require('http');

const PORT = 8000;

// Sample books stored in an array
let books = [
    { id: 1, title: 'Introduction to Programming', author: 'Knight Velazquez' },
    { id: 2, title: 'Web Development Basics', author: 'Shun Kim' },
    { id: 3, title: 'Learning Node.js', author: 'Valerian Volkzki' }
];

// Helper function for JSON responses
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(data, null, 2));
}

// Create the HTTP server
const server = http.createServer((req, res) => {

    const url = req.url;
    const method = req.method;

    // GET all books
    if (method === 'GET' && url === '/api/books') {
        sendJSON(res, 200, books);
    }

    // GET a single book by ID
    else if (method === 'GET' && url.startsWith('/api/books/')) {

        const id = Number(url.split('/')[3]);
        const book = books.find(item => item.id === id);

        if (book) {
            sendJSON(res, 200, book);
        } else {
            sendJSON(res, 404, {
                message: 'Book not found'
            });
        }
    }

    // Handle invalid endpoints
    else {
        sendJSON(res, 404, {
            message: 'Endpoint not found'
        });
    }
});

// Start the server
server.listen(PORT, () => {
    console.log('Books REST API is running');
    console.log('http://localhost:8000/api/books');
    console.log('Kristine Mae M. Peralta | BSIT-C');
});
