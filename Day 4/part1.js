// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// fix Windows line endings and split by blank lines to get each passport
// each passport is a chunk of text separated by a blank line (\n\n)
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split

const passports = input.replace(/\r/g, "").trim().split("\n\n");

//the 7 required fields (cid is optional so we leave it out)
const requiredFields = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];

//----------------------------------------------------------------------

// for each passport chunk we split by spaces and newlines to get key:value pairs
// then check if every required field exists in that passport
function part1(passports) {
  let validCount = 0;

  for (let i = 0; i < passports.length; i++) {
    // split on any whitespace (spaces or newlines) using a regex
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
    const fields = passports[i].split(/\s+/);

    // and build an object to store all the keys in this passport
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
    const passport = {};

    for (let j = 0; j < fields.length; j++) {
      // each field looks like "byr:1937" so we split on ":" to get key and value

      const parts = fields[j].split(":");
      passport[parts[0]] = parts[1];
    }

    // every() returns true only if all required fields are found
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
    const isValid = requiredFields.every(function (field) {
      return passport[field] !== undefined;
    });

    if (isValid) {
      validCount++;
    }
  }

  console.log("Part 1 Answer:", validCount);
}

part1(passports);