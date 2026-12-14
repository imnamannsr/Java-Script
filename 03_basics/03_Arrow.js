const user = {
    username : "Naman",
    id: 999, 

    welcomeMessage : function () {
        console.log(`${this.username}, Welcome to website`)
        console.log(this)
    }
}

user.welcomeMessage()
user.username = "Aditi"
user.welcomeMessage()

console.log(this) //Empty object, as there is no context in global environment

function bellaciao(){
    let username = "Naman"
    console.log(this.username) //Undefined
}

bellaciao()

//Arrow functions

const bellachai = () => {
    let username = "Naman"
    console.log(this)
}

bellachai()


const addTwo = (num1,num2) => (num1+num2)
const objreturn = () => ({username : "Aditi"})

console.log(addTwo(3,4))
console.log(objreturn())