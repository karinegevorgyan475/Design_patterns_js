var SimpleCoffee = /** @class */ (function () {
    function SimpleCoffee() {
    }
    SimpleCoffee.prototype.cost = function () {
        return 5;
    };
    return SimpleCoffee;
}());
var MilkDecorator = /** @class */ (function () {
    function MilkDecorator(coffee) {
        this.coffee = coffee;
    }
    MilkDecorator.prototype.cost = function () {
        return this.coffee.cost() + 2;
    };
    return MilkDecorator;
}());
var coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
console.log(coffee.cost());
