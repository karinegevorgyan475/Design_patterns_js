interface Command {
    execute(): void;
}

class Light {
    turnOn(): void {
        console.log("Light is ON");
    }
}

class TurnOnCommand implements Command {
    constructor(private light: Light) {}

    execute(): void {
        this.light.turnOn();
    }
}

class Button {
    constructor(private command: Command) {}

    press(): void {
        this.command.execute();
    }
}

// Example
const light = new Light();
const command = new TurnOnCommand(light);
const button = new Button(command);

button.press();