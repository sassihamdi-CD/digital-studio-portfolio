import { describe, expect, it } from "vitest";
import { requireAdminRole } from "@/lib/admin-access";
describe("Private website management", () => {
  it("allows administrators", () => expect(() => requireAdminRole(true)).not.toThrow());
  it("rejects ordinary accounts", () => expect(() => requireAdminRole(false)).toThrow());
  it("rejects missing roles", () => expect(() => requireAdminRole(null)).toThrow());
});