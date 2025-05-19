import { describe, expect, test, beforeAll } from "@jest/globals";
import { RulesDialog } from "./rules.dialog";
import { bootstrap } from "@boots-edu/webz";

describe("RulesDialog", () => {
    let component: any = undefined;
    beforeAll(() => {
        const html: string = `<div>Testing Environment</div><div id='main-target'></div>`;
        component = bootstrap<RulesDialog>(RulesDialog, html);
    });
    describe("Constructor", () => {
        test("Create Instance", () => {
            expect(component).toBeInstanceOf(RulesDialog);
        });
    });
});
