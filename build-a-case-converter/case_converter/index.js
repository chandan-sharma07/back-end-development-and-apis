function getUpperCase(string) {
    return string.toUpperCase();
}

function getLowerCase(str) {
    return str.toLowerCase();
}

function getSentenceCase(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function getProperCase(str) {
    return str
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}



console.log(getUpperCase("hello"));
// HELLO

console.log(getLowerCase("HELLO"));
// hello

console.log(getSentenceCase("hello WORLD"));
// Hello world

console.log(getProperCase("hello world"));
// Hello World


module.exports = {
    getUpperCase,
    getLowerCase,
    getSentenceCase,
    getProperCase
};