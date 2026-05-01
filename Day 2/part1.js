// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// split the input into an array of lines
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const lines = input.trim().split("\n");

//----------------------------------------------------------------------

// we split each line into its parts, then count how many times the letter
// appears in the password and check if it falls between min and max
function part1(lines) {
  let validCount = 0;

  for (let i = 0; i < lines.length; i++) {
    // split the line into ["1-3", "a:", "abcde"]
    const parts = lines[i].split(" ");

    // split "1-3" into min and max and convert to numbers
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
    const range = parts[0].split("-");
    const min = Number(range[0]);
    const max = Number(range[1]);

    // remove the colon from "a:" to get just "a"
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    const letter = parts[1].replace(":", "");

    // the password is the third part
    const password = parts[2];

    // we split the password on that letter so the count is the number of pieces minus 1
    // for example "aabca".split("a") gives ["", "", "bc", ""] for  3 matches
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
    
    const count = password.split(letter).length - 1;

    // and check if the count is within the allowed range
    if (count >= min && count <= max) {
      validCount++;
    }
  }

  console.log("Part 1 Answer:", validCount);
}

part1(lines);