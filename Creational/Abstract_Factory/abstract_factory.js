//We have two different timelines in a game. First is ancient times when soldiers went to war by horses and attacked with swords.
//Second is modern times where soldiers are going to war by military cars and attack with weapons.
;
;
var Sword = /** @class */ (function () {
    function Sword() {
    }
    Sword.prototype.attack = function () {
        console.log("Attack with sword!!!");
    };
    return Sword;
}());
;
var Horse = /** @class */ (function () {
    function Horse() {
    }
    Horse.prototype.move = function () {
        console.log("Soldiers went to war by horses");
    };
    return Horse;
}());
;
var Heavy_Artillery = /** @class */ (function () {
    function Heavy_Artillery() {
    }
    Heavy_Artillery.prototype.attack = function () {
        console.log("Soldiers attack with heavy Artilleries.");
    };
    return Heavy_Artillery;
}());
;
var militaryCar = /** @class */ (function () {
    function militaryCar() {
    }
    militaryCar.prototype.move = function () {
        console.log("Soldiers go to war by military car.");
    };
    return militaryCar;
}());
;
var ModernWorld = /** @class */ (function () {
    function ModernWorld() {
    }
    ModernWorld.prototype.createVehicle = function () {
        return new militaryCar();
    };
    ModernWorld.prototype.createWeapon = function () {
        return new Heavy_Artillery();
    };
    return ModernWorld;
}());
;
var AncientWorld = /** @class */ (function () {
    function AncientWorld() {
    }
    AncientWorld.prototype.createVehicle = function () {
        return new Horse();
    };
    AncientWorld.prototype.createWeapon = function () {
        return new Sword();
    };
    return AncientWorld;
}());
;
function startGame(factory) {
    var weapon = factory.createWeapon();
    var Vehicle = factory.createVehicle();
    weapon.attack();
    Vehicle.move();
}
;
var modern_world = new ModernWorld();
startGame(modern_world);
var ancient_world = new AncientWorld();
startGame(ancient_world);
//i have one interface for each item - weapon\vehicle: 
// military car/ horse -  implements vehicle:
//i have world factory interface -modern/ancient which is class to make words:
//I create seperately modern word and seperately ancient world:
