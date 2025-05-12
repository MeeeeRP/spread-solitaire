import {
    WebzComponent,
    BindVisibleToBoolean,
    BindValue,
    Click,
} from "@boots-edu/webz";
import html from "./grid.component.html";
import css from "./grid.component.css";
import { SlotComponent } from "../slot/slot.component";
import { deal, CardID } from "../card";

/**
 *  The game board that holds all of the cards
 *  @export
 */
export class GridComponent extends WebzComponent {
    /**
     *  Holds the slots that identify cards with images
     */
    private cards: SlotComponent[][] = [[], [], [], []];
    /**
     *  Holds the value of card selected or undefined if no card is selected
     */
    private active: SlotComponent | undefined = undefined;
    /**
     *  Default false: True when game is over and triggers game over screen to show
     */
    @BindVisibleToBoolean("game-over")
    private gameOver: boolean = false;
    /**
     *  Holds the current number of slots in the correct position
     */
    @BindValue("score", (score: number): string => `You scored: ${score}`)
    private score: number = 0;
    constructor() {
        super(html, css);
    }

    /**
     *  Sets the member variables of the grid to the default/empty.
     */
    resetValues(): void {
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 13; j++) {
                if (this.cards[i][j]) {
                    this.removeComponent(this.cards[i][j]);
                }
            }
        }
        this.cards = [[], [], [], []];
        this.active = undefined;
        this.gameOver = false;
        this.score = 0;
    }
    /**
     *  Populates this.cards with SlotComponent with card IDs.
     *  Adds clickEvent to each SlotComponent.
     *  On click assigns to active if there is not already a selected slot.
     *  Calls this.loss to check if the deal order resulted in loss.
     */
    @Click("reset")
    spreadDeck(): void {
        this.resetValues();
        const dealtDeck: CardID[] = deal();
        for (let row = 0; row < 4; row++) {
            for (let column = 0; column < 13; column++) {
                const mySlot = new SlotComponent(
                    row,
                    column,
                    new CardID(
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
    /**
     *  Checks if the active slot and the passed slot can be swapped with each other.
     *  One must be empty. The card previous to the empty slot must be the same suit and -1 rank.
     *  @param {SlotComponent} newSlot Slot clicked by user attempting to swap with active
     *  @returns {boolean} If slots can be swapped
     */
    isValid(newSlot: SlotComponent): boolean {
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
    /**
     *  Updates this.cards places of slot1 and slot2 by swapping values.
     *  @param {SlotComponent} slot1 Slot clicked by user or active slot
     *  @param {SlotComponent} slot2 Slot clicked by user or active slot (not slot1)
     */
    swap(slot1: SlotComponent, slot2: SlotComponent): void {
        // not a huge fan of this code
        const temp: CardID | null = slot1.getID();
        this.cards[slot1.getRow()][slot1.getColumn()].setID(slot2.getID());
        this.cards[slot2.getRow()][slot2.getColumn()].setID(temp);
        this.loss();
    }
    /**
     *  Iterates through this.cards counting how many slots cannot be used (behind a 2 or an empty slot).
     *  If the number of dead slots equals 4, ends the game.
     */
    loss(): void {
        let dead = 0;
        for (let row = 0; row < 4; row++) {
            for (let column = 1; column < 13; column++) {
                // can start at 1 because it will never be loss if empty is in the first column
                if (!this.cards[row][column].getID()) {
                    // empty slot
                    if (this.cards[row][column - 1].getID()?.getRank() === 2) {
                        dead++;
                    } else if (!this.cards[row][column - 1].getID()) {
                        dead++;
                    }
                }
            }
        }
        if (dead === 4) this.gameOver = true;
        this.countScore();
    }
    /**
     *  Counts the number of cards in order starting from King in every row.
     *  Updates this.score with the new value.
     */
    countScore(): void {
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
                        // last card is empty +1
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
