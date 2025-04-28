import {
    BindAttribute,
    BindStyleToNumber,
    WebzComponent,
} from "@boots-edu/webz";
import html from "./slot.component.html";
import css from "./slot.component.css";

export class ID {
    private cardNum: number;
    private cardSuit: string;
    constructor(num: number, suit: string) {
        this.cardNum = num;
        this.cardSuit = suit;
    }

    getSuit(): string {
        return this.cardSuit;
    }

    getNum(): number {
        return this.cardNum;
    }

    toName(): string {
        return `${this.cardNum}_of_${this.cardSuit}`;
    }
}

export class SlotComponent extends WebzComponent {
    @BindStyleToNumber("slot", "gridRowStart")
    private row: number;
    @BindStyleToNumber("slot", "gridColumnStart")
    private column: number;
    @BindAttribute(
        "slot-image",
        "src",
        (card: ID): string => `assets/cards/${card.toName()}.svg`,
    )
    private cardID: ID;
    constructor(row: number, column: number, num: number, suit: string) {
        super(html, css);
        this.row = row;
        this.column = column;
        this.cardID = new ID(num, suit);
    }

    getRow(): number {
        return this.row;
    }
    getColumn(): number {
        return this.column;
    }

    getSuit(): string {
        return this.cardID.getSuit();
    }

    getNum(): number {
        return this.cardID.getNum();
    }
}
