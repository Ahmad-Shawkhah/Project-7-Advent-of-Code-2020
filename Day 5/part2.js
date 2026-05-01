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

//-------------------------------------------------------------------------

// F or L = take the lower half, B or R = take the upper half
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/ceil
function findPosition(letters, low, high) {
  for (let i = 0; i < letters.length; i++) {
    const mid = (low + high) / 2;
    if (letters[i] === "F" || letters[i] === "L") {
      high = Math.floor(mid);
    } else {
      low = Math.ceil(mid);
    }
  }
  return low;
}

//----------------------------------------------------------------------

// the seat is the only missing ID where id-1 and id+1 both exist
// we collect all seat IDs, sort them, then look for the gap
function part2(passes) {
  // collect all seat IDs
  const seatIds = [];

  for (let i = 0; i < passes.length; i++) {
    const row = findPosition(passes[i].slice(0, 7), 0, 127);
    const col = findPosition(passes[i].slice(7), 0, 7);
    seatIds.push(row * 8 + col);
  }

  // sort seat IDs from lowest to highest
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
  seatIds.sort(function (a, b) {
    return a - b;
  });

  // we loop through and find where the gap of 2 is
  // that means one seat is missing in between — that's our seat
  for (let i = 0; i < seatIds.length - 1; i++) {
    if (seatIds[i + 1] - seatIds[i] === 2) {
      console.log("Part 2 Answer:", seatIds[i] + 1);
      return;
    }
  }
}

part2(passes);