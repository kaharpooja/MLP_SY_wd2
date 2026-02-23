console.log("hiii");
const a = {
    "name": "xyz",
    "phone": "123456",
    "course": [
        "c",
        "cPP",
        "JAVA"
    ],
    "address": {
        "city": "surat",
        "pincode": 123456
    }
};
// console.log(a.address);
// const user = JSON.parse(a);
const user = JSON.stringify(a);
console.log(user);