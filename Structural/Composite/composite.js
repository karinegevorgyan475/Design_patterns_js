var DocumentItem = /** @class */ (function () {
    function DocumentItem(name) {
        this.name = name;
    }
    DocumentItem.prototype.show = function () {
        console.log("Document: ".concat(this.name));
    };
    return DocumentItem;
}());
var Collection = /** @class */ (function () {
    function Collection(name) {
        this.name = name;
        this.items = [];
    }
    Collection.prototype.add = function (item) {
        this.items.push(item);
    };
    Collection.prototype.show = function () {
        console.log("Collection: ".concat(this.name));
        for (var _i = 0, _a = this.items; _i < _a.length; _i++) {
            var item = _a[_i];
            item.show();
        }
    };
    return Collection;
}());
var document1 = new DocumentItem("Math");
var document2 = new DocumentItem("English");
var collection = new Collection("My Subjects");
collection.add(document1);
collection.add(document2);
var subCollection = new Collection("Programming");
subCollection.add(new DocumentItem("TypeScript"));
collection.add(subCollection);
collection.show();
