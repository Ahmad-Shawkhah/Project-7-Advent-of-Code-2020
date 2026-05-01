// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// clean up the text, split each line into an array, and convert to numbers
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
const numbers = input.trim().split("\n").map(Number);

//----------------------------------------------------------------------

// we use two loops to check every pair of numbers in the list
// the outer loop picks the first number, inner loop picks the second
// and when they add up to 2020, we multiply and print the answer
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for
function part1(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === 2020) {
        console.log("Part 1 Answer:", numbers[i] * numbers[j]);
        return;
      }
    }
  }
}

part1(numbers);