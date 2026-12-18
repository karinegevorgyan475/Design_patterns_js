var Dog = /** @class */ (function () {
    function Dog() {
    }
    Dog.prototype.makeSound = function () {
        console.log("Woof!");
    };
    return Dog;
}());
var DogAdapter = /** @class */ (function () {
    function DogAdapter(dog) {
        this.dog = dog;
    }
    DogAdapter.prototype.speak = function () {
        this.dog.makeSound();
    };
    return DogAdapter;
}());
var dog = new Dog();
var adapter = new DogAdapter(dog);
adapter.speak();
