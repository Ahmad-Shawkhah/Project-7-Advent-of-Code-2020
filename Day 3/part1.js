// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// split the input into an array of lines, fix Windows line endings
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const rows = input.replace(/\r/g, "").trim().split("\n");

//-----------------------------------------------------------------------------

// we move right 3 and down 1 each step until we pass the last row
// the grid repeats infinitely to the right, so we use % (modulo)
// to wrap the column position back around when it exceeds the row width
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder

function part1(rows) {
  const rowWidth = rows[0].length; // width of one row
  let col = 0;                     // starting column position
  let trees = 0;                   // tree counter

  // we skip row 0 since that's where we start standing
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
  for (let row = 1; row < rows.length; row++) {
    // move right 3 each step
    col += 3;

    // wrap the column arond using modulo if we go past the row width
    const wrappedCol = col % rowWidth;

    // and check if the current position is a tree (#)
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt
    
    if (rows[row].charAt(wrappedCol) === "#") {
      trees++;
    }
  }

  console.log("Part 1 Answer:", trees);
}

part1(rows);