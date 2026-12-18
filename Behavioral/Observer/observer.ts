interface Observer {
    update(message: string): void;
}

class Subscriber implements Observer {
    constructor(private name: string) {}

    update(message: string): void {
        console.log(`${this.name}: ${message}`);
    }
}

class Channel {
    private subscribers: Observer[] = [];

    subscribe(subscriber: Observer): void {
        this.subscribers.push(subscriber);
    }

    notify(message: string): void {
        this.subscribers.forEach(sub => sub.update(message));
    }
}

const channel = new Channel();

channel.subscribe(new Subscriber("Anna"));
channel.subscribe(new Subscriber("David"));

channel.notify("New video uploaded!");