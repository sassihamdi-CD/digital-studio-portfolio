import { expect, it } from "vitest";
import { business } from "@/lib/business";
it("preserves the confirmed Italian VAT identifier including its leading zero", () => {
  expect(business.vatNumber).toBe("03056830429");
});