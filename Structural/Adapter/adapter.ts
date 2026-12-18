interface Animal {
    speak(): void;
}

class Dog {
    makeSound(): void {
        console.log("Woof!");
    }
}

class DogAdapter implements Animal {
    constructor(private dog: Dog) {}

    speak(): void {
        this.dog.makeSound();
    }
}

const dog = new Dog();
const adapter = new DogAdapter(dog);

adapter.speak();