const https = require('https'); // Use 'http' for non-secure connections

const url = 'https://jsonplaceholder.typicode.com/users';

https.get(url, (res) => {
    let data = '';

    // A chunk of data has been received.
    res.on('data', (chunk) => {
        data += chunk;
    });

    // The whole response has been received.
    res.on('end', () => {
        try {
            const parsedData = JSON.parse(data);
            console.log(parsedData);
        } catch (e) {
            console.error(`Error parsing JSON: ${e.message}`);
        }
    });

}).on('error', (err) => {
    console.error(`Error: ${err.message}`);
});