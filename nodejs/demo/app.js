// console.log('hiiii');

// console.log(__dirname);
// console.log(__filename)

// const fs = require('fs');
// fs.mkdir('./test', (err) => {
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log('folder created...')
//     }
// })

// const data = "hellooo Mlp Students....";
// fs.writeFile('./test/data1.txt', data, (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     else {
//         console.log("file created");
//     }
// })

// fs.readFile('./test/data.txt', { encoding: 'utf-8' }, (err, data) => {
//     if (err) {
//         console.log(err); s
//         return;
//     }
//     else {
//         console.log(data);
//     }
// })

// fs.rename('./test/data2.txt', './test/data.txt', (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     else {
//         console.log('file rename');
//     }
// })

// fs.unlink('./test/data.txt', (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log('file deleted')
// })