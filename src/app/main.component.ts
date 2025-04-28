import html from "./main.component.html";
import css from "./main.component.css";
import { WebzComponent } from "@boots-edu/webz";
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
    }
}
