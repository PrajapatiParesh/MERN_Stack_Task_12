let principalAmount = 50000;
let rateOfInterest = 10;
let numTimesConpounedPerYear = 2;
let timeInYear = 5;

// A = P (1 + r/n) ^ nt
const resultAmount = Math.round(principalAmount*((1+((rateOfInterest/100)/numTimesConpounedPerYear))**(numTimesConpounedPerYear*timeInYear)));

console.log("The compound interest after", timeInYear, "years is: ",resultAmount);
