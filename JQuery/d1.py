import json
data="""{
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
}"""
userdata=json.loads(data)
print((userdata['address']['pincode']))