//Singleton

const mySym = Symbol("key1")

const JsUser = {
    name : "Naman",
    "Full Name" : "Naman Singh Rajput",
    [mySym] : "mykey1",
    age : 20,
    location : "Bhopal",
    email : "namansr07@gmail.com",
    isloggedIn : true
}

console.log(JsUser.email)
console.log(JsUser["Full Name"]) // both are correct way to access elements but [] is used generally
console.log(JsUser[mySym]) // Datatype -> Symbol

JsUser.email = "namansr07@chatgpt.com"
//Object.freeze(JsUser)
JsUser.email = "namansr07@microsoft.com" //This change will not be reflected in the output as freeze is applied
console.log(JsUser)

JsUser.greeting = function(){
    console.log("Hello Js");
}
JsUser.greeting2 = function(){
    console.log(`Hello Js User, ${this.name}`)
}

console.log(JsUser.greeting())
console.log(JsUser.greeting2())