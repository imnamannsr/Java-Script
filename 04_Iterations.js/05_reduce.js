const myNums = [1,2,3]

const myTotal = myNums.reduce((acc,Curr) => { 
    console.log(`acc : ${acc} and Curr : ${Curr}`)
    return acc + Curr
}, 2)

console.log(myTotal)