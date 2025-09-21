function scoreForAlien27(color: string) {
  if (color === "green") return 5;
  else if (color === "yellow") return 10;
  else if (color === "red") return 15;
  return 0;
}
console.log("Green =>", scoreForAlien27("green"));
console.log("Yellow =>", scoreForAlien27("yellow"));
console.log("Red =>", scoreForAlien27("red"));
