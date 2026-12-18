var Person = /** @class */ (function () {
    function Person(name, age, phone_number) {
        this.name = name;
        this.age = age;
        this.phone_number = phone_number;
    }
    ;
    Person.prototype.clone = function () {
        return new Person(this.name, this.age, this.phone_number);
    };
    Person.prototype.showInfo = function () {
        console.log("The name is ".concat(this.name, " ,the age is ").concat(this.age, ", the course is ").concat(this.phone_number, ":"));
    };
    return Person;
}());
var person1 = new Person("Aram", 34, 4444);
var person2 = person1.clone();
person1.showInfo();
person2.name = "Arman";
person2.showInfo();
console.log(person1 === person2); //false
