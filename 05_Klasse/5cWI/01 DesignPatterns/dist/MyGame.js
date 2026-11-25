// MyGame - Example implementation of Game interface
import { Circle } from "./actors/Circle.js";
import { Rectangle } from "./actors/Rectangle.js";
import { LeftMovement } from "./movements/LeftMovement.js";
import { Game, GameFramework } from "./index.js";
import { RightMovement } from "./movements/RightMovement.js";
import { SinusMovement } from "./movements/SinusMovement.js";
// start using objects
class MyGame extends Game {
    constructor() {
        super(...arguments);
        this.actors = [];
    }
    init() {
        const leftM1 = new LeftMovement(100, 100);
        const rightM1 = new RightMovement(140, 100);
        const leftM2 = new LeftMovement(200, 100);
        const sinusM1 = new SinusMovement(300, 100);
        this.actors.push(new Rectangle(sinusM1, 50, 50));
        this.actors.push(new Rectangle(leftM2, 50, 50));
        this.actors.push(new Circle(rightM1, 25));
        // this.actors.push(new Tree(700, 100));
    }
    update(deltaTime) {
        console.log("Delta Time" + deltaTime);
        this.actors.forEach(r => r.update(deltaTime));
    }
    render(ctx) {
        ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        this.actors.forEach(r => r.render(ctx));
    }
    onMouseClick(x, y) {
        console.log(`Mouse clicked at: (${x}, ${y})`);
    }
    onKeyDown(event) {
        console.log(`Key pressed: ${event.key}`);
    }
}
const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test");
