// Question overview : Optimizing price calculation with bulk discount.

// Question : Write a function calculateBulkDiscount that calculates the
// total cost for bulk orders, applying a discount when the quantity exceeds
// a threshold.

// Procedure : Create a function calculateBulkDiscount, that take four parameters,
// namely price, quantity, discountThreshold, discountRate.
// Then check if the quantity exceeds the discount threshold.
// If it does, apply the discount rate to the total price.
// finally, return the total cost after discount if applicable.

const calculateBulkDiscount = (
  price,
  quantity,
  discountThreshold,
  discountRate
) => {
  // Check if the quantity exceeds the discount threshold
  if (quantity > discountThreshold) {
    // Apply the discount rate to the total price
    const discountedPrice = price * (1 - discountRate / 100);
    // Calculate the total cost after discount
    return discountedPrice * quantity;
  } else {
    // No discount applied; calculate the total cost with the original price
    return price * quantity;
  }
};

const result = calculateBulkDiscount(5, 15, 10, 10);
const output = calculateBulkDiscount(10, 7, 5, 20);

console.log(result);
console.log(output);
