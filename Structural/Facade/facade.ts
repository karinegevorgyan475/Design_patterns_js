class TV {
    turnOn(): void {
        console.log("TV is ON");
    }
}

class SoundSystem {
    turnOn(): void {
        console.log("Sound is ON");
    }
}

class HomeFacade {
    private tv = new TV();
    private sound = new SoundSystem();

    startMovie(): void {
        this.tv.turnOn();
        this.sound.turnOn();
    }
}


const home = new HomeFacade();
home.startMovie();