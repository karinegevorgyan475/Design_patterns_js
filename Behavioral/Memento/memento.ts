class Memento {
    constructor(private readonly state: string) {}

    getState(): string {
        return this.state;
    }
}

class TextEditor {
    private text = "";

    setText(text: string): void {
        this.text = text;
    }

    getText(): string {
        return this.text;
    }

    save(): Memento {
        return new Memento(this.text);
    }

    restore(memento: Memento): void {
        this.text = memento.getState();
    }
}

class Caretaker {
    private history: Memento[] = [];

    save(editor: TextEditor): void {
        this.history.push(editor.save());
    }

    undo(editor: TextEditor): void {
        const memento = this.history.pop();

        if (memento) {
            editor.restore(memento);
        }
    }
}

// Example
const editor = new TextEditor();
const caretaker = new Caretaker();

editor.setText("Hello");
caretaker.save(editor);

editor.setText("Goodbye");
caretaker.save(editor);

editor.setText("Welcome");

caretaker.undo(editor);
console.log(editor.getText()); // Goodbye

caretaker.undo(editor);
console.log(editor.getText()); // Hello