import {
    WebzComponent,
    BindVisibleToBoolean,
    BindValue,
} from "@boots-edu/webz";
import html from "./grid.component.html";
import css from "./grid.component.css";
import { SlotComponent, deal, ID } from "../slot/slot.component";

export class GridComponent extends WebzComponent {
    private cards: SlotComponent[][] = [[], [], [], []];
    private active: SlotComponent | undefined = undefined;
    @BindVisibleToBoolean("game-over")
    private gameOver: boolean = false;
    @BindValue("score", (score: number): string => `You scored: ${score}`)
    private score: number = 0;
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
        this.loss();
    }

    isValid(newSlot: SlotComponent) {
        let beforeEmpty: SlotComponent;
        let notEmpty: SlotComponent;
        if (!this.active!.getID()) {
            // not true => null => empty
            if (this.active!.getColumn() === 0) {
                //king case
                if (newSlot.getID()!.getRank() === 13) {
                    return true;
                } else {
                    return false;
                }
            }
            beforeEmpty =
                this.cards[this.active!.getRow()][this.active!.getColumn() - 1];
            notEmpty = newSlot;
        } else if (!newSlot.getID()) {
            // empty
            if (newSlot.getColumn() === 0) {
                //king case
                if (this.active!.getID()!.getRank() === 13) {
                    return true;
                } else {
                    return false;
                }
            }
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
        const temp: ID | null = slot1.getID();
        this.cards[slot1.getRow()][slot1.getColumn()].setID(slot2.getID());
        this.cards[slot2.getRow()][slot2.getColumn()].setID(temp);
        this.loss();
    }

    loss() {
        console.log("loss call");
        let dead = 0;
        for (let row = 0; row < 4; row++) {
            for (let column = 1; column < 13; column++) {
                // can start at 1 because it will never be loss if empty is in the first column
                if (!this.cards[row][column].getID()) {
                    if (this.cards[row][column - 1].getID()?.getRank() === 2) {
                        dead++;
                    } else if (!this.cards[row][column - 1].getID()) {
                        dead++;
                    }
                }
            }
        }
        console.log("dead:" + dead);
        if (dead === 4) this.gameOver = true;
        this.countScore();
        console.log("score: " + this.score);
    }

    countScore() {
        let total = 0;
        for (let row = 0; row < 4; row++) {
            let rowTotal = 0;
            if (this.cards[row][0].getID()?.getRank() === 13) {
                const suit = this.cards[row][0].getID()!.getSuit();
                rowTotal = 1;
                for (let column = 1; column < 13; column++) {
                    if (
                        this.cards[row][column].getID() &&
                        this.cards[row][column].getID()!.getRank() ===
                            this.cards[row][column - 1].getID()!.getRank() -
                                1 &&
                        this.cards[row][column].getID()!.getSuit() === suit
                    ) {
                        rowTotal++;
                    } else if (
                        !this.cards[row][column].getID() &&
                        column == 12
                    ) {
                        rowTotal++;
                    } else {
                        break;
                    }
                }
                total += rowTotal;
            }
        }
        this.score = total;
    }
}
