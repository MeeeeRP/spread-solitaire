import { WebzComponent } from "@boots-edu/webz";
import html from "./grid.component.html";
import css from "./grid.component.css";
import { SlotComponent } from "../slot/slot.component";

export class GridComponent extends WebzComponent {
    private cards: SlotComponent[][] = [[], [], [], []];
    constructor() {
        super(html, css);
    }

    tempDeal(): void {
        for (let row = 0; row < 4; row++) {
            for (let column = 0; column < 14; column++) {
                const mySlot = new SlotComponent(
                    row,
                    column,
                    column + 1,
                    "hearts",
                );
                this.cards[row].push(mySlot);
                this.addComponent(mySlot, "slots");
            }
        }
    }
}
