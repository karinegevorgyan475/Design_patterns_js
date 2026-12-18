var Mediator = /** @class */ (function () {
    function Mediator() {
    }
    Mediator.prototype.send = function (message) {
        console.log(message);
    };
    return Mediator;
}());
var User = /** @class */ (function () {
    function User(mediator) {
        this.mediator = mediator;
    }
    User.prototype.sendMessage = function (message) {
        this.mediator.send(message);
    };
    return User;
}());
// Example
var mediator = new Mediator();
var user = new User(mediator);
user.sendMessage("Hello!");
