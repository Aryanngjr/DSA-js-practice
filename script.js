class MyArr {
  constructor() {
    this.length = 0;
    this.data = {};
  }

  push(item) {
    this.data[this.length] = item;
    this.length++;
  }
  get(num) {
    return this.data[num];
  }

  // Delete by index
  deleteByIndex(index) {
    for (let i = index; i < this.length; i++) {
      this.data[i] = this.data[i + 1];
    }

    delete this.data[this.length - 1];
    this.length--;
  }
  pop() {
    delete this.data[this.length - 1];
    this.length--;
  }
}

const newarr = new MyArr();
newarr.push(1);
newarr.push(2);
newarr.push(3);
newarr.push(4);
newarr.push(5);
newarr.push(6);
newarr.push(7);
newarr.push(8);
// let get = newarr.get(0);
let pop = newarr.pop();

console.log(newarr);
