// Custom Arrays -----------

export default class MyArr {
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
