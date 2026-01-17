const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end(`
      <form action="/message" method="POST">
        <label>Username:</label>
        <input type="text" name="username" />
        <button type="submit">Submit</button>
      </form>
    `);
  }
   else if (url === "/message") {
    let body = [];

    req.on("data", chunk => {
      body.push(chunk);
    });

    req.on("end", () => {
      const parsedBody = Buffer.concat(body).toString();
      const value = parsedBody.split("=")[1];

      fs.writeFile("formvalues.txt", value, () => {
        res.statusCode = 302;
        res.setHeader("Location", "/");
        res.end();
      });
    });
  } 
  else if (url === "/read") {
    fs.readFile("formvalues.txt", (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error reading file");
        return;
      }
      res.setHeader("Content-Type", "text/plain");
      res.end(data.toString());
    });
  } 
  else {
    res.statusCode = 404;
    res.end("Page not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
