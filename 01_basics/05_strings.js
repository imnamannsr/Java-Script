const name = "Naman "
const repocount = 2

console.log("Hello my name is " + name + "with repo count " + repocount)
//This is not a good way in development

console.log(`Hello my name is ${name} with repo count ${repocount}`)
//This is a better way

const Name = new String('Naman Singh') 
console.log(Name[0]) //Here string is not considered as an array 
console.log(Name.length)
console.log(Name.toUpperCase())
console.log(Name.charAt(6))
console.log(Name.indexOf('a'))