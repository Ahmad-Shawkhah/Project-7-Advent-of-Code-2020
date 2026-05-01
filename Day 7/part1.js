// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// Split the input into an array of rules
// replace() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// trim() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// split() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = input.replace(/\r/g, "").trim().split("\n");

//----------------------------------------------------------------------



// we parse all rules into an object
// each key is a bag color and each value is an array of colors it directly contains
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
const rules = {};

for (let i = 0; i < lines.length; i++) {
  // Split each line into two parts on " bags contain "
  // Left side is the bag color, right side is what it contains

  const parts = lines[i].split(" bags contain ");
  const bagColor = parts[0];

  // start with an empty array for this bag's contents
  rules[bagColor] = [];

  // and if the bag contains nothing, skip it
  if (parts[1] === "no other bags") {
    continue;
  }

  // split the contents by ", " to get each inner bag
  const contents = parts[1].split(", ");

  for (let j = 0; j < contents.length; j++) {
    // to remove the number at the start and "bag"/"bags." at the end
    // so we only need the color name
    // we replace() with regex removes leading digit and trailing bag/bags text
    const color = contents[j].replace(/^\d+ /, "").replace(/ bags?\.?$/, "");
    rules[bagColor].push(color);
  }
}

// now we check if any of the bag's direct contents are shiny gold
// and if not, we recursively check each of those bags too
// https://developer.mozilla.org/en-US/docs/Glossary/Recursion
function canContainGold(color) {
  const contents = rules[color];

  for (let i = 0; i < contents.length; i++) {
    // if this bag directly contains shiny gold, return true
    if (contents[i] === "shiny gold") {
      return true;
    }
    // or otherwise check if that bag can eventually contain shiny gold
    if (canContainGold(contents[i])) {
      return true;
    }
  }

  // this for none of the contents lead to shiny gold
  return false;
}

// first we count how many bag colors can eventually contain shiny gold
function part1(rules) {
  let count = 0;

  // Check every bag color in our rules
  // Object.keys() returns an array of all the keys in the object
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys
  const allColors = Object.keys(rules);

  for (let i = 0; i < allColors.length; i++) {
    if (canContainGold(allColors[i])) {
      count++;
    }
  }

  console.log("Part 1 Answer:", count);
}

part1(rules);