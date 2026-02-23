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
// console.log(typeof (data))
// console.log(data.address);
// const todo = JSON.parse(data)
// console.log(todo.address.ciyt);
const todo = JSON.stringify(data)
console.log(typeof todo)