interface Coffee {
    cost(): number;
}

class SimpleCoffee implements Coffee {
    cost(): number {
        return 5;
    }
}

class MilkDecorator implements Coffee {
    constructor(private coffee: Coffee) {}

    cost(): number {
        return this.coffee.cost() + 2;
    }
}

let coffee: Coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);

console.log(coffee.cost()); 