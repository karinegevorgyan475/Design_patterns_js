interface Visitor {
    visitDog(dog: Dog): void;
    visitCat(cat: Cat): void;
}

class Dog {
    accept(visitor: Visitor): void {
        visitor.visitDog(this);
    }
}

class Cat {
    accept(visitor: Visitor): void {
        visitor.visitCat(this);
    }
}

class AnimalVisitor implements Visitor {
    visitDog(dog: Dog): void {
        console.log("Visiting Dog");
    }

    visitCat(cat: Cat): void {
        console.log("Visiting Cat");
    }
}

// Example
const visitor = new AnimalVisitor();

new Dog().accept(visitor);
new Cat().accept(visitor);