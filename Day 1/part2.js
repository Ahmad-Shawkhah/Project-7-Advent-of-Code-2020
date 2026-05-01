// Advent of Code 2020 - Day 1: Report Repair - Part 2
// https://adventofcode.com/2020/day/1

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

// i picks the first number, j picks the second, k picks the third
// and when all three add up to 2020, we multiply and print the answer
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for

function part2(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      for (let k = j + 1; k < numbers.length; k++) {
        if (numbers[i] + numbers[j] + numbers[k] === 2020) {
          console.log("Part 2 Answer:", numbers[i] * numbers[j] * numbers[k]);
          return;
        }
      }
    }
  }
}

part2(numbers);