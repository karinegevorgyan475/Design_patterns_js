var Dog = /** @class */ (function () {
    function Dog() {
    }
    Dog.prototype.accept = function (visitor) {
        visitor.visitDog(this);
    };
    return Dog;
}());
var Cat = /** @class */ (function () {
    function Cat() {
    }
    Cat.prototype.accept = function (visitor) {
        visitor.visitCat(this);
    };
    return Cat;
}());
var AnimalVisitor = /** @class */ (function () {
    function AnimalVisitor() {
    }
    AnimalVisitor.prototype.visitDog = function (dog) {
        console.log("Visiting Dog");
    };
    AnimalVisitor.prototype.visitCat = function (cat) {
        console.log("Visiting Cat");
    };
    return AnimalVisitor;
}());
// Example
var visitor = new AnimalVisitor();
new Dog().accept(visitor);
new Cat().accept(visitor);
