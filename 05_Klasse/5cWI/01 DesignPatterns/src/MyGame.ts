// MyGame - Example implementation of Game interface

import { Actor } from "./actors/Actor.ts";
import { Circle } from "./actors/Circle.ts";
import { Rectangle } from "./actors/Rectangle.ts";
import { LeftMovement } from "./movements/LeftMovement.ts";
import { Game, GameFramework } from "./index.ts";
import { RightMovement } from "./movements/RightMovement.ts";
import { SinusMovement } from "./movements/SinusMovement.ts";


// start using objects
class MyGame extends Game {
    private actors: Actor[] = [];


    init(): void {
        const leftM1 = new LeftMovement(100, 100);
        const rightM1 = new RightMovement(140, 100);
        const leftM2 = new LeftMovement(200, 100);
        const sinusM1 = new SinusMovement(300, 100);
        this.actors.push(new Rectangle(sinusM1, 50, 50));
        this.actors.push(new Rectangle(leftM2, 50, 50));
        this.actors.push(new Circle(rightM1, 25));
        // this.actors.push(new Tree(700, 100));

    }

    update(deltaTime: number): void {
        console.log("Delta Time" + deltaTime);
        this.actors.forEach(r => r.update(deltaTime));

    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.clearRect(0, 0, 800, 600); // Clear the canvas
        this.actors.forEach(r => r.render(ctx));

    }

    onMouseClick(x: number, y: number): void {
        console.log(`Mouse clicked at: (${x}, ${y})`);
    }

    onKeyDown(event: KeyboardEvent): void {
        console.log(`Key pressed: ${event.key}`);
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 600, "canvas");
framework.start();
console.log("test");
