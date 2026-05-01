// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// split the input into an array of lines and fix Windows line endings
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const rows = input.replace(/\r/g, "").trim().split("\n");

//----------------------------------------------------------------------

// right = how many columns to move right each step
// down  = how many rows to move down each step
// we use % (modulo) to wrap the column around the row width
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/charAt
function countTrees(rows, right, down) {
  const rowWidth = rows[0].length;
  let col = 0;
  let trees = 0;

  // we step by 'down' rows at a time instead of always 1
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
  for (let row = down; row < rows.length; row += down) {
    col += right;
    const wrappedCol = col % rowWidth;

    if (rows[row].charAt(wrappedCol) === "#") {
      trees++;
    }
  }

  return trees;
}

//----------------------------------------------------------------------

// we run all 5 slopes and multiply the results together to get the answer
function part2(rows) {
  const slope1 = countTrees(rows, 1, 1);
  const slope2 = countTrees(rows, 3, 1);
  const slope3 = countTrees(rows, 5, 1);
  const slope4 = countTrees(rows, 7, 1);
  const slope5 = countTrees(rows, 1, 2);

  console.log("Slope (1,1):", slope1);
  console.log("Slope (3,1):", slope2);
  console.log("Slope (5,1):", slope3);
  console.log("Slope (7,1):", slope4);
  console.log("Slope (1,2):", slope5);

  const answer = slope1 * slope2 * slope3 * slope4 * slope5;
  console.log("Part 2 Answer:", answer);
}

part2(rows);