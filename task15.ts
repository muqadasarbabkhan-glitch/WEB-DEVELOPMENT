let dinnerGuests15: string[] = ["Malala Yousafzai", "Elon Musk", "Rumi"];
console.log(`${dinnerGuests15[1]} can't make it to dinner.`);
dinnerGuests15[1] = "Khaled";
for (const guest of dinnerGuests15) {
  console.log(`Dear ${guest}, you're invited to dinner.`);
}
