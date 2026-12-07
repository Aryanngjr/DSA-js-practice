class MyArr {
  constructor(){
    this.length = 0; 
    this.data = {} 
  }

push(item) {
  this.data[this.length] = item;
  this.length++;
 }
};

const newarr = new MyArr();
newarr.push(34);
newarr.push("Aryan");
console.log(newarr);

let arr = [1,2,3,4,5];

console.log(typeof arr)