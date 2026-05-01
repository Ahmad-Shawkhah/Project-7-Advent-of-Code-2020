// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// split the input into an array of boarding passes
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const passes = input.replace(/\r/g, "").trim().split("\n");

//----------------------------------------------------------------------

// we keep halving the range until one number remains
// F or L = take the lower half, B or R = take the upper half
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil
function findPosition(letters, low, high) {
  for (let i = 0; i < letters.length; i++) {
    const mid = (low + high) / 2;

    if (letters[i] === "F" || letters[i] === "L") {
      // take the lower half — new high is the floor of the midpoint
      high = Math.floor(mid);
    } else {
      // take the upper half — new low is the ceil of the midpoint
      low = Math.ceil(mid);
    }
  }
  // low and high are now equal — that's our position
  return low;
}

//-----------------------------------------------------------------------------

// first 7 characters (F/B) determine the row (range 0-127)
// last 3 characters (L/R) determine the column (range 0-7)
// seat ID = row * 8 + col
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
function part1(passes) {
  let highestSeatId = 0;

  for (let i = 0; i < passes.length; i++) {
    // first 7 letters are for the row
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/slice
    const rowLetters = passes[i].slice(0, 7);

    // last 3 letters are for the column
    const colLetters = passes[i].slice(7);

    // find the row (0 to 127) and column (0 to 7)
    const row = findPosition(rowLetters, 0, 127);
    const col = findPosition(colLetters, 0, 7);

    // calculate the seat ID and keep track of the highest one we find
    const seatId = row * 8 + col;

    if (seatId > highestSeatId) {
      highestSeatId = seatId;
    }
  }

  console.log("Part 1 Answer:", highestSeatId);
}

part1(passes);