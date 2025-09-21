let dinnerList17: string[] = ["Amina", "Malala", "Bilal", "Khaled", "Rumi", "Hassan"];
console.log("Apologies: the new table won't arrive. Only two guests can be invited.");
while (dinnerList17.length > 2) {
  const removedGuest = dinnerList17.pop();
  console.log(`Sorry ${removedGuest}, I can't invite you to dinner.`);
}
for (const remaining of dinnerList17) {
  console.log(`${remaining}, you are still invited.`);
}
dinnerList17.pop();
dinnerList17.pop();
console.log("Final guest list (should be empty):", dinnerList17);
