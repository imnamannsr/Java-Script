//Arrays

const arr = [0,1,2,3,4,5,true,"Naman"]
const arr2 = new Array(2,4,6,8)
console.log(arr[6])

//Array methods
arr2.push(10) //adds 10 at the end
console.log(arr2)
arr2.pop() // removes the last element
console.log(arr2)
arr2.unshift(0) // adds number in the beggining
console.log(arr2)
arr2.shift() // removes the number in the beggining
console.log(arr2)

console.log(arr2.includes(6)) //true or false, value exist or not
console.log(arr2.indexOf(8)) //Returns the index of that number

const newArr = arr2.join()
console.log(arr2) //Original array
console.log(newArr) //Same array but in string


//Difference between slice and splice

const BigArr = [0,1,2,3,4,5]
console.log(BigArr)
const myarr1 = BigArr.slice(1,4)
console.log(myarr1)

console.log(BigArr)
const myarr2 = BigArr.splice(1,4)
console.log(myarr2)
console.log(BigArr) //Splice cuts out the 1 to 4 range (both included) from the original array