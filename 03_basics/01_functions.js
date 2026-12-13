function PrintName (){
    console.log("Naman Singh")
}

PrintName()

function addTwoNumbers(number1, number2){
    console.log(number1+number2)
}

addTwoNumbers(3,4) //Output 7
addTwoNumbers(3,"Yes") //Output 3Yes

function addtwoNumbersReturn (num1,num2){
    let result = num1+num2
    return result
}

const result = addtwoNumbersReturn(3,4)
console.log(result)

function loginUserMessage(username){
    if(!username){
        return `Please enter a username`
    }
    else{
        return `${username} just logged in`
    }
}

console.log(loginUserMessage("Naman"))
console.log(loginUserMessage())

//We can write username = "Default" in parameter of a function to set it's default value whenever there is no user input!
const obj = {
    username : "Naman Singh",
    ID : 59
}

function handleObject(anyobj){
    console.log(`Username is ${anyobj.username} with ID ${anyobj.ID}`)
}

handleObject(obj)