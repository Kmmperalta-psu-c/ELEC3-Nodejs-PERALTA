# ELEC 3 - Node.js Activities

## Student Information

- **Name:** Kristine Mae M. Peralta
- **Section:** IV_BSIT-C
- **Course:** ELEC 3 - Node.js
- **Instructor:** Carl Gustaf Patrik B. Ferrer
- **Coverage:** Set 1 and Set 2

---

## Activity Overview

| Activity | Description | Folder |
|---|---|---|
| N1 | Project Setup and Package Management | [N1 Setup](set1/n1_setup/) |
| N2 | Modular Calculator | [N2 Calculator](set1/n2_calculator/) |
| N3 | File Manager with fs and path | [N3 File Manager](set1/n3_file_manager/) |
| N4 | Basic HTTP Server | [N4 Server](set2/n4-server/) |
| N5 | Books REST-style API | [N5 API](set2/n5-api/) |
| N6 | Middleware and API Testing | [N6 Middleware](set2/n6-middleware/) |

---

# SET 1

## N1 - Project Setup and Package Management

This activity demonstrates setting up a Node.js project
using npm, installing dependencies, configuring package.json,
and running a program through an npm script.

### Main Files

- index.js
- package.json
- package-lock.json
- [N1_answers.docx](set1/n1_setup/N1_answers.docx)

### Concepts

- Node.js and npm installation
- Project initialization
- Dependencies and development dependencies
- npm scripts
- Chalk and Nodemon

### How to Run

```bash
cd set1/n1_setup
npm install
npm start
```

### Screenshots

![Node and npm Version](set1/n1_setup/screenshots/node_npm_version.png)

![Package JSON](set1/n1_setup/screenshots/package_json.png)

![NPM Start Output](set1/n1_setup/screenshots/npm_start_output.png)

---

## N2 - Modular Calculator

This activity demonstrates the use of custom Node.js
modules by creating a command-line calculator that
supports basic mathematical operations.

### Main Files

- index.js
- operations.js
- formatter.js

### Concepts

- Custom modules
- require()
- module.exports
- process.argv
- Built-in Node.js modules
- Error handling

### How to Run

```bash
cd set1/n2_calculator
node index.js add 21 5
node index.js subtract 21 5
node index.js multiply 21 5
node index.js divide 21 5
node index.js average 21 5
node index.js divide 21 0
node index.js unknown 21 5
```

### Screenshots

![Addition](set1/n2_calculator/screenshots/add.png)

![Subtraction](set1/n2_calculator/screenshots/subtract.png)

![Multiplication](set1/n2_calculator/screenshots/multiply.png)

![Division](set1/n2_calculator/screenshots/divide.png)

![Average](set1/n2_calculator/screenshots/average.png)

![Division by Zero](set1/n2_calculator/screenshots/devide_by_zero.png)

![Unknown Operation](set1/n2_calculator/screenshots/unknown_operation.png)

---

## N3 - File Manager with fs and path

This activity demonstrates the use of the built-in fs
and path modules to create, read, update, delete,
and list text files.

### Main Files

- index.js
- files/profile.txt
- files/school.txt
- files/third.txt

### Concepts

- File System module
- Path module
- File creation and reading
- Appending and deleting files
- File listing
- Error handling

### How to Run

```bash
cd set1/n3_file_manager
node index.js create notes.txt "Hello World"
node index.js read notes.txt
node index.js update notes.txt "Updated content"
node index.js list
node index.js delete notes.txt
```

### Screenshots

![Create File](set1/n3_file_manager/screenshots/create.png)

![Read File](set1/n3_file_manager/screenshots/read.png)

![Update File](set1/n3_file_manager/screenshots/update.png)

![Delete File](set1/n3_file_manager/screenshots/delete.png)

![List Files](set1/n3_file_manager/screenshots/list.png)

![Missing File Read](set1/n3_file_manager/screenshots/missing_file_read.png)

![Missing File Delete](set1/n3_file_manager/screenshots/missing_file_delete.png)

---

# SET 2

## N4 - Basic HTTP Server

This activity demonstrates creating a web server using
the built-in HTTP module of Node.js. It supports multiple
pages through URL routing and handles invalid requests
using the appropriate HTTP status code.

### Concepts

- Built-in HTTP module
- Request and response objects
- URL routing
- HTTP status codes
- Content-Type headers

### How to Run

```bash
cd set2/n4-server
node index.js
```

### Available Pages

| Page | URL | Status Code |
|---|---|---|
| Home | http://localhost:8000/ | 200 |
| About | http://localhost:8000/about | 200 |
| Contact | http://localhost:8000/contact | 200 |
| Invalid Page | http://localhost:8000/invalid | 404 |

