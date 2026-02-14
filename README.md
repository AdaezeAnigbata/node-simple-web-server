# Task 5: Node.js & NPM Web Server

## 📌 Project Overview

This project is a simple, custom web server built to practice the fundamentals of Node.js and NPM. I built this server from scratch to handle basic routing and serve styled HTML without relying on heavy frameworks like Express.

## 🛠️ Core Technologies Used

- **Node.js (`http` module):** Used to create the local server and listen for incoming web requests.
- **NPM:** Used to initialize the project (`package.json`) and manage external dependencies.
- **`slugify` (NPM Package):** A third-party tool used to automatically convert messy text strings into clean, URL-friendly formats.
- **Vanilla JavaScript:** Used to write the server logic and render HTML directly to the browser using template literals.

## 🚀 Features

- **Local Server:** Boots up and listens for requests on port 8000.
- **Native Routing:** Handles specific URL paths (like `/` or `/overview`) and includes a custom `404 Error` page to catch invalid links.
- **Live Package Demo:** Dynamically displays the output of the `slugify` package on the frontend to show the NPM dependency in action.

## 💻 How to Run This Project Locally

To test this server on your own machine, follow these quick steps:

1. Clone this repository to your computer.
2. Open your terminal and navigate to the project folder.
3. Run `npm install` to download the necessary dependencies (like `slugify`).
4. Run `node index.js` to start the server.
5. Open your web browser and go to `http://localhost:8000`.

---

_Developed by Adaeze Anigbata, Junior Frontend Developer_
