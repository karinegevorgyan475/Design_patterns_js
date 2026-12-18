class Student {
    constructor(public name:string,public age:number,public course:string){};

    clone ():Student {
        return  new Student(this.name,this.age,this.course);
        }

    showInfo():void{
        console.log(`The name is ${this.name} ,the age is ${this.age}, the course is ${this.course}:`);
    }
}

const student1 = new Student("Aram",34,"IMA");
const student2 = student1.clone();
student1.showInfo();
student2.name = "Arman";
student2.showInfo();
console.log(student1===student2); //false