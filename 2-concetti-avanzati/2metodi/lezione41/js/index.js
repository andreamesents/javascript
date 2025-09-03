const frontend = ["react", "javascript", "css", "html"];
console.log(frontend.length); // 4

const backend = ["go", "java", "c#", "python"];
const developer = frontend.concat(backend);

developer.reverse()

developer.unshift("dart")
console.log(developer.shift())

developer.push("swift");
console.log(developer.pop())


console.log("copia", developer.slice(2))
console.log("copia", developer.slice(1, 4))




console.log("DEVELOPER", developer)