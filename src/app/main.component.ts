import html from "./main.component.html";
import css from "./main.component.css";
import { Click, WebzComponent, WebzDialog } from "@boots-edu/webz";
import { GridComponent } from "./grid/grid.component";

/**
 * @description MainComponent is the main component of the app
 * @extends WebzComponent
 *
 */
export class MainComponent extends WebzComponent {
    private board: GridComponent;

    constructor() {
        super(html, css);
        const grid = new GridComponent();
        this.addComponent(grid, "board");
        this.board = grid;

        this.board.spreadDeck();
        this.rulesShow();
    }
    /**
     * Displays the rules popup at the start of the game and whenever the rules button is clicked
     */
    @Click("rules")
    rulesShow() {
        WebzDialog.popup(
            this,
            "The goal of the game is to organize all cards in descending order with kings on the left. You may only move cards to empty spots such that the preceeding card (to the left) is the same suit and one rank above. Thus spots after twos and blank spaces are virtually dead (until the 2 is moved). The game ends when all spots are dead and no cards can be moved. For your convenience I have added a highlight feature to assist your understanding of your possible moves. Cards highlighted in green may be swapped immediately, but if the card is red there is at least a step in your way of moving the card there.",
            "Rules",
        );
    }
    /**
     * Triggers the undo method on the border when the button is clicked
     */
    @Click("undo")
    undoLast() {
        this.board.undo();
    }
}
