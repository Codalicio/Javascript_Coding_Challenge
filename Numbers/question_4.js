// Question overview : Optimizing price calculation with bulk discount.

// Question : Write a function calculateBulkDiscount that calculates the
// total cost for bulk orders, applying a discount when the quantity exceeds
// a threshold.

// Procedure : Create a function calculateBulkDiscount, that take four parameters,
// namely price, quantity, discountThreshold, discountRate.
// Then check if the quantity exceeds the discount threshold.
// If it does, apply the discount rate to the price, to find the discounted price.
// finally, return the total cost after discount if applicable.

// const calculateBulkDiscount = (
//   price,
//   quantity,
//   discountThreshold,
//   discountRate
// ) => {
//   // Check if the quantity exceeds the discount threshold
//   if (quantity > discountThreshold) {
//     // Apply the discount rate to the total price
//     const discountedPrice = price * (1 - discountRate / 100);
//     // Calculate the total cost after discount
//     return discountedPrice * quantity;
//   } else {
//     // No discount applied; calculate the total cost with the original price
//     return price * quantity;
//   }
// };

// const result = calculateBulkDiscount(5, 15, 10, 10);
// const output = calculateBulkDiscount(10, 7, 5, 20);

// console.log(result);
// console.log(output);

// -------------------------------------------------------

// Question overview : Optimizing price calculation with bulk discount.

// Question : Write a function calculateBulkDiscount that calculates the
// total cost for bulk orders, applying a discount when the quantity exceeds
// a threshold.

// Procedure : Create a function calculateBulkDiscount,
// that takes four parameters, namely price, quantity,
// discountThreshold, discountRate. Then find the discountedPrice
// by multiplying price to the price after discount to a single quantity.
// finally, if quantity is greater than the discountThreshold, then return the
// total cost after discount if applicable, else return the total cost.

function calculateBulDiscount(
  price,
  quantity,
  discountThreshold,
  discountRate
) {
  if (quantity >= discountThreshold) {
    const discountedPrice = price * (1 - discountRate / 100);
    return discountedPrice * quantity;
  } else {
    return price * quantity;
  }
}

const result = calculateBulDiscount(10, 15, 5, 10);
const output = calculateBulDiscount(100, 10, 5, 20);
const res = calculateBulDiscount(50, 10, 10, 25);

console.log(result);
console.log(output);
console.log(res);

// ----------------------------------------------------
