abstract class Handler {
    next: Handler | null = null;

    setNext(handler: Handler): Handler {
        this.next = handler;
        return handler;
    }

    handle(request: string): void {
        if (this.next) {
            this.next.handle(request);
        } else {
            console.log("Request could not be handled");
        }
    }
}

class EmailHandler extends Handler {
    handle(request: string): void {
        if (request === "email") {
            console.log("Email handled");
        } else {
            super.handle(request);
        }
    }
}

class SMSHandler extends Handler {
    handle(request: string): void {
        if (request === "sms") {
            console.log("SMS handled");
        } else {
            super.handle(request);
        }
    }
}


const email = new EmailHandler();
const sms = new SMSHandler();

email.setNext(sms);


email.handle("email");
email.handle("sms");
email.handle("phone");
