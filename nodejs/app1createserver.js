const { createServer } = require('http');

const server = createServer((request, response) => {
    response.writeHead(400, { 'Content-Type': 'text/html' });
    response.write('<h1>Helloo World</h1>');
    return response.end();
})

server.listen(8080);