var TextEditor = /** @class */ (function () {
    function TextEditor() {
        this.text = "";
    }
    TextEditor.prototype.save = function () {
        return this.text;
    };
    TextEditor.prototype.restore = function (savedText) {
        this.text = savedText;
    };
    return TextEditor;
}());
// Example
var editor = new TextEditor();
editor.text = "Hello";
var saved = editor.save();
editor.text = "Goodbye";
editor.restore(saved);
console.log(editor.text); // Hello
