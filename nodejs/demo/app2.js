const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html' })
    res.write('<h1>MLP</h1>')
    res.end('how r you');
})
server.listen(5000);