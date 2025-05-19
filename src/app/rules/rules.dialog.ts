import { WebzDialog, Click } from "@boots-edu/webz";
import html from "./rules.dialog.html";
import css from "./rules.dialog.css";

export class RulesDialog extends WebzDialog {
    constructor() {
        super(html, css);
    }
    @Click("okBtn")
    private onOk() {
        this.show(false);
    }
}
