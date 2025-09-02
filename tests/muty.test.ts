import { mutate } from "../src/muty";

test("mutate should replace + with -", () => {
  expect(mutate("return a + b;")).toBe("return a - b;");
});
