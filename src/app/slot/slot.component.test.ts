import { describe, expect, test, beforeAll } from "@jest/globals";
import { SlotComponent } from "./slot.component";
import { bootstrap } from "@boots-edu/webz";

describe("SlotComponent", () => {
    let component: any = undefined;
    beforeAll(() => {
        const html: string = `<div>Testing Environment</div><div id='main-target'></div>`;
        component = bootstrap<SlotComponent>(SlotComponent, html);
    });
    describe("Constructor", () => {
        test("Create Instance", () => {
            expect(component).toBeInstanceOf(SlotComponent);
        });
    });
});
