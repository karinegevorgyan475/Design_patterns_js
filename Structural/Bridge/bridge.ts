interface Color {
    applyColor(): void;
}

class Red implements Color {
    applyColor(): void {
        console.log("Red color");
    }
}

class Blue implements Color {
    applyColor(): void {
        console.log("Blue color");
    }
}

abstract class Shape {
    constructor(protected color: Color) {}

    abstract draw(): void;
}

class Circle extends Shape {
    draw(): void {
        console.log("Circle with:");
        this.color.applyColor();
    }
}

class Square extends Shape {
    draw(): void {
        console.log("Square with:");
        this.color.applyColor();
    }
}


const red = new Red();
const blue = new Blue();

const redCircle = new Circle(red);
const blueSquare = new Square(blue);

redCircle.draw();
blueSquare.draw();