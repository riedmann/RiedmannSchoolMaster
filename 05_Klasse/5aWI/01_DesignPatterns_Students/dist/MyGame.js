// MyGame - Example implementation of Game interface
import { Game, GameFramework } from "./index.js";
// start using objects
class MyGame extends Game {
    constructor() {
        super(...arguments);
        this.x = 100;
        this.y = 100;
    }
    init() {
    }
    update(deltaTime) {
        this.x++;
    }
    render(ctx) {
        ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        ctx.fillStyle = "orange";
        ctx.fillRect(this.x, this.y, 100, 50);
    }
}
const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test 1");
