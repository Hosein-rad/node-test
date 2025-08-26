const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(`req object: ${req} \nres object: ${res}`);
});

server.listen(8080, "localhost", () =>
  console.log(`server running at port 8080`)
);
