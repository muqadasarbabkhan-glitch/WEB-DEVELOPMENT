let dinnerList16: string[] = ["Malala", "Khaled", "Rumi"];
console.log("Good news — a bigger table is available.");
dinnerList16.unshift("Amina");
dinnerList16.splice(Math.floor(dinnerList16.length/2), 0, "Bilal");
dinnerList16.push("Hassan");
for (const person of dinnerList16) {
  console.log(`Dear ${person}, please join the dinner.`);
}
