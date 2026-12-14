let a = 300
var c = 500
const b = 600

if(true){
    let a = 200 //if used a = 200, it will change the a declared in global scope
    //let a = 200 declares a new variable a locally
    const b = 100 // Const variable declared locally
    // b = 100 will show error as const are immutable
    var c = 400 //this will change the value of c from 500 to 400, even if var c = 400 is written
}

console.log(a)
console.log(b)
console.log(c)

function one(){
    const username = "Naman"
    function two(){
        const website = "Youtube"
        console.log(username)
    }
    //console.log(website) Will give error as website is declared locally in function two

    two()
}

one()


console.log(addone(5)) //Will print 6

function addone(num){
    return num+1;
}

console.log(addtwo(5)) //Will give error as function value is stored in a variable and excuting it before the declaration

const addtwo = function(num){
    return num+2
}

