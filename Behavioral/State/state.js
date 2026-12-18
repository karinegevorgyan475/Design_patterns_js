var OnState = /** @class */ (function () {
    function OnState() {
    }
    OnState.prototype.handle = function () {
        console.log("Device is ON");
    };
    return OnState;
}());
var OffState = /** @class */ (function () {
    function OffState() {
    }
    OffState.prototype.handle = function () {
        console.log("Device is OFF");
    };
    return OffState;
}());
var Device = /** @class */ (function () {
    function Device(state) {
        this.state = state;
    }
    Device.prototype.setState = function (state) {
        this.state = state;
    };
    Device.prototype.press = function () {
        this.state.handle();
    };
    return Device;
}());
// Example
var device = new Device(new OffState());
device.press();
device.setState(new OnState());
device.press();
