const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const parseURL = url.parse(req.url, true);
    // console.log(parseURL);
    const queryParams = parseURL.query;

    res.writeHead(200, { 'content-type': 'application/json' });

    res.end(JSON.stringify({
        message: "Query Parameter received",
        q: queryParams
    }))
})

server.listen(3000, () => {
    console.log("Server started at 3000");
})
