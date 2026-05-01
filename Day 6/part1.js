// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// fix Windows line endings and split by blank lines to get each group
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

const groups = input.replace(/\r/g, "").split("\n\n");

//-----------------------------------------------------------------------------

// for each group we combine all answers into one string and use a Set
// to count only unique letters since duplicates are ignored automatically
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
function part1(groups) {
  let total = 0;

  for (let i = 0; i < groups.length; i++) {
    // remove newlines so all answers in the group become one single string
    // like "abc\ndef" becomes "abcdef"
    const allAnswers = groups[i].replace(/\n/g, "");

    // put the string into a Set so duplicates are automatically removed
    // Set.size gives us the number of unique letters
    const uniqueAnswers = new Set(allAnswers);

    // add this group's unique count to the total
    total += uniqueAnswers.size;
  }

  console.log("Part 1 Answer:", total);
}

part1(groups);