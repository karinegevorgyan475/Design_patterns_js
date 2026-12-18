interface Iterator<T> {
    next(): T | null;
    hasNext(): boolean;
}

interface Aggregate<T> {
    createIterator(): Iterator<T>;
}

class NumberIterator implements Iterator<number> {
    private index = 0;

    constructor(private numbers: number[]) {}

    hasNext(): boolean {
        return this.index < this.numbers.length;
    }

    next(): number | null {
        if (this.hasNext()) {
            return this.numbers[this.index++];
        }

        return null;
    }
}

class NumberCollection implements Aggregate<number> {
    constructor(private numbers: number[]) {}

    createIterator(): Iterator<number> {
        return new NumberIterator(this.numbers);
    }
}


const collection = new NumberCollection([1, 2, 3]);
const iterator = collection.createIterator();

while (iterator.hasNext()) {
    console.log(iterator.next());
}