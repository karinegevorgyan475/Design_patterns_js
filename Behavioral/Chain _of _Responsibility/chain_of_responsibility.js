var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Handler = /** @class */ (function () {
    function Handler() {
        this.next = null;
    }
    Handler.prototype.setNext = function (handler) {
        this.next = handler;
    };
    Handler.prototype.handle = function (request) {
        if (this.next) {
            this.next.handle(request);
        }
    };
    return Handler;
}());
var EmailHandler = /** @class */ (function (_super) {
    __extends(EmailHandler, _super);
    function EmailHandler() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    EmailHandler.prototype.handle = function (request) {
        if (request === "email") {
            console.log("Email handled");
        }
        else {
            _super.prototype.handle.call(this, request);
        }
    };
    return EmailHandler;
}(Handler));
var SMSHandler = /** @class */ (function (_super) {
    __extends(SMSHandler, _super);
    function SMSHandler() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SMSHandler.prototype.handle = function (request) {
        if (request === "sms") {
            console.log("SMS handled");
        }
        else {
            _super.prototype.handle.call(this, request);
        }
    };
    return SMSHandler;
}(Handler));
// Example
var email = new EmailHandler();
var sms = new SMSHandler();
email.setNext(sms);
email.handle("sms");
