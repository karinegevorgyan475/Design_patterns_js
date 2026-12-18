var Person = /** @class */ (function () {
    function Person(name, age, profession, phone_number) {
        this.name = name;
        this.age = age;
        this.profession = profession;
        this.phone_number = phone_number;
        console.log("The original object is created!!!");
    }
    Person.prototype.clone = function () {
        return new Person(this.name, this.age, this.profession, this.phone_number);
    };
    Person.prototype.showInfo = function () {
        console.log("The name is ".concat(this.name, " ,the age is ").concat(this.age, "\n            the profession is ").concat(this.profession, ", the phone number is ").concat(this.phone_number));
    };
    return Person;
}());
var student1 = new Person("Aram", 34, "Dentist", 4444444);
var student2 = student1.clone();
student1.showInfo();
student2.name = "Arman";
student2.showInfo();
console.log(student1 === student2); //false
