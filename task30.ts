const usernames30 = ["admin","maria","tom","sara","alex"];
for (const u of usernames30) {
  if (u === "admin") console.log("Hello admin, would you like to see a status report?");
  else console.log(`Hello ${u}, thank you for logging in again.`);
}
