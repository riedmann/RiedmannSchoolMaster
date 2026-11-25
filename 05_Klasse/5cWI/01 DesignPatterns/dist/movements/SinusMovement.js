export class SinusMovement {
    constructor(x, y) {
        this.time = 0;
        this.x = x;
        this.y = y;
    }
    getX() {
        return this.x;
    }
    getY() {
        return this.y + Math.sin(this.time);
    }
    update(deltaTime) {
        this.x += 1;
        this.y = Math.sin(this.x / 50) * 100;
        console.log(`x: ${this.x}, y: ${this.y}`);
    }
}