### Screenshots

![Home Page](set2/n4-server/screenshots/n4_home.png)

![About Page](set2/n4-server/screenshots/n4_about.png)

![Contact Page](set2/n4-server/screenshots/n4_contact.png)

![404 Page](set2/n4-server/screenshots/n4_404.png)

---

## N5 - Books REST-style API

This activity demonstrates a REST-style API for managing
book records using HTTP methods and JSON responses.
The records are stored in an array without a database.

### Concepts

- REST API
- HTTP methods
- JSON request and response handling
- CRUD operations
- Input validation
- HTTP status codes

### How to Run

```bash
cd set2/n5-api
node index.js
```

Base URL: http://localhost:8000

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/books | Retrieves all books |
| GET | /api/books/:id | Retrieves a specific book |
| POST | /api/books | Adds a new book |
| PUT | /api/books/:id | Updates an existing book |
| DELETE | /api/books/:id | Deletes a book |

### Sample Data

| ID | Title | Author |
|---|---|---|
| 1 | Introduction to Programming | Knight Velazquez |
| 2 | Web Development Basics | Shun Kim |
| 3 | Learning Node.js | Valerian Volkzki |

### HTTP Status Codes

- 200 OK
- 201 Created
- 400 Bad Request
- 404 Not Found

### Screenshot

![Books REST API](set2/n5-api/screenshots/n5_get_all_books.png)

### Additional Documentation

[N5 API Documentation](set2/n5-api/README.md)

---

## N6 - Middleware and API Testing

This activity extends the Books REST API from N5 by
implementing custom logger and JSON middleware.
All five endpoints are tested using the Postman
extension in Visual Studio Code.

### Middleware Functions

- Logger Middleware - displays the HTTP method, URL,
  and date and time of every request.
- JSON Middleware - automatically sets the response
  Content-Type header to application/json.
- next() - continues execution to the next middleware
  or route handler.

### Middleware Execution Flow

Client Request -> Logger Middleware -> JSON Middleware
-> Route Handler -> JSON Response

### How to Run

```bash
cd set2/n6-middleware
node index.js
```

Base URL: http://localhost:8000

### API Testing Results

| Method | Endpoint | Status Code |
|---|---|---|
| GET | /api/books | 200 |
| GET | /api/books/:id | 200 |
| POST | /api/books | 201 |
| PUT | /api/books/:id | 200 |
| DELETE | /api/books/:id | 200 |

### Screenshots

![GET All Books](set2/n6-middleware/screenshots/n6_get_all.png)

![GET Specific Book](set2/n6-middleware/screenshots/n6_get_single.png)

![POST New Book](set2/n6-middleware/screenshots/n6_post.png)

![PUT Update Book](set2/n6-middleware/screenshots/n6_put.png)

![DELETE Book](set2/n6-middleware/screenshots/n6_delete.png)

![Terminal Logger](set2/n6-middleware/screenshots/n6_logger.png)

### Additional Documentation

- [N6 Middleware Documentation](set2/n6-middleware/README.md)
- [N6 Written Answers](set2/n6-middleware/N6_answers.docx)

---

## Technologies Used

- Node.js
- JavaScript
- npm
- Custom Node.js modules
- File System module
- Path module
- HTTP module
- REST API
- JSON
- Middleware
- Postman
- Visual Studio Code
- Git and GitHub

---

## Repository Structure

```text
ELEC3-Nodejs-PERALTA/
|-- README.md
|-- .gitignore
|-- set1/
|   |-- n1_setup/
|   |   |-- index.js
|   |   |-- package.json
|   |   |-- package-lock.json
|   |   |-- N1_answers.docx
|   |   `-- screenshots/
|   |-- n2_calculator/
|   |   |-- index.js
|   |   |-- operations.js
|   |   |-- formatter.js
|   |   `-- screenshots/
|   `-- n3_file_manager/
|       |-- index.js
|       |-- files/
|       `-- screenshots/
`-- set2/
    |-- n4-server/
    |   |-- index.js
    |   `-- screenshots/
    |-- n5-api/
    |   |-- index.js
    |   |-- README.md
    |   `-- screenshots/
    `-- n6-middleware/
        |-- index.js
        |-- README.md
        |-- N6_answers.docx
        `-- screenshots/
```

---

## Important Notes

- Run each activity from the root repository folder
  using the commands provided.
- Stop the running HTTP server using Ctrl+C before
  starting another server on port 8000.
- N5 and N6 store book records temporarily in an array.
  Changes reset when the server is restarted.
- The node_modules folder must not be included
  in the submitted repository.

## Learning Reference

[Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
