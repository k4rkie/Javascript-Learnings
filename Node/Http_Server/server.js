const http = require("http");
const PORT = 5000;

const server = http.createServer((req, res) => {
  const myURL = new URL(req.url, `http://${req.headers.host}`);
  const path = myURL.pathname;
  const search = myURL.search;
  const name = myURL.searchParams.get("name") || "Guest";

  function giveResponse(statusC, contentType, data) {
    res.statusCode = statusC;
    res.setHeader("Content-Type", contentType);
    res.end(data);
  }
  if (req.method === "GET") {
    if (path === "/") {
      giveResponse(200, "text/html", "<h1>Welcome to the page!!</h1>");
    } else if (path === "eabout") {
      giveResponse(200, "text/html", "<h1>About Page</h1>");
    } else if (path === "/contacts") {
      if (search != "") {
        giveResponse(
          200,
          "text/html",
          `<h1>Hey ${name} Welcome to the Contacts Page</h1>`
        );
      } else {
        giveResponse(200, "text/html", "<h1>Contacts Page</h1>");
      }
    } else {
      const data = "Error 404 \n Page not found!!";
      giveResponse(404, "text/html", data);
    }
  }
});
server.listen(PORT, () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});
