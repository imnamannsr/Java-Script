//Numbers

const balance = new Number(100)
console.log(balance)
console.log(balance.toString().length)
console.log(balance.toFixed(2))

const other = new Number(123.4689)
console.log(other.toPrecision(4))
console.log(other.toPrecision(3))
console.log(other.toPrecision(2))


//Maths

console.log(Math.abs(-4))
console.log(Math.round(4.5))
console.log(Math.ceil(4.6))
console.log(Math.floor(4.6))

console.log(Math.random()) //Gives random values in between 0 and 1

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max-min+1)) + min) //Gives value in between min and max

