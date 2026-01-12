Blogging Platform API
This project is a fully functional CRUD API for a simple blogging platform built using Node.js, Express, and MongoDB. This is an individual project developed to demonstrate back-end and database management skills.



Core Functionality
The application implements all required RESTful API endpoints:


POST /blogs: Create a new blog post with a title, body, and optional author.



GET /blogs: Retrieve a list of all blog posts from the database.

GET /blogs/:id: Retrieve a single blog post by its unique ID.

PUT /blogs/:id: Update an existing blog post by its ID.

DELETE /blogs/:id: Remove a blog post from the database by its ID.

Data Requirements
Each blog post in the database includes the following fields:


Title (String): Required field.


Body (String): Required field.


Author (String): Optional, defaults to "Anonymous" if not provided.

Timestamps: Automatically tracks createdAt and updatedAt.

Error Handling & Validation
Data Validation: The API ensures that no post is saved without a title and body.

HTTP Status Codes: Returns appropriate codes, such as 201 Created for success, 404 Not Found for missing resources, and 400 Bad Request for invalid data or ID formats.

Database Safety: Implements error handling for database connection issues and invalid requests.


Simple Interface
As part of the full-stack development requirement, a basic front-end interface is provided in the public folder. This allows users to create and view posts directly through a web browser.


Getting Started
Initialize Project:

Bash
npm install
Setup Database: Ensure your MongoDB URI is correctly configured in the app.js or .env file.

Run the Server:

Bash
node app.js
Testing: The API can be tested manually using tools like Postman or the provided web interface.