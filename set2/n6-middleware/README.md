# N6 - Middleware and API Testing

## Student Information

- Name: Kristine Mae M. Peralta
- Section: BSIT-C
- Course: ELEC 3 - Node.js
- Activity: N6 - Middleware and API Testing

## Description

This activity extends the Books REST API from N5 by
implementing custom logger and JSON middleware using
the built-in HTTP module of Node.js.

## How to Run

From the root repository folder:

```bash
cd set2/n6-middleware
node index.js
```

Server URL: http://localhost:8000

## Middleware Functions

### Logger Middleware

Records the HTTP method, requested URL, and date
and time of every incoming request in the terminal.

### JSON Middleware

Automatically sets the Content-Type header to
application/json for all responses.

Both middleware functions call next() to continue
the request-response cycle.

## Middleware Execution Flow

Client Request → Logger Middleware → JSON Middleware
→ Route Handler → JSON Response

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/books | Retrieves all books |
| GET | /api/books/:id | Retrieves a specific book |
| POST | /api/books | Adds a new book |
| PUT | /api/books/:id | Updates an existing book |
| DELETE | /api/books/:id | Deletes a book |

## API Testing

All five endpoints were tested using the Postman
extension in Visual Studio Code.

| Test | Status Code | Result |
|------|-------------|--------|
| GET All Books | 200 | Passed |
| GET Specific Book | 200 | Passed |
| POST New Book | 201 | Passed |
| PUT Update Book | 200 | Passed |
| DELETE Book | 200 | Passed |

## Screenshots

### GET All Books
![GET All Books](screenshots/n6_get_all.png)

### GET Specific Book
![GET Specific Book](screenshots/n6_get_single.png)

### POST New Book
![POST New Book](screenshots/n6_post.png)

### PUT Update Book
![PUT Update Book](screenshots/n6_put.png)

### DELETE Book
![DELETE Book](screenshots/n6_delete.png)

### Terminal Logger Output
![Logger Output](screenshots/n6_logger.png)

## Written Answer

[N6 Answers](N6_answers.docx)

## Technologies Used

- Node.js
- Built-in HTTP module
- JavaScript
- JSON
- Postman
- Visual Studio Code
- Git and GitHub

## Note

Book records are stored in an array. Changes are
temporary and reset whenever the server restarts.