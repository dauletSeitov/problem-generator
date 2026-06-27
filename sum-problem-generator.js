console.log(`hiiii`)

function generate(){

    let firstNumber = generateRandomNumber(5)
    let secondNumber = generateRandomNumber(5)

    console.log(`${firstNumber} + ${secondNumber} = `)

}


function generateRandomNumber(max) {
  return Math.floor(Math.random() * max);
}

let pages = 1
for(let i = 0; i < 500; i++){
    if(i%10 === 0){
        console.log(pages)
        pages ++
    }
    generate()
}