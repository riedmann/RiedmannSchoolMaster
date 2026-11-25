import { Circle } from "./Circle.js";
export class LeftCircle extends Circle {
    update(deltaTime) {
        console.log("updating left circle");
        this.x -= 100 * deltaTime; // Move left at 100 pixels per second
        if (this.x < 0)
            this.x = 800; // Wrap around the screen
    }
}
