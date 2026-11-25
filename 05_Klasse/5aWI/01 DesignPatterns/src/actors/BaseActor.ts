import { Movement } from "../movements/Movement.ts";
import { Actor } from "./Actor.ts";

export abstract class BaseActor implements Actor {
    constructor(protected movement: Movement) { }
    update(delta: number): void {
        this.movement.update(delta);
    }

    abstract render(ctx: CanvasRenderingContext2D): void;
}