interface Animal {
    sound(): void;
}

class Dog implements Animal {
    sound(): void {
        console.log("Woof!!!");
    }
}

class Cat implements Animal {
    sound(): void {
        console.log("Meow!!!");
    }
}

class Frog implements Animal {
    sound(): void {
        console.log("Qua - Qua!!!");
    }
}

abstract class AnimalFactory {
    abstract createAnimal(): Animal;
}

class DogFactory extends AnimalFactory {
    createAnimal(): Animal {
        return new Dog();
    }
}

class CatFactory extends AnimalFactory {
    createAnimal(): Animal {
        return new Cat();
    }
}

class FrogFactory extends AnimalFactory {
    createAnimal(): Animal {
        return new Frog();
    }
}

const dogFactory = new DogFactory();
const catFactory = new CatFactory();
const frogFactory = new FrogFactory();

const animal1 = dogFactory.createAnimal();
const animal2 = catFactory.createAnimal();
const animal3 = frogFactory.createAnimal();

animal1.sound();
animal2.sound();
animal3.sound();
