const data = {
    "name": "xyz",
    "age": 24,
    "course": [
        "c",
        "cpp",
        "python"
    ],
    "address": {
        "pincode": 123456,
        "ciyt": "surat"
    }
}
// console.log(typeof data);
// const t1 = JSON.parse(data);
// console.log(t1);
// console.log(t1.address.pincode);
const t1 = JSON.stringify(data);
console.log(t1.address.pincode);