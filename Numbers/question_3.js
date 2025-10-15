// Question overview : Working with large numbers : Formatting and Display.

// Question : Write a function formatLargeNumber, that converts a large
// number into a user-friendly/readable format(e.g. 1.5K, 3.5M)?

// Procedure : Create a function named formatLargeNumber, take a number
// as a parameter and it should be large, then convert it to million, or thousands
// by dividing it with million and thousands respectively and return the
// formatting string with suffix K for thousands and M for millions, also
// use .toFixed() method to return upto 1 decimal place.

// Solution :

// const formatLargeNumber = (num) => {
//   // convert to millions(M) and format to one decimal place using .toFixed()
//   if (num >= 1000000) {
//     return (num / 1000000).toFixed(1) + "M";
//   } else if (num >= 1000) {
//     // convert to thousands and format to one decimal place using .toFixed()
//     return (num / 1000).toFixed(1) + "K";
//   } else {
//     return num.toString();
//   }
// };

// const result = formatLargeNumber(1500000);
// const output = formatLargeNumber(4500);
// const res = formatLargeNumber(700);

// console.log(result);
// console.log(output);
// console.log(res);

// ---------------------------------------------------

// Question overview : Working with large numbers : Formatting and Display.

// Question : Write a function formatLargeNumber, that converts a large
// number into a user-friendly/readable format(e.g. 1.5K, 3.5M)?

// Procedure : Create a function formatLargeNumber, take a large number as a
// parameter, then check if the number is in millions or thousands by using
// conditional statements, then divide the number with millions or thousands,
// then return the formatted string with suffix "K" for thousands and "M"
// for millions, also use .toFixed() method to return upto 1 decimal place.

function formatLargeNumber(number) {
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + "M";
  } else if (number >= 1000) {
    return (number / 1000).toFixed(1) + "K";
  } else {
    return number.toString();
  }
}

const result = formatLargeNumber(2500000);
const output = formatLargeNumber(9700);
const res = formatLargeNumber(520);

console.log(result);
console.log(output);
console.log(res);

// -----------------------------------------------
