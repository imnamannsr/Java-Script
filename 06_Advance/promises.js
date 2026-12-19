//Promise 1

const promiseone = new Promise(function (resolve,reject) {
    //Do an async task
    //DB calls, cryptography, network
    setTimeout(function(){
        console.log("Asynce task is complete")
        resolve()
    },1000)
})

promiseone.then(function(){
    console.log("Promise Consumed")
})

//Promise 2 (Another syntax)

new Promise(function(resolve,reject){
    setTimeout(() => {
        console.log("Async task 2")
        resolve()
    }, 1000);
}).then(function(){
    console.log("Async 2 resolved")
})

//Promise 3 (Passing arguments in function)

const promiseThree = new Promise(function(resolve,reject){
    setTimeout(() => {
        resolve({username : "Naman" , email : "namansr07@gmail.com"})
    }, 1000);
})

promiseThree.then(function(user){
    console.log(user)
})

//Promise 4 

const promiseFour = new Promise (function (resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username : "Naman", password : "Naman@password"})
        } else{
            reject('Error: Something went wrong')
        }
    },1000)
})

promiseFour.then((user) => {
    return user.username
}).then((myUsername) => {     
    console.log(myUsername) //Prints username if error != true
}).catch((error) => {
    console.log(error) //Prints if error = true
})

//Promise 5

const promiseFive = new Promise (function (resolve,reject){
    setTimeout(function(){
        let error = true
        if(!error){
            resolve({username : "Javascript", password : "Naman@password"})
        } else{
            reject('Error: JS went wrong')
        }
    },1000)
})

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response)
    }
    catch (error){
        console.log(error)
    }
}

consumePromiseFive() 

async function getAllUsers(){
    try{
        const response = await fetch ('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        console.log(data)
    }
    catch(error){
        console.log("Error: ", error)
    }
}

getAllUsers()

//OR

fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
})
.then((data)=>{
    console.log(data)
})
.catch(() => console.log("Error fetching"))