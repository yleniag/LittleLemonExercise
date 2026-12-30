import { initializeTimes, updateTimes } from "./Main";

const mockTimes = ["17:00", "18:00", "19:00"];

beforeEach(() => {
  window.fetchAPI = jest.fn(() => mockTimes);
});

afterEach(() => {
  delete window.fetchAPI;
});

test("initializeTimes returns the times from the API for today's date", () => {
  expect(initializeTimes()).toEqual(mockTimes);
  expect(window.fetchAPI).toHaveBeenCalledTimes(1);
  expect(window.fetchAPI.mock.calls[0][0].toDateString()).toBe(
    new Date().toDateString()
  );
});

test("updateTimes returns the times from the API for the selected date", () => {
  const action = { type: "UPDATE_TIMES", date: "2026-12-31" };

  expect(updateTimes(["17:00"], action)).toEqual(mockTimes);
  expect(window.fetchAPI).toHaveBeenCalledWith(new Date("2026-12-31"));
});

test("updateTimes returns the same state for unknown actions", () => {
  const state = ["17:00", "18:00"];

  expect(updateTimes(state, { type: "OTHER" })).toBe(state);
  expect(window.fetchAPI).not.toHaveBeenCalled();
});
