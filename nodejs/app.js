// let messege = 'Good mornniing';
// console.log(messege);

const fs = require('fs');


//synchronouus Way

// let fileContent = fs.readFileSync('demo.txt', 'utf-8');
// console.log(fileContent);


// for creating new file
// let newFileContent = `Helloo ! This is a new file content :${fileContent}`
// fs.writeFileSync('data.txt', newFileContent, 'utf-8');
// console.log('data is written to a file');

//read file in asynchronous way
// fs.readFile('data.txt', 'UTF-8', (err, data) => {
//     if (err) throw err;
//     console.log(data);
// })


//write file
fs.readFile('data.txt', 'UTF-8', (err, data) => {
    if (err) throw err;
    fs.writeFile('hello.txt', 'UTF-8', (err, data) => {
        if (err) throw err;
        console.log('Data is written to the file');
    })
})