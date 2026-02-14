const fs = require("fs");
const http = require("http");

// NPM Package
const slugify = require("slugify");

// A messy string to demonstrate the package
const originalString = "Node and NPM Task!";
const cleanSlug = slugify(originalString, { lower: true });

// Server
const server = http.createServer((req, res) => {
  // Simple Routing
  if (req.url === "/" || req.url === "/overview") {
    res.writeHead(200, { "Content-type": "text/html" });

    // Using template literals (`) to write a styled HTML explanation!
    res.end(`
            <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 40px auto; padding: 30px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); border-radius: 10px; color: #333;">
                
                <h1 style="color: #2c3e50; text-align: center;">Task 5</h1>
                <p style="font-size: 1.1rem; text-align: center; color: #555;">This simple web server portrays my understanding of <b>Node.js</b> and <b>NPM</b>.</p>
                
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">

                <h3 style="color: #27ae60;">Node.js Core Modules</h3>
                <p>I used the built-in <code>http</code> module to create this local web server and handle the routing for this page.</p>
                
                <h3 style="color: #cb3837; margin-top: 25px;">NPM (Node Package Manager)</h3>
                <p>I initialized a <code>package.json</code> file and used NPM to install the third-party <code>slugify</code> package.</p>

            </div>
        `);
  } else {
    res.writeHead(404, { "Content-type": "text/html" });
    res.end(
      "<h1 style='color: red; font-family: sans-serif; text-align: center; margin-top: 50px;'>Error 404: Page not found!</h1>",
    );
  }
});

server.listen(8000, "127.0.0.1", () => {
  // callback function
  console.log("Listening to requests on port 8000");
});
