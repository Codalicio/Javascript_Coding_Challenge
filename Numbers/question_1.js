// Question overview : Convert a string to a valid number?

// Question 1 : Write a function to convert a string containing a number
// (e.g. "123") into an actual number. If it is not a valid number, return NaN.

// Procedure : Create a function, take a string as an input, then convert it into a number and
//  if the string is not a valid number then return NaN.

// Solution :

// const convertStringToNumber = (str) => {
//   const num = +str;
//   return isNaN(num) ? NaN : num;
// };

// const result = convertStringToNumber("123");
// const output = convertStringToNumber("12abc");

// console.log(result, typeof result);
// console.log(output, typeof output);

// -------------------------------------------------------------

// Question overview : Convert a string to a valid number?

// Question 1 : Write a function to convert a string containing a number
// (e.g. "123") into an actual number. If it is not a valid number, return NaN.

// Procedure : Create a function, take parameter as a string, then convert it into a number
// through type-conversion, and if the string does not return a valid number, then return NaN.

// Solution :

function convertStringToNumber(str) {
  const num = Number(str);
  return isNaN(num) ? NaN : num;
}

const result = convertStringToNumber("13579");
const output = convertStringToNumber("a1v2c3");

console.log(result, typeof result);
console.log(output, typeof output);

// ---------------------------------------------------------
