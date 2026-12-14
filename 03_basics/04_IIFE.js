// Named IIFE
(function connectDB() {
    console.log("DB Connected");
})(); //Using semicolon is compulsory to declare another IIF! (to terminate)

// Arrow function IIFE with a parameter
((name) => {
    console.log(`Welcome, ${name}`);
})("Naman");


// Prevent global scope pollution: Variables declared
// inside an IIFE stay trapped inside its local scope. 
// They will not overwrite or collide with variables from other scripts or libraries.

// Immediate initialization: Useful for setup code that
//  needs to run once as soon as a file loads—such as establishing a database
//  connection or initializing app configuration.