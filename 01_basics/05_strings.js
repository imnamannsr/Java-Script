const name = "Naman "
const repocount = 2

console.log("Hello my name is " + name + "with repo count " + repocount)
//This is not a good way in development

console.log(`Hello my name is ${name} with repo count ${repocount}`)
//This is a better way

const Name = new String('Naman Singh Rajput') 
console.log(Name[0]) //Here string is not considered as an array 
console.log(Name.length)
console.log(Name.toUpperCase())
console.log(Name.charAt(6))
console.log(Name.indexOf('a'))

const firstName = Name.substring(0,5)
console.log(firstName)

const Spacename = "   Naman Singh Rajput  "
console.log(Spacename.trim()) //We can use trimStart and trimEnd too

console.log(Name.replace('Singh Rajput', 'Singh')) //Replaces Singh with Singh Rajput
console.log(Name.includes('Singh')) // true as output

console.log(Name.split(' ', 2)) // split the string in array, and 2 elements as limit