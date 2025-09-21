const magicians43 = ["Houdini","Copperfield","Blaine"];
function makeGreatCopy43(list: string[]) {
  return list.map(x => "The Great " + x);
}
const greatMagicians43 = makeGreatCopy43([...magicians43]);
console.log("Original magicians:");
for (const m of magicians43) console.log(m);
console.log("Modified magicians:");
for (const m of greatMagicians43) console.log(m);
