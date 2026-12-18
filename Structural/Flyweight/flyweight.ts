class Color {
    constructor(public name: string) {}
}

class ColorFactory {
    private static colors: { [key: string]: Color } = {};

    static getColor(name: string): Color {
        if (!this.colors[name]) {
            this.colors[name] = new Color(name);
        }

        return this.colors[name];
    }
}

// Example
const color1 = ColorFactory.getColor("Red");
const color2 = ColorFactory.getColor("Red");

console.log(color1 === color2); // true