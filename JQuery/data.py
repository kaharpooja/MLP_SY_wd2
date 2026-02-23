import json
data ="""{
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
#print(type(data))

todo = json.loads(data)
print(todo)
