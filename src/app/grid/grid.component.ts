import { WebzComponent } from "@boots-edu/webz";
import html from "./grid.component.html";
import css from "./grid.component.css";
import { SlotComponent, deal, ID } from "../slot/slot.component";

export class GridComponent extends WebzComponent {
    private cards: SlotComponent[][] = [[], [], [], []];
    private active: SlotComponent | undefined = undefined;
    constructor() {
        super(html, css);
    }

    spreadDeck(): void {
        const dealtDeck: ID[] = deal();
        for (let row = 0; row < 4; row++) {
            for (let column = 0; column < 13; column++) {
                const mySlot = new SlotComponent(
                    row,
                    column,
                    new ID(
                        dealtDeck[row * 13 + column].getRank(),
                        dealtDeck[row * 13 + column].getSuit(),
                    ),
                );
                mySlot.clickEvent.subscribe((slot: SlotComponent) => {
                    //this.active = slot;
                    console.log(slot.getID());
                    console.log(this.active?.getID());
                    if (this.active) {
                        if (this.active.getID() === slot.getID()) {
                            this.active.setActive();
                            this.active = undefined;
                        } else if (this.isValid(slot)) {
                            //make move
                            this.active.setActive();
                            this.swap(this.active, slot);
                            this.active = undefined;
                        }
                    } else {
                        this.active = slot;
                        slot.setActive();
                    }
                });
                this.cards[row].push(mySlot);
                this.addComponent(mySlot, "slots");
            }
        }
    }

    isValid(newSlot: SlotComponent) {
        let beforeEmpty: SlotComponent;
        let notEmpty: SlotComponent;
        if (!this.active!.getID()) {
            // not true => null => empty
            beforeEmpty =
                this.cards[this.active!.getRow()][this.active!.getColumn() - 1];
            notEmpty = newSlot;
        } else if (!newSlot.getID()) {
            // empty
            beforeEmpty = this.cards[newSlot.getRow()][newSlot.getColumn() - 1];
            notEmpty = this.active!;
        } else {
            return false;
        }
        if (beforeEmpty.getID()) {
            // not null
            if (
                beforeEmpty.getID()!.getSuit() === notEmpty.getID()!.getSuit()
            ) {
                if (
                    beforeEmpty.getID()!.getRank() ===
                    notEmpty.getID()!.getRank() + 1
                ) {
                    return true;
                }
            }
        }
        return false;
    }

    swap(slot1: SlotComponent, slot2: SlotComponent) {
        // not a huge fan of this code
        slot1.setSlot(this.cards[slot1.getRow()][slot1.getColumn()], slot2);
        slot2.setSlot(this.cards[slot2.getRow()][slot2.getColumn()], slot1);
    }
}
