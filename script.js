function randomaizer(min = 1, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

var amountExamples = +prompt("How many examples do you want to solve?",);

for (var i = 0; i < amountExamples; i++) {
    var num1 = randomaizer();
    var num2 = randomaizer();
    let symbol = randomaizer(1, 4);
    let example = 0;
    if (symbol == 1) {
    example = num1 + num2;
    symbol = "+";
    }
    else if (symbol == 2) {
    example = num1 - num2;
    symbol = "-";
    }   
    else if (symbol == 3) {
    example = num1 * num2;
    symbol = "*";
    }
    else if (symbol == 4) {
    example = num1 / num2;
    example = example.toFixed(2);
    symbol = "/";
    } 
    else {
    alert("Error");
    break;
    }
    let answer = +prompt(num1 + symbol + num2 + " = ?");
    let message = example == answer ? "Correct!" : "Wrong! The correct answer is " + example;
    alert(message); 
}