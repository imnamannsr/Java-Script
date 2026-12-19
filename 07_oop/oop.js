const user = {
    username: "Naman",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function (){
        console.log(this)
    }
}

console.log(user.getUserDetails())

function User (username,loginCount,isLoggedIn){
    this.Username = username,
    this.loginCount = loginCount,
    this.isLoggedIn = isLoggedIn,

    this.greetings = function(){
        console.log(`Welcome ${this.Username}`)
    }
}

const UserOne = new User("Naman",67,true)
const UserTwo = new User("Aditi", 68, false)

console.log(UserOne)
console.log(UserTwo)