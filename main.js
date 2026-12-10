// import MyArr from "./customArray.mjs";
// import reverseString from "./reverseString.js";

// 1. Custome Arrays --------

// let newarr = new MyArr();
// newarr.push(24);
// newarr.push(21);
// newarr.push(23);

// console.log(newarr);

// 2. Reverse String -------------

// let str = "leo";
// let result = reverseString(str);
// console.log(result);

// 3. Pallindromes -------------
// function isPallindrome(elem){
//   let rev = "";
//   for(let i=elem.length-1; i>=0; i--){
//     rev += elem[i];
//   }

//   return rev === elem ? true : false;
// }

// let str  = "aryra";
// let result = isPallindrome(str);
// console.log(result);

// 4. Integer reversal ------------

// let num = 1234;
// let revnum = parseInt(num.toString().split("").reverse().join("")) * Math.sign(num);

// console.log(revnum);

//  5. Sentence capitalization ------------- my solution
// let capitalize = (str) => {
//   let capitalize = str
//     .toLowerCase()
//     .split(" ")
//     .map((word) => word[0].toUpperCase() + word.slice(1));
//   return capitalize;
// };

// for(let i=0; i<wordsArr.length; i++){
//   let tempWord = wordsArr[i];
//   charsArr = tempWord.split("");
//   charsArr[0] = charsArr[0].toUpperCase();
//   tempWord = charsArr.join("");

//   wordsArr[i] = tempWord;
// }

// capitalized = wordsArr.join(" ");

// return capitalized;

// let sen = "hey you";
// let capitalizeSen = capitalize(sen);
// console.log(capitalizeSen);

// 6. Fizz Buzz ---------------

// function printFizzBuzz(n) {
//   for (let i = 1; i <= n; i++) {
//     let checker =
//       i % 3 === 0 && i % 5 === 0 ? "FizzBuzz"
//       : i % 3 === 0 ? "Fizz"
//       : i % 5 === 0 ? "Buzz" : i;

//     console.log(checker);
//   }
// }
// printFizzBuzz(100);

// 7. Max Profit ----------------
// This function let's you calculate the highest profit possibilities if bought on the lowest price ever recorded and sell on further highest price ever recorded and compare the difference between them and returns the highest profit possible.

// function calcMaxProfit(arr) {
//   let highestNumsIndex;
//   let minimunNumsIndex;
//   let max = 0;
//   let min = arr[0];
//   let profit = 0;

//   arr.forEach((val, idx) => {
//     if (val > max) {
//       max = val;
//       highestNumsIndex = idx;
//     }
//   });

//   if (arr[highestNumsIndex - 1] != undefined) {
//     for (let i = highestNumsIndex - 1; i >= 0; i--) {
//       let calc;
//       if (max > arr[i]) {
//         calc = max - arr[i];
//       }
//       if (calc >= profit) profit = calc;
//       if (min >= arr[i]) {
//         min = arr[i];
//         minimunNumsIndex = i;
//       }
//     }
//   }

//   return `Highest stock price: ${max}, On day ${highestNumsIndex + 1}\nLowest price: ${min}, On day ${minimunNumsIndex+1}\nHighest profit could be: ${profit}`;
// }

// let stockPrice = [4, 20, 7, 52, 2, 6, 5, 90, 4];
// let result = calcMaxProfit(stockPrice);
// console.log(result);

// 8. two sum -----------

function findTwoSum(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return i + " " + j;
      }
    }
  }
}
let nums = [2, 5, 6, 7, 4];
let targetNum = 9;

console.log(findTwoSum(nums, targetNum));
