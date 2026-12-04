import { isRoomFree } from "./rooms";

test("room is free on a night nobody booked", () => {
  expect(isRoomFree([1, 2, 3], 5)).toBe(true);
});

test("room is not free on a booked night", () => {
  expect(isRoomFree([1, 2, 3], 2)).toBe(false);
});
