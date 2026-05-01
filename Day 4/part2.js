// fs lets us read files in Node.js
// https://nodejs.org/api/fs.html
const fs = require("fs");

// Read the input file as text
// https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
const input = fs.readFileSync("input.txt", "utf8");

// fix Windows line endings and split by blank lines to get each passport
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
const passports = input.replace(/\r/g, "").trim().split("\n\n");

//------------------------------------------------------------------------

// byr: birth year - must be 4 digits, between 1920 and 2002
function validByr(val) {
  const n = Number(val);
  return val.length === 4 && n >= 1920 && n <= 2002;
}

// iyr: issue year - must be 4 digits, between 2010 and 2020
function validIyr(val) {
  const n = Number(val);
  return val.length === 4 && n >= 2010 && n <= 2020;
}

// eyr: expiration year - must be 4 digits, between 2020 and 2030
function validEyr(val) {
  const n = Number(val);
  return val.length === 4 && n >= 2020 && n <= 2030;
}

// hgt: height - number followed by cm or in, within allowed range
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseInt

function validHgt(val) {
  if (val.endsWith("cm")) {
    const n = parseInt(val);
    return n >= 150 && n <= 193;
  } else if (val.endsWith("in")) {
    const n = parseInt(val);
    return n >= 59 && n <= 76;
  }
  return false;
}

// hcl: hair color - must be # and followed by exactly 6 hex characters
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test

function validHcl(val) {
  return /^#[0-9a-f]{6}$/.test(val);
}

// ecl: eye color - must be exactly one of these values
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes
function validEcl(val) {
  return ["amb", "blu", "brn", "gry", "grn", "hzl", "oth"].includes(val);
}

// pid: passport ID - must be exactly 9 digits including leading zeros
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
function validPid(val) {
  return /^[0-9]{9}$/.test(val);
}

//-------------------------------------------------------------------------

// we check if all required fields exist AND pass their validation rules
function part2(passports) {
  let validCount = 0;

  for (let i = 0; i < passports.length; i++) {
    // split the passport chunk into individual key:value pairs
    const fields = passports[i].split(/\s+/);

    // build an object to store all the keys and values in this passport
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object
    const passport = {};

    for (let j = 0; j < fields.length; j++) {
      const parts = fields[j].split(":");
      passport[parts[0]] = parts[1];
    }

    // and check if every field exists and passes its validation rule
    if (
      passport.byr && validByr(passport.byr) &&
      passport.iyr && validIyr(passport.iyr) &&
      passport.eyr && validEyr(passport.eyr) &&
      passport.hgt && validHgt(passport.hgt) &&
      passport.hcl && validHcl(passport.hcl) &&
      passport.ecl && validEcl(passport.ecl) &&
      passport.pid && validPid(passport.pid)
    ) {
      validCount++;
    }
  }

  console.log("Part 2 Answer:", validCount);
}

part2(passports);