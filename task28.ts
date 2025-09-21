function lifeStage28(age: number) {
  if (age < 2) return "baby";
  else if (age < 4) return "toddler";
  else if (age < 13) return "kid";
  else if (age < 20) return "teenager";
  else if (age < 65) return "adult";
  else return "elder";
}
console.log(lifeStage28(1));
console.log(lifeStage28(3));
console.log(lifeStage28(10));
console.log(lifeStage28(16));
console.log(lifeStage28(30));
console.log(lifeStage28(70));
