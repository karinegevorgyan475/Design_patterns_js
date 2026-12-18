// var Makeup = /** @class */ (function () {
//     function Makeup(){};
//     return Makeup;
// }());
// var BeautySalon = /** @class */ (function () {
//     function BeautySalon() {
//         this.makeup = new Makeup();
//     }
//     BeautySalon.prototype.setEyeShadow = function (eye_shadow_color) {
//         this.makeup.eye_shadow = eye_shadow_color;
//         return this;
//     };
//     BeautySalon.prototype.setBlush = function (blush_color) {
//         this.makeup.blush = blush_color;
//         return this;
//     };
//     BeautySalon.prototype.setLipstick = function (lipstick_color) {
//         this.makeup.lipstick = lipstick_color;
//         return this;
//     };
//     BeautySalon.prototype.setPowder = function (powder_shade) {
//         this.makeup.powder = powder_shade;
//         return this;
//     };
//     BeautySalon.prototype.setEyeLiner = function (eye_liner_color) {
//         this.makeup.eye_liner = eye_liner_color;
//         return this;
//     };
//     BeautySalon.prototype.build = function () {
//         var completedMakeup = this.makeup;
//         this.makeup = new Makeup();
//         return completedMakeup;
//     };
//     return BeautySalon;
// }());
// // Director
// var MakeupDirector = /** @class */ (function () {
//     function MakeupDirector(builder) {
//         this.builder = builder;
//     }
//     MakeupDirector.prototype.makeFullMakeup = function () {
//         return this.builder
//             .setEyeShadow("Yellow")
//             .setBlush("pink")
//             .setLipstick("Nude")
//             .setPowder("dark")
//             .setEyeLiner("brown")
//             .build();
//     };
//     MakeupDirector.prototype.makeSimpleMakeup = function () {
//         return this.builder
//             .setEyeShadow("Yellow")
//             .setLipstick("Nude")
//             .setEyeLiner("brown")
//             .build();
//     };
//     return MakeupDirector;
// }());
// var builder = new BeautySalon();
// var director = new MakeupDirector(builder);
// var makeup1 = director.makeFullMakeup();
// console.log(makeup1);
// var makeup2 = director.makeSimpleMakeup();
// console.log(makeup2);
