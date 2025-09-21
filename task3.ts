const personName3: string = "Maria";
console.log(personName3.toLowerCase());
console.log(personName3.toUpperCase());
function toTitleCase(s: string) { return s[0].toUpperCase() + s.slice(1).toLowerCase(); }
console.log(toTitleCase(personName3));
