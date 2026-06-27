console.log(`hiiii`);

function generate(i) {
    let expression; 
    let result = -1;
  do {
    let firstNumber = generateRandomNumber(10);
    let secondNumber = generateRandomNumber(10);
    let operation = i % 2 == 0 ? "+" : "-";
    if (operation === "+") {
      result = firstNumber + secondNumber;
    } else {
      result = firstNumber - secondNumber;
    }

    if(generateRandomNumber(2) === 0){
        firstNumber = "[ ]"
    } else {
        secondNumber = "[ ]"
    }


     expression = `${firstNumber} ${operation} ${secondNumber} = ${result}`;
  
    } while (result < 0);
  console.log(expression);
}

function generateRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

let pages = 1;
for (let i = 0; i < 500; i++) {
  if (i % 10 === 0) {
    console.log(pages);
    pages++;
  }
  generate(i);
}
