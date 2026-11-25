export class BaseActor {
    constructor(movement) {
        this.movement = movement;
    }
    update(delta) {
        this.movement.update(delta);
    }
}
