var Light = /** @class */ (function () {
    function Light() {
    }
    Light.prototype.turnOn = function () {
        console.log("Light is ON");
    };
    return Light;
}());
var TurnOnCommand = /** @class */ (function () {
    function TurnOnCommand(light) {
        this.light = light;
    }
    TurnOnCommand.prototype.execute = function () {
        this.light.turnOn();
    };
    return TurnOnCommand;
}());
var Button = /** @class */ (function () {
    function Button(command) {
        this.command = command;
    }
    Button.prototype.press = function () {
        this.command.execute();
    };
    return Button;
}());
// Example
var light = new Light();
var command = new TurnOnCommand(light);
var button = new Button(command);
button.press();
