export class RightMovement {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
    update(deltaTime) {
        this.x += 100 * deltaTime; // Move right at 100 pixels per second
        if (this.x > 800)
            this.x = 0; // Wrap around the screen
        return this.x;
    }
    getX() {
        return this.x;
    }
    getY() {
        return this.y;
    }
}
