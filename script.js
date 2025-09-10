// 1. [mangoe, orange, apple] add the word S to end of each string.
// 2. [10,11,12,89,35,156,199,25,32,87] Find the numbers which are greater than 80 from given array.
// 3. [10,12,15,16,8,11] Find the largest/ greates number in an array.

// 1.

//map using anonymous function

let fruits = ["mangoe", "orange", "apple"];
let modifiedFruits = fruits.map(function (item) {
  return item + "s";
});
console.log(modifiedFruits);

//map using normal function
function addS(item) {
  return item + "s";
}   
let newFruits = fruits.map(addS);
console.log(newFruits);

//map using arrow function
let arr = ["mangoe", "orange", "apple"];
let result = arr.map((item) => item + "s");
console.log(result);

//map using arrow function with block body
let array = ["mangoe", "orange", "apple"];
let res = array.map((item) => {
  return item + "s";
});
console.log(res);

// 2.

//filter using anonymous function
let numsArray = [10, 11, 12, 89, 35, 156, 199, 25, 32, 87];
let resultArray = numsArray.filter(function (num) {
  return num > 80;
});
console.log(resultArray);

//filter using normal function
function greaterThan80(num) {
  return num > 80;
}
let filteredArray = numsArray.filter(greaterThan80);
console.log(filteredArray);

//filter using arrow function
let numbers = [10, 11, 12, 89, 35, 156, 199, 25, 32, 87];
let filtered = numbers.filter((num) => num > 80);
console.log(filtered);

//filter using arrow function with block body
let numberList = [10, 11, 12, 89, 35, 156, 199, 25, 32, 87];
let filteredList = numberList.filter((num) => {
  return num > 80;
});
console.log(filteredList);

// 3. using reduce

let nums = [10, 12, 15, 16, 8, 11];
let largest = nums.reduce((max, num) => (num > max ? num : max), nums[0]);
console.log(largest);