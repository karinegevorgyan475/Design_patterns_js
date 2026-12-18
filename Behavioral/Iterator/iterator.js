var NumberIterator = /** @class */ (function () {
    function NumberIterator(numbers) {
        this.numbers = numbers;
        this.index = 0;
    }
    NumberIterator.prototype.next = function () {
        if (this.index < this.numbers.length) {
            return this.numbers[this.index++];
        }
        return null;
    };
    return NumberIterator;
}());
// Example
var iterator = new NumberIterator([1, 2, 3]);
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
