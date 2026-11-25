import { MoveStrategy } from "./MoveStrategy.ts";

export class SinusMovement implements MoveStrategy {
    private x: number;
    private y: number;
    private time: number = 0;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    public getX(): number {
        return this.x;
    }

    public getY(): number {
        return this.y + Math.sin(this.time);
    }

    public update(deltaTime: number): void {
        this.x += 1;
        this.y = Math.sin(this.x / 50) * 100;
        console.log(`x: ${this.x}, y: ${this.y}`);
    }
}

