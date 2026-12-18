var NumberExpression = /** @class */ (function () {
    function NumberExpression(value) {
        this.value = value;
    }
    NumberExpression.prototype.interpret = function () {
        return this.value;
    };
    return NumberExpression;
}());
var AddExpression = /** @class */ (function () {
    function AddExpression(a, b) {
        this.a = a;
        this.b = b;
    }
    AddExpression.prototype.interpret = function () {
        return this.a.interpret() + this.b.interpret();
    };
    return AddExpression;
}());
// Example
var result = new AddExpression(new NumberExpression(5), new NumberExpression(3));
console.log(result.interpret()); // 8
