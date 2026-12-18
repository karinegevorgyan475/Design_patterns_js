var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Cooking = /** @class */ (function () {
    function Cooking() {
    }
    Cooking.prototype.prepare = function () {
        this.boilWater();
        this.addIngredient();
    };
    Cooking.prototype.boilWater = function () {
        console.log("Boiling water");
    };
    return Cooking;
}());
var Tea = /** @class */ (function (_super) {
    __extends(Tea, _super);
    function Tea() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Tea.prototype.addIngredient = function () {
        console.log("Adding tea");
    };
    return Tea;
}(Cooking));
var Coffee = /** @class */ (function (_super) {
    __extends(Coffee, _super);
    function Coffee() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Coffee.prototype.addIngredient = function () {
        console.log("Adding coffee");
    };
    return Coffee;
}(Cooking));
// Example
var tea = new Tea();
tea.prepare();
var coffee = new Coffee();
coffee.prepare();
