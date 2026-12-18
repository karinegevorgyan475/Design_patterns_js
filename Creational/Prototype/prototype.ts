class Person {
    constructor(public name:string,public age:number,public phone_number:number){};

    clone ():Person{
        return  new Person(this.name,this.age,this.phone_number);
        }

    showInfo():void{
        console.log(`The name is ${this.name} ,the age is ${this.age}, the course is ${this.phone_number}:`);
    }
}

const person1 = new Person("Aram",34,4444);
const person2 = person1.clone();
person1.showInfo();
person2.name = "Arman";
person2.showInfo();
console.log(person1===person2); //false