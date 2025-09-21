const magicians42 = ["Houdini","Copperfield","Blaine"];
function makeGreat42(list: string[]) {
  for (let i=0;i<list.length;i++) list[i] = "The Great " + list[i];
}
makeGreat42(magicians42);
showMagicians42 = (arr: string[]) => { for (const a of arr) console.log(a); }
showMagicians42(magicians42);
