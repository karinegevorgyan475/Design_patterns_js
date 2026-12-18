interface Image {
    display(): void;
}

class RealImage implements Image {
    display(): void {
        console.log("Displaying image");
    }
}

class ImageProxy implements Image {
    private image = new RealImage();

    display(): void {
        console.log("Checking access...");
        this.image.display();
    }
}

// Example
const image = new ImageProxy();
image.display();