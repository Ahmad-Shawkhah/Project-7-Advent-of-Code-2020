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

//--------------------------------------------------------------------------

// for each group we split into individual people
// then we check each letter in the first person's answers
// and if every other person also has that letter, it counts
function part2(groups) {
  let total = 0;

  for (let i = 0; i < groups.length; i++) {
    // split the group into individual people's answers
    const people = groups[i].split("\n");

    // we use the first person's answers as our starting point
    // and check each of their letters against everyone else
    const firstPerson = people[0];

    for (let j = 0; j < firstPerson.length; j++) {
      const letter = firstPerson[j];

      // check if every person in the group has this letter
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes
      
      const everyoneAnswered = people.every(function(person) {
        return person.includes(letter);
      });

      if (everyoneAnswered) {
        total++;
      }
    }
  }

  console.log("Part 2 Answer:", total);
}

part2(groups);