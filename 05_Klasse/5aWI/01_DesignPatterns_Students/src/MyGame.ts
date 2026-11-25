// MyGame - Example implementation of Game interface

import { Game, GameFramework } from "./index.ts";


// start using objects
class MyGame extends Game {

    private x: number = 100
    private y: number = 100


    init(): void {

    }

    update(deltaTime: number): void {

        this.x++;
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        ctx.fillStyle = "orange";
        ctx.fillRect(this.x, this.y, 100, 50);

    }


}

const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test 1");
