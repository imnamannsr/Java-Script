const Marvel = ["Thor","Ironman","Captain America"]
const dc = ["Superman", "Batman", "Flash"]

//Marvel.push(dc) //Adds the entire array as an element
//console.log(Marvel)

const allHeros = Marvel.concat(dc) //Concat returns a new array
console.log(allHeros)

const SpreadHeros = [...Marvel,...dc]
console.log(SpreadHeros)

const anotherArray = [1,2,3,[4,5,6], [7,[8,9]]]

const goodArray = anotherArray.flat(Infinity)
console.log(goodArray)

console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({name : "Hitesh"}))


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3))