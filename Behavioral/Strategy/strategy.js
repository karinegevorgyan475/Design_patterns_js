var CashPayment = /** @class */ (function () {
    function CashPayment() {
    }
    CashPayment.prototype.pay = function () {
        console.log("Paid with cash");
    };
    return CashPayment;
}());
var CardPayment = /** @class */ (function () {
    function CardPayment() {
    }
    CardPayment.prototype.pay = function () {
        console.log("Paid with card");
    };
    return CardPayment;
}());
var Shop = /** @class */ (function () {
    function Shop(payment) {
        this.payment = payment;
    }
    Shop.prototype.checkout = function () {
        this.payment.pay();
    };
    return Shop;
}());
// Example
var shop = new Shop(new CardPayment());
shop.checkout();
