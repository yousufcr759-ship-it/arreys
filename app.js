var cities = ["New York", "Los Angeles", "Chicago"];
var userInput = prompt("Enter city name");
var isValid = false;

for (var i = 0; i < cities.length; i++) {
    if (userInput === cities[i]) {
        alert("Yes, it is");
        isValid = true;
        break;
    }
}

if (isValid === false) {
    alert("No, it is not");
}

console.log("isValid:", isValid);
