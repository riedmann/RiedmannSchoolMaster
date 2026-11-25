import { MoveStrategy } from "../movements/MoveStrategy.ts";
import { Actor } from "./Actor.ts";

export class Rectangle implements Actor {


    constructor(private movement: MoveStrategy, private width: number, private height: number) {
    }

    public render(ctx: CanvasRenderingContext2D): void {

        ctx.fillStyle = "red"
        ctx.fillRect(this.movement.getX(), this.movement.getY(), this.width, this.height);
    }

    public update(deltaTime: number): void {
        this.movement.update(deltaTime); // Move according to the movement
    }
}