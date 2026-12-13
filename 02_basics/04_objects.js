//const tinderUser = new Object() // Singleton object
const tinderUser = {} //Non Singleton object

tinderUser.id = "25U030059"
tinderUser.name = "Naman"
tinderUser.isLoggedIn = false

console.log(tinderUser)
console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser)) //Returns key value pairs as arrays

console.log(tinderUser.hasOwnProperty('name'))

//Nested Objects
const regularUser = {
    email : "some@gmail.com",
    fullname: {
        userfullname:{
            firstname : "Naman",
            lastname : "Singh"
        }
    }
}

console.log(regularUser.fullname.userfullname.firstname)

//Combining Objects

const obj1 = {1:"a", 2: "b"}
const obj2 = {3:"c", 4: "d"}
const obj3 = {5:"e", 6: "f"}

//const obj4 = Object.assign({}, obj1, obj2, obj3) //{} is used as a target object and other as source
const obj4 = {...obj1,...obj2,...obj3} //Used most of the time
console.log(obj4)

const users = [
    {
        id: 1,
        email: "namansr07@gmail.com"
    },
    {
        id: 2,
        email: "namansr07@gmail.com"
    },
    {
        id: 3,
        email: "namansr07@gmail.com"
    },
    {
        id: 4,
        email: "namansr07@gmail.com"
    }
]

console.log(users[1].email)

//De-Structure 

const course = {
    coursename : "js",
    price : "free",
    courseInstructor : "Hitesh Chaudhary"
}

const {courseInstructor : CI} = course
console.log(CI)