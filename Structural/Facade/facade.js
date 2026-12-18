var TV = /** @class */ (function () {
    function TV() {
    }
    TV.prototype.turnOn = function () {
        console.log("TV is ON");
    };
    return TV;
}());
var SoundSystem = /** @class */ (function () {
    function SoundSystem() {
    }
    SoundSystem.prototype.turnOn = function () {
        console.log("Sound is ON");
    };
    return SoundSystem;
}());
var HomeFacade = /** @class */ (function () {
    function HomeFacade() {
        this.tv = new TV();
        this.sound = new SoundSystem();
    }
    HomeFacade.prototype.startMovie = function () {
        this.tv.turnOn();
        this.sound.turnOn();
    };
    return HomeFacade;
}());
var home = new HomeFacade();
home.startMovie();
