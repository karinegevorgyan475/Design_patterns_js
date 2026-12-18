interface State {
    handle(): void;
}

class OnState implements State {
    handle(): void {
        console.log("Device is ON");
    }
}

class OffState implements State {
    handle(): void {
        console.log("Device is OFF");
    }
}

class Device {
    constructor(private state: State) {}

    setState(state: State): void {
        this.state = state;
    }

    press(): void {
        this.state.handle();
    }
}

// Example
const device = new Device(new OffState());

device.press();

device.setState(new OnState());
device.press();