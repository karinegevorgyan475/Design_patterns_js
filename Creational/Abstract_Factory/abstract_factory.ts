//We have two different timelines in a game. First is ancient times when soldiers went to war by horses and attacked with swords.
//Second is modern times where soldiers are going to war by military cars and attack with weapons.

interface Weapon{
    attack():void;
};

interface Vehicle {
    move() : void;
};

class Sword implements Weapon{
    attack(): void {
        console.log("Attack with sword!!!");
    }
};

class Horse implements Vehicle {
    move():void{
        console.log("Soldiers went to war by horses.");
    }
};

class  Heavy_Artillery implements Weapon{
    attack() : void{
        console.log("Soldiers attack with heavy Artilleries.");
    }
};

class militaryCar implements Vehicle{
    move():void{
        console.log("Soldiers go to war by military car.");
    }
};

interface WorldFactory{
    createWeapon():Weapon;
    createVehicle():Vehicle;
}

class ModernWorld implements WorldFactory{
   createVehicle(): Vehicle {
         return new militaryCar();
   }

   createWeapon(): Weapon {
     return new Heavy_Artillery();
   }
};

class AncientWorld implements WorldFactory{
   createVehicle(): Vehicle {
         return new Horse();
   }

   createWeapon(): Weapon {
     return new Sword();
   }
};

function startGame(factory: WorldFactory){
    const weapon = factory.createWeapon();
    const Vehicle = factory.createVehicle();

    weapon.attack();
    Vehicle.move();
};

const modern_world = new ModernWorld();
startGame(modern_world) ;
const ancient_world = new AncientWorld();
startGame(ancient_world);
//i have one interface for each item - weapon\vehicle: 
// military car/ horse -  implements vehicle:
//i have world factory interface -modern/ancient which is class to make words:
//I create seperately modern word and seperately ancient world:


