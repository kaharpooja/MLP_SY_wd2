// The res.writeHead() method is used to set the status code and response headers.
const http = require('http');

const server = http.createServer((req, res) => {

    res.writeHead(200, { 'content-type': 'text/plain' })
    res.end('hiiii how r you')
})

server.listen(5000, () => { }
)

// const fs = require('fs');

// fs.rename('./test/data.txt', './test/data2.txt', (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     else {
//         console.log('file rename suceessfully');
//     }
// })

// fs.unlink('./test/data1.txt', (err) => {
//     if (err) {
//         console.log(err)
//     }
//     else {
//         console.log('file delete');
//     }
// })