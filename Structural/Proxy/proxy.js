var RealImage = /** @class */ (function () {
    function RealImage() {
    }
    RealImage.prototype.display = function () {
        console.log("Displaying image");
    };
    return RealImage;
}());
var ImageProxy = /** @class */ (function () {
    function ImageProxy() {
        this.image = new RealImage();
    }
    ImageProxy.prototype.display = function () {
        console.log("Checking access...");
        this.image.display();
    };
    return ImageProxy;
}());
// Example
var image = new ImageProxy();
image.display();
