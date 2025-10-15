// Question overview : Calculate the time remaining for a sale.

// Question : Write a function calculateTimeRemaining that calculates
// the remaining time between two timestamps in hours, minutes and
// seconds.

// Procedure :

const calculateRemainingTime = (startTimestamp, endTimestamp) => {
  // Convert the input timestamps to Date objects
  const startTimeStampObj = new Date(startTimestamp);
  const endTimeStampObj = new Date(endTimestamp);

  // Calculate the difference in milliseconds
  const timeDifference = endTimeStampObj - startTimeStampObj;

  // Calculate the difference into hours, minutes and seconds
  const totalSeconds = Math.floor(timeDifference / 1000); // Total seconds
  const hours = Math.floor(totalSeconds / 3600); // Hours
  const minutes = Math.floor((totalSeconds % 3600) / 60); // Minutes
  const seconds = totalSeconds % 60; // Seconds

  // Return the result as an object
  return {
    hours: hours,
    minutes: minutes,
    seconds: seconds,
  };
};

const result = calculateRemainingTime(
  "2023-10-01T12:00:00Z",
  "2023-10-01T15:30:45Z"
);
console.log(result);

// ---------------------------------------------------
