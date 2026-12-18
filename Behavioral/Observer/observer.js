var Subscriber = /** @class */ (function () {
    function Subscriber(name) {
        this.name = name;
    }
    Subscriber.prototype.update = function (message) {
        console.log("".concat(this.name, ": ").concat(message));
    };
    return Subscriber;
}());
var Channel = /** @class */ (function () {
    function Channel() {
        this.subscribers = [];
    }
    Channel.prototype.subscribe = function (subscriber) {
        this.subscribers.push(subscriber);
    };
    Channel.prototype.notify = function (message) {
        this.subscribers.forEach(function (sub) { return sub.update(message); });
    };
    return Channel;
}());
// Example
var channel = new Channel();
channel.subscribe(new Subscriber("Anna"));
channel.subscribe(new Subscriber("David"));
channel.notify("New video uploaded!");
