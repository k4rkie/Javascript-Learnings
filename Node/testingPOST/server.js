const http = require("http")
const fsPromise = require("fs").promises
const queryString = require("querystring")
const path = require("path")
const PORT = 5006;

const server = http.createServer((req, res) => {

	async function sendIndexPage(res) {
		try {
			const indexHtml = await fsPromise.readFile("./pages/index.html", "utf8");
			res.writeHead(200, { "Content-Type": "text/html" })
			res.end(indexHtml)
		} catch (error) {
			console.log("Failed to send index!");
		}
	}
	let body = "";
	async function logToJsonFile(req) {

		req.on("data", (chunk) => {
			body += chunk.toString();
		});

		req.on("end", async () => {
			try {

				let comment = queryString.parse(body);

				let commentArray = await fsPromise.readFile("./logs/comments.json", "utf8");

				commentArray = JSON.parse(commentArray);

				const date = new Date();

				let commentObj = {
					"comment": `${comment.comment}`,
					"timestamp": `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}|T-${date.getHours()}:${date.getMinutes()}:${date.getMinutes()}:${date.getMilliseconds()}`,
				}
				commentArray.push(commentObj);

				await fsPromise.writeFile("./logs/comments.json", `${JSON.stringify(commentArray, null, 2)}\n`, "utf8");
			} catch (error) {
				console.log("Error logging comments to json.");
			}
		})
	}
	async function sendCss(res) {
		const css = await fsPromise.readFile("./public/style.css", "utf8")
		res.writeHead(200, { "Content-Type": "text/css" })
		res.end(css)
	}
	if (req.method === "GET" && req.url === "/") {
		sendIndexPage(res)
	} else if (req.method === "POST" && req.url === "/comment") {
		logToJsonFile(req)
		res.writeHead(302, { "Location": "/" })
		res.end()
	} else if (req.method === "GET" && req.url === "/style.css") {
		sendCss(res)
	}
	else {
		res.writeHead(404, { "Content-Type": "text/html" })
		res.end("<h1>Error 404!\nPage not found<h1>")
	}
})

//Listen for requests to the server
server.listen(PORT, () => {
	console.log(`Server is running at http://localhost:${PORT}`);
})    
