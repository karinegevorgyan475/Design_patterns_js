interface Payment {
    pay(): void;
}

class CashPayment implements Payment {
    pay(): void {
        console.log("Paid with cash");
    }
}

class CardPayment implements Payment {
    pay(): void {
        console.log("Paid with card");
    }
}

class Shop {
    constructor(private payment: Payment) {}

    checkout(): void {
        this.payment.pay();
    }
}

const shop = new Shop(new CardPayment());
shop.checkout();