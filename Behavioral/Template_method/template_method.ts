abstract class Cooking {
    prepare(): void {
        this.boilWater();
        this.addIngredient();
    }

    boilWater(): void {
        console.log("Boiling water");
    }

    abstract addIngredient(): void;
}

class Tea extends Cooking {
    addIngredient(): void {
        console.log("Adding tea");
    }
}

class Coffee extends Cooking {
    addIngredient(): void {
        console.log("Adding coffee");
    }
}

const tea = new Tea();
tea.prepare();

const coffee = new Coffee();
coffee.prepare();