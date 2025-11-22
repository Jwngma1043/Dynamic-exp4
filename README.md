# Experiment 4: Display Dynamic Content

## Description
This project demonstrates how to fetch and display dynamic content from a MySQL database using Node.js. It is designed as a simple "blog" or "product list" application where data is stored in a database and rendered on a web page dynamically.

The main goal of this experiment is to understand how server-side programming works in combination with a database to create interactive web applications. Users can view posts with details such as title, content, author, and creation date. The project also demonstrates how to join tables (e.g., posts with users) to fetch related information efficiently.

The project uses the following technologies:
- **Node.js**: To create a server and handle HTTP requests.
- **Express.js**: For routing and serving HTML pages.
- **MySQL**: To store posts and user information.
- **EJS** (Embedded JavaScript Templates) or HTML: To render dynamic content on the web page.
- **npm packages**: `mysql2` for database connection.

## Features
- Fetch data from the database dynamically.
- Display posts with associated author information.
- Render the posts on an HTML page in a clean, structured format.
- Supports multiple posts and authors.
- Demonstrates basic server-database interaction in Node.js.

## Setup Instructions
1. Clone the repository:
```bash
git clone <your-repo-url>
