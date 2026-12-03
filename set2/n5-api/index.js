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

let nextId = 4;

// Helper function for JSON responses
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });

    res.end(JSON.stringify(data, null, 2));
}

// Read and parse the JSON request body
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// Validate book information
function isValidBook(data) {
    return data &&
        typeof data.title === 'string' &&
        typeof data.author === 'string' &&
        data.title.trim() !== '' &&
        data.author.trim() !== '';
}

// Create the HTTP server
const server = http.createServer(async (req, res) => {

    const url = req.url;
    const method = req.method;
    const bookRoute = url.match(/^\/api\/books\/(\d+)$/);

    try {

        // GET all books
        if (method === 'GET' && url === '/api/books') {
            sendJSON(res, 200, books);
        }

        // GET a single book
        else if (method === 'GET' && bookRoute) {
            const id = Number(bookRoute[1]);
            const book = books.find(item => item.id === id);

            if (book) {
                sendJSON(res, 200, book);
            } else {
                sendJSON(res, 404, {
                    message: 'Book not found'
                });
            }
        }

        // POST - Add a new book
        else if (method === 'POST' && url === '/api/books') {
            const data = await readBody(req);

            if (!isValidBook(data)) {
                return sendJSON(res, 400, {
                    message: 'Title and author are required'
                });
            }

            const newBook = {
                id: nextId++,
                title: data.title.trim(),
                author: data.author.trim()
            };

            books.push(newBook);

            sendJSON(res, 201, newBook);
        }

        // PUT - Update an existing book
        else if (method === 'PUT' && bookRoute) {
            const id = Number(bookRoute[1]);
            const book = books.find(item => item.id === id);

            if (!book) {
                return sendJSON(res, 404, {
                    message: 'Book not found'
                });
            }

            const data = await readBody(req);

            if (!isValidBook(data)) {
                return sendJSON(res, 400, {
                    message: 'Title and author are required'
                });
            }

            book.title = data.title.trim();
            book.author = data.author.trim();

            sendJSON(res, 200, book);
        }

        // DELETE - Remove an existing book
        else if (method === 'DELETE' && bookRoute) {
            const id = Number(bookRoute[1]);
            const index = books.findIndex(item => item.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: 'Book not found'
                });
            }

            const deletedBook = books.splice(index, 1)[0];

            sendJSON(res, 200, {
                message: 'Book deleted successfully',
                book: deletedBook
            });
        }

        // Handle invalid endpoints
        else {
            sendJSON(res, 404, {
                message: 'Endpoint not found'
            });
        }

    } catch (error) {

        sendJSON(res, 400, {
            message: 'Invalid request body'
        });
    }
});

// Start the server
server.listen(PORT, () => {
    console.log('Books REST API is running');
    console.log('http://localhost:8000/api/books');
    console.log('Kristine Mae M. Peralta | BSIT-C');
});
