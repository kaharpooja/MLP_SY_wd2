const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.write('<h1> MLP Student </h1>');
    res.end('how r you');
})

server.listen(3000, () => {
    console.log('sever created');
})