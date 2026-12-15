const myLanguages  = {
    js : "JavaScript",
    cpp:"C++",
    rb : "ruby",
    py : "python"
}

for (const key in myLanguages) {
    console.log(`${key} shortcut is for ${myLanguages[key]}`)
}