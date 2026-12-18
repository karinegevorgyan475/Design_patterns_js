class Mediator {
    send(message: string): void {
        console.log(message);
    }
}

class User {
    constructor(private mediator: Mediator) {}

    sendMessage(message: string): void {
        this.mediator.send(message);
    }
}

const mediator = new Mediator();
const user = new User(mediator);

user.sendMessage("Hello!");