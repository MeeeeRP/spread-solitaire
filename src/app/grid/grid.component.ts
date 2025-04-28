import { WebzComponent } from "@boots-edu/webz";
import html from "./grid.component.html";
import css from "./grid.component.css";
import { SlotComponent, deal, ID } from "../slot/slot.component";

export class GridComponent extends WebzComponent {
    private cards: SlotComponent[][] = [[], [], [], []];
    constructor() {
        super(html, css);
    }

    spreadDeck(): void {
        const dealtDeck: ID[] = deal();
        console.log(dealtDeck);
        for (let row = 0; row < 4; row++) {
            for (let column = 0; column < 13; column++) {
                console.log("spot: " + (row * 13 + column));
                const mySlot = new SlotComponent(
                    row,
                    column,
                    dealtDeck[row * 13 + column].getNum(),
                    dealtDeck[row * 13 + column].getSuit(),
                );
                this.cards[row].push(mySlot);
                this.addComponent(mySlot, "slots");
            }
        }
    }
}
