import { LeftMovement } from "../movements/LeftMovement.ts";
import { RightMovement } from "../movements/RightMovement.ts";
import { MoveStrategy } from "../movements/MoveStrategy.ts";
import { Actor } from "./Actor.ts";

export class Circle implements Actor {

    constructor(private movement: MoveStrategy, private radius: number) {

    }
    public render(ctx: CanvasRenderingContext2D): void {

        ctx.fillStyle = "blue"
        ctx.beginPath();
        ctx.arc(this.movement.getX(), this.movement.getY(), this.radius, 0, Math.PI * 2);
        ctx.fill();
    }

    public update(deltaTime: number): void {
        this.movement.update(deltaTime);
    }

    public jump() { }
}