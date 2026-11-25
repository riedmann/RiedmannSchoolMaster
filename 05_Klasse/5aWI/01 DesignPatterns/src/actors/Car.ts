import { BaseActor } from "./BaseActor.ts";

export class Car extends BaseActor {


    public inform() {
        console.log("Circle is left");

    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = "orange";
        ctx.fillRect(this.movement.getX(), this.movement.getY(), 100, 50);
    }
}