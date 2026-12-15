const coding = ["js", "ruby", "cpp", "python"]

//function

printMe("By function In ForEach\n")
coding.forEach( function (val) {
    console.log(val)
})

//ArrowFunction

printMe("\nBy Arrow Function In ForEach\n")
coding.forEach( (item) => {
    console.log(item)
})

//Defining function

printMe("\nBy Defining Function In ForEach\n")
function printMe(item){
    console.log(item)
}
coding.forEach(printMe)


//For each in object array
printMe("\nForEach in array containing objects\n")
const myCoding = [
    {
        languageName : "javascript",
        languageFileName : "js"
    },
    {
        languageName : "c++",
        languageFileName : "cpp"
    },
    {
        languageName : "python",
        languageFileName : "py"
    }
]

myCoding.forEach( (item) => {
    console.log(`Language name ${item.languageName}, file name as ${item.languageFileName}`)
})