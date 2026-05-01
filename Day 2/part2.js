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

//------------------------------------------------------------------

// the two numbers are now positions in the password (1-indexed)
// and exactly one of these two positions must contain the letter
// if both match or neither match, the password is invalid
function part2(lines) {
  let validCount = 0;

  for (let i = 0; i < lines.length; i++) {
    // split the line into ["1-3", "a:", "abcde"]
    const parts = lines[i].split(" ");

    // split "1-3" into two positions and convert to numbers
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
    const range = parts[0].split("-");
    const pos1 = Number(range[0]);
    const pos2 = Number(range[1]);

    // remove the colon from "a:" to get just "a"
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
    const letter = parts[1].replace(":", "");

    // the password is the third part
    const password = parts[2];

    // we subtract 1 because positions are 1-indexed but JavaScript is 0-indexed
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt
    const match1 = password.charAt(pos1 - 1) === letter;
    const match2 = password.charAt(pos2 - 1) === letter;

    // exactly one must be true, not both and not neither
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators

    if (match1 !== match2) {
      validCount++;
    }
  }

  console.log("Part 2 Answer:", validCount);
}

part2(lines);