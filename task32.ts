const currentUsers32 = ["john","alice","sana","mike","amir"];
const newUsers32 = ["Sana","Bob","ALICE","karim","john"];
for (const candidate of newUsers32) {
  const lower = candidate.toLowerCase();
  if (currentUsers32.map(x=>x.toLowerCase()).includes(lower)) {
    console.log(`${candidate} is taken; please choose a different username.`);
  } else {
    console.log(`${candidate} is available.`);
  }
}
