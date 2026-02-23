const fs = require('fs');

// --------------------------------------------------------

// // Making a new directory called ./myFolder:
// fs.mkdir('./myFolder', (err) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log('Folder Created Successfully');
//     }
// })

// ---------------------- Write File ----------------------------------

// const data = "Welcome to MLP...";

// fs.writeFile('./myFolder/myFile.txt', data, (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     } else {
//         console.log('Writen to file successfully!');
//     }
// })


// const data = 'Hi,this is newFile.txt';

// fs.writeFile('./myFolder/myFile.txt', data, { flag: 'a' }, (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     } else {
//         console.log('Writen to file successfully!');
//     }
// })

// ------------------------- Read File -------------------------------


// fs.readFile('./myFolder/myFile.txt', { encoding: 'utf-8' }, (err, data) => {
//     if (err) {
//         console.log(err);
//         return;
//     } else {
//         console.log('File read successfully! Here is the data');
//         console.log(data);
//     }
// })

// -------------------------- Rename ------------------------------


fs.rename('./myFolder/myFile.txt', './myFolder/newFile.txt', (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('File renamed successfully!')
})

// --------------------------------------------------------


// fs.unlink('./myFolder/newFile.txt', (err) => {
//     if (err) {
//         console.log(err);
//         return;
//     }
//     console.log('File Deleted Successfully!')
// })

// --------------------------------------------------------
// --------------------------------------------------------
// --------------------------------------------------------
