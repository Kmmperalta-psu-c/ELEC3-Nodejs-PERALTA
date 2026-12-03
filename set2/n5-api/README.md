
# N5 - Books REST-style API

## Student Information

- Name: Kristine Mae M. Peralta
- Section: BSIT-C
- Course: ELEC 3 - Node.js
- Activity: N5 - REST-style API

## Description

This activity demonstrates a REST-style API for managing
book records using the built-in HTTP module of Node.js.

The API supports retrieving, adding, updating, and deleting
books. The records are stored in an array without using
a database.

## How to Run

From the root repository folder:

```bash
cd set2/n5-api
node index.js
```

Server URL: http://localhost:8000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/books | Retrieves all books |
| GET | /api/books/:id | Retrieves a specific book |
| POST | /api/books | Adds a new book |
| PUT | /api/books/:id | Updates an existing book |
| DELETE | /api/books/:id | Deletes a book |

## Sample Data

| ID | Title | Author |
|----|-------|--------|
| 1 | Introduction to Programming | Knight Velazquez |
| 2 | Web Development Basics | Shun Kim |
| 3 | Learning Node.js | Valerian Volkzki |

## Sample JSON Request Body

For POST and PUT requests:

```json
{
  "title": "Python Fundamentals",
  "author": "Alex Morgan"
}
```

## HTTP Status Codes

- 200 OK - Successful request
- 201 Created - Successfully added a book
- 400 Bad Request - Invalid input or request body
- 404 Not Found - Book or endpoint does not exist

## Features

- Uses the built-in Node.js HTTP module
- Supports GET, POST, PUT, and DELETE requests
- Returns JSON responses
- Validates book information
- Handles invalid endpoints and missing records
- Generates unique book IDs

## Screenshot

### GET All Books

![GET All Books](screenshots/n5_get_all_books.png)

## Note

The API stores records in an array. Changes made to
the records are temporary and will reset when the
server is restarted.
