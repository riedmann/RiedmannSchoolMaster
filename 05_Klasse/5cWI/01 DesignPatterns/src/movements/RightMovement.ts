import { MoveStrategy } from "./MoveStrategy.ts";
export class RightMovement implements MoveStrategy {
    constructor(private x: number, private y: number) { }

    public update(deltaTime: number): number {
        this.x += 100 * deltaTime; // Move right at 100 pixels per second
        if (this.x > 800) this.x = 0; // Wrap around the screen
        return this.x;
    }

    public getX(): number {
        return this.x;
    }

    public getY(): number {
        return this.y;
    }
}