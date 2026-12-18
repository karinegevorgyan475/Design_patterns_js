interface Component {
    show(): void;
}

class DocumentItem implements Component {
    constructor(private name: string) {}

    show(): void {
        console.log(`Document: ${this.name}`);
    }
}

class Collection implements Component {
    private items: Component[] = [];

    constructor(private name: string) {}

    add(item: Component): void {
        this.items.push(item);
    }

    show(): void {
        console.log(`Collection: ${this.name}`);

        for (const item of this.items) {
            item.show();
        }
    }
}

const document1 = new DocumentItem("Math");
const document2 = new DocumentItem("English");

const collection = new Collection("My Subjects");

collection.add(document1);
collection.add(document2);

const subCollection = new Collection("Programming");
subCollection.add(new DocumentItem("TypeScript"));

collection.add(subCollection);

collection.show();