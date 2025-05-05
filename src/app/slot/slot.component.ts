import {
    BindAttribute,
    BindStyleToNumber,
    WebzComponent,
    BindCSSClassToBoolean,
    Click,
    Notifier,
} from "@boots-edu/webz";
import html from "./slot.component.html";
import css from "./slot.component.css";

export class ID {
    private cardRank: number;
    private cardSuit: string;
    constructor(num: number, suit: string) {
        this.cardRank = num;
        this.cardSuit = suit;
    }

    getSuit(): string {
        return this.cardSuit;
    }

    getRank(): number {
        return this.cardRank;
    }

    toName(): string {
        return `${this.cardRank}_of_${this.cardSuit}`;
    }
}

const defaultDeck: ID[] = [
    new ID(13, "hearts"),
    new ID(12, "hearts"),
    new ID(11, "hearts"),
    new ID(10, "hearts"),
    new ID(9, "hearts"),
    new ID(8, "hearts"),
    new ID(7, "hearts"),
    new ID(6, "hearts"),
    new ID(5, "hearts"),
    new ID(4, "hearts"),
    new ID(3, "hearts"),
    new ID(2, "hearts"),
    //    new ID(1, "hearts"),
    new ID(13, "spades"),
    new ID(12, "spades"),
    new ID(11, "spades"),
    new ID(10, "spades"),
    new ID(9, "spades"),
    new ID(8, "spades"),
    new ID(7, "spades"),
    new ID(6, "spades"),
    new ID(5, "spades"),
    new ID(4, "spades"),
    new ID(3, "spades"),
    new ID(2, "spades"),
    //    new ID(1, "spades"),
    new ID(13, "diamonds"),
    new ID(12, "diamonds"),
    new ID(11, "diamonds"),
    new ID(10, "diamonds"),
    new ID(9, "diamonds"),
    new ID(8, "diamonds"),
    new ID(7, "diamonds"),
    new ID(6, "diamonds"),
    new ID(5, "diamonds"),
    new ID(4, "diamonds"),
    new ID(3, "diamonds"),
    new ID(2, "diamonds"),
    //    new ID(1, "diamonds"),
    new ID(13, "clubs"),
    new ID(12, "clubs"),
    new ID(11, "clubs"),
    new ID(10, "clubs"),
    new ID(9, "clubs"),
    new ID(8, "clubs"),
    new ID(7, "clubs"),
    new ID(6, "clubs"),
    new ID(5, "clubs"),
    new ID(4, "clubs"),
    new ID(3, "clubs"),
    new ID(2, "clubs"),
    //    new ID(1, "clubs"),
    new ID(0, "empty"),
    new ID(0, "empty"),
    new ID(0, "empty"),
    new ID(0, "empty"),
];

export function deal(): ID[] {
    const deck: ID[] = [];
    for (let i = 51; i >= 0; i--) {
        deck.push(
            //            defaultDeck[i],
            defaultDeck.splice(
                Math.floor(Math.random() * (i - 0 + 1)) + 0,
                1,
            )[0],
        );
    }

    return deck;
}

export class SlotComponent extends WebzComponent {
    clickEvent: Notifier<SlotComponent> = new Notifier();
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
    @BindCSSClassToBoolean("slot", "empty")
    private empty: boolean;
    @BindCSSClassToBoolean("slot", "active")
    private active: boolean = false;
    constructor(row: number, column: number, card: ID) {
        super(html, css);
        this.row = row;
        this.column = column;
        this.cardID = card;
        this.empty = this.cardID.getSuit() === "empty";
    }

    @Click("slot")
    onClick() {
        this.clickEvent.notify(this);
    }

    getRow(): number {
        return this.row;
    }
    getColumn(): number {
        return this.column;
    }

    getID(): ID | null {
        if (this.empty) {
            return null;
        }
        return this.cardID;
    }

    setActive() {
        this.active = !this.active;
    }

    setSlot(slot1: SlotComponent, slot2: SlotComponent) {
        if (slot2.getID()) {
            //not null
            slot1 = new SlotComponent(
                slot1.getRow(),
                slot1.getColumn(),
                slot2.getID()!,
            );
        } else {
            slot1 = new SlotComponent(
                slot1.getRow(),
                slot1.getColumn(),
                new ID(0, "empty"),
            );
        }
        this.addComponent(slot1, "slot");
    }
}
