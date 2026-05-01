// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// Split the input into an array of rules
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = input.replace(/\r/g, "").trim().split("\n");

//----------------------------------------------------------------------

// we parse all rules into an object
// this time we store both the color AND the quantity for each inner bag
// for example: { "light red": [{ color: "bright white", count: 1 }, ...] }
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
const rules = {};

for (let i = 0; i < lines.length; i++) {
  // split each line into two parts on " bags contain "
  // left side is the bag color, right side is what it contains
  const parts = lines[i].split(" bags contain ");
  const bagColor = parts[0];

  // start with an empty array for this bag's contents
  rules[bagColor] = [];

  // and if the bag contains nothing, skip it
  if (parts[1] === "no other bags.") {
    continue;
  }

  // split the contents by ", " to get each inner bag
  const contents = parts[1].split(", ");

  for (let j = 0; j < contents.length; j++) {
    // we grab the number at the start of the string
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt
    const count = parseInt(contents[j]);

    // and remove the leading number and trailing bag/bags text
    // so we only get the color name
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    const color = contents[j].replace(/^\d+ /, "").replace(/ bags?\.?$/, "");

    rules[bagColor].push({ color: color, count: count });
  }
}

//----------------------------------------------------------------------

// for each inner bag we count the bag itself plus all the bags inside it
// we multiply by count because there could be multiple of that bag
// https://developer.mozilla.org/en-US/docs/Glossary/Recursion
function countBagsInside(color) {
  const contents = rules[color];
  let total = 0;

  for (let i = 0; i < contents.length; i++) {
    const innerColor = contents[i].color;
    const innerCount = contents[i].count;

    // add the bags themselves, plus all the bags inside each of them
    total += innerCount + innerCount * countBagsInside(innerColor);
  }

  return total;
}

// and now we count all bags inside shiny gold
function part2() {
  console.log("Part 2 Answer:", countBagsInside("shiny gold"));
}

part2();