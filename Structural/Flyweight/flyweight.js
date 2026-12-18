var Color = /** @class */ (function () {
    function Color(name) {
        this.name = name;
    }
    return Color;
}());
var ColorFactory = /** @class */ (function () {
    function ColorFactory() {
    }
    ColorFactory.getColor = function (name) {
        if (!this.colors[name]) {
            this.colors[name] = new Color(name);
        }
        return this.colors[name];
    };
    ColorFactory.colors = {};
    return ColorFactory;
}());
// Example
var color1 = ColorFactory.getColor("Red");
var color2 = ColorFactory.getColor("Red");
console.log(color1 === color2); // true
