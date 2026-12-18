interface Expression {
    interpret(): number;
}

class NumberExpression implements Expression {
    constructor(private value: number) {}

    interpret(): number {
        return this.value;
    }
}

class AddExpression implements Expression {
    constructor(
        private a: Expression,
        private b: Expression
    ) {}

    interpret(): number {
        return this.a.interpret() + this.b.interpret();
    }
}


const result = new AddExpression(
    new NumberExpression(5),
    new NumberExpression(3)
);

console.log(result.interpret()); // 8