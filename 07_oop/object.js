// Functions, arrays , strings all are treated as Object in js

function createUser(username,score){
    this.username = username,
    this.score = score
}

createUser.prototype.increment = function(){
    this.score++;
}
createUser.prototype.printMe = function(){
    console.log(`Score is ${this.score}`)
}

const user1 = new createUser("Naman", 50)
const user2 = new createUser("Aditi", 60)

user1.increment()
user1.printMe()
user2.printMe()