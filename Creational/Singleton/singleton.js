var SchoolBell = /** @class */ (function () {
    function SchoolBell() {
        console.log("The school bell is created.");
    }
    ;
    SchoolBell.getInstance = function () {
        if (SchoolBell.instance === null) {
            SchoolBell.instance = new SchoolBell();
        }
        ;
        return SchoolBell.instance;
    };
    ;
    SchoolBell.prototype.ring = function () {
        console.log("The bell is ringing!!!");
    };
    ;
    SchoolBell.instance = null;
    return SchoolBell;
}());
var classA = SchoolBell.getInstance();
classA.ring();
var classB = SchoolBell.getInstance();
classB.ring();
