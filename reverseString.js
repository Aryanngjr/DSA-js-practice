// Reverse String ----------
// My solution

export default function reverseString(string) {
  let reversed = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reversed += string[i];
  }
  return reversed;
}

// Challenged methord by the instructor ------- My solution
// String -> Array -> Reverse the array -> Array -> String

// let str = "Aryan";

// let arr = [...str];
// let rev = new Array();
// let count = 0;

// for (let i = arr.length - 1; i >= 0; i--) {
//   rev[count] = arr[i];
//   count++;
// }
// let newstr = rev.join("");
// console.log(newstr);

// Instructor's solution -------

// let str = "hello";
// let result = str.split('').reverse().join('');

// console.log(result);
