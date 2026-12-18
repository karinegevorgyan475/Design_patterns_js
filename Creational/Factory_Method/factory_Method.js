var Dog = /** @class */ (function () {
    function Dog() {
    }
    Dog.prototype.sound = function () {
        console.log("Woof!!!");
    };
    return Dog;
}());
var Cat = /** @class */ (function () {
    function Cat() {
    }
    Cat.prototype.sound = function () {
        console.log("Meow!!!");
    };
    return Cat;
}());
var Frog = /** @class */ (function () {
    function Frog() {
    }
    Frog.prototype.sound = function () {
        console.log("Qua - Qua!!!");
    };
    return Frog;
}());
var AnimalFactory = /** @class */ (function () {
    function AnimalFactory() {
    }
    AnimalFactory.createAnimal = function (type) {
        if (type === "dog") {
            return new Dog();
        }
        else if (type === "cat") {
            return new Cat();
        }
        else if (type === "frog") {
            return new Frog();
        }
        throw new Error("No such type of animal.");
    };
    return AnimalFactory;
}());
var animal1 = AnimalFactory.createAnimal("dog");
var animal2 = AnimalFactory.createAnimal("cat");
var animal3 = AnimalFactory.createAnimal("frog");
animal1.sound();
animal2.sound();
animal3.sound();
