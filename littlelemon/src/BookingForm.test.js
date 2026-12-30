import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm, { validate } from "./BookingForm";

const times = ["17:00", "18:00"];

const renderForm = (submitForm = () => {}) =>
  render(
    <BookingForm
      availableTimes={times}
      dispatch={() => {}}
      submitForm={submitForm}
    />,
  );

const validData = {
  date: "2999-01-01",
  time: "17:00",
  guests: "2",
  occasion: "Birthday",
};

test("Renders the BookingForm 'Choose date' label", () => {
  renderForm();
  const labelElement = screen.getByText("Choose date");
  expect(labelElement).toBeInTheDocument();
});

test("Renders the BookingForm static labels", () => {
  renderForm();
  expect(screen.getByText("Choose time")).toBeInTheDocument();
  expect(screen.getByText("Number of guests")).toBeInTheDocument();
  expect(screen.getByText("Occasion")).toBeInTheDocument();
});

describe("HTML5 validation attributes", () => {
  test("date input is a required date field with a minimum of today", () => {
    renderForm();
    const date = screen.getByLabelText("Choose date");

    expect(date).toHaveAttribute("type", "date");
    expect(date).toBeRequired();
    expect(date).toHaveAttribute("min");
    expect(date.min).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test("time select is required and lists the available times", () => {
    renderForm();
    const time = screen.getByLabelText("Choose time");

    expect(time.tagName).toBe("SELECT");
    expect(time).toBeRequired();
    expect(Array.from(time.options).map((option) => option.value)).toEqual(
      times,
    );
  });

  test("guests input is a required integer between 1 and 10", () => {
    renderForm();
    const guests = screen.getByLabelText("Number of guests");

    expect(guests).toHaveAttribute("type", "number");
    expect(guests).toBeRequired();
    expect(guests).toHaveAttribute("min", "1");
    expect(guests).toHaveAttribute("max", "10");
    expect(guests).toHaveAttribute("step", "1");
  });

  test("occasion select is required and offers the expected options", () => {
    renderForm();
    const occasion = screen.getByLabelText("Occasion");

    expect(occasion.tagName).toBe("SELECT");
    expect(occasion).toBeRequired();
    expect(Array.from(occasion.options).map((option) => option.value)).toEqual([
      "Birthday",
      "Anniversary",
    ]);
  });
});

test("Submit button is disabled until the form is valid", () => {
  renderForm();
  const button = screen.getByRole("button", { name: "On Click" });
  expect(button).toBeDisabled();

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: "2999-01-01" },
  });
  expect(button).toBeEnabled();

  fireEvent.change(screen.getByLabelText("Number of guests"), {
    target: { value: "0" },
  });
  expect(button).toBeDisabled();

  fireEvent.change(screen.getByLabelText("Number of guests"), {
    target: { value: "11" },
  });
  expect(button).toBeDisabled();
});

test("Shows an error message for an invalid guests value after blur", () => {
  renderForm();
  const guests = screen.getByLabelText("Number of guests");

  fireEvent.change(guests, { target: { value: "0" } });
  fireEvent.blur(guests);

  expect(screen.getByRole("alert")).toHaveTextContent(/at least 1 guest/i);
});

test("Submits the form data when the form is valid", () => {
  const submitForm = jest.fn();
  renderForm(submitForm);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: validData.date },
  });
  fireEvent.click(screen.getByRole("button", { name: "On Click" }));

  expect(submitForm).toHaveBeenCalledTimes(1);
  expect(submitForm).toHaveBeenCalledWith({
    date: validData.date,
    time: "17:00",
    guests: 1,
    occasion: "Birthday",
  });
});

test("Does not submit the form when it is invalid", () => {
  const submitForm = jest.fn();
  renderForm(submitForm);

  fireEvent.submit(screen.getByRole("button").form);

  expect(submitForm).not.toHaveBeenCalled();
  expect(screen.getByRole("alert")).toHaveTextContent(/choose a date/i);
});

describe("validate", () => {
  test("returns no errors for valid data", () => {
    expect(validate(validData, times)).toEqual({});
  });

  test("accepts today's date and the guest limits", () => {
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      "0",
    )}-${String(now.getDate()).padStart(2, "0")}`;

    expect(validate({ ...validData, date: today }, times)).toEqual({});
    expect(validate({ ...validData, guests: "1" }, times)).toEqual({});
    expect(validate({ ...validData, guests: "10" }, times)).toEqual({});
  });

  test("rejects an empty date", () => {
    expect(validate({ ...validData, date: "" }, times)).toHaveProperty("date");
  });

  test("rejects a past date", () => {
    expect(
      validate({ ...validData, date: "2000-01-01" }, times),
    ).toHaveProperty("date");
  });

  test("rejects an empty or unavailable time", () => {
    expect(validate({ ...validData, time: "" }, times)).toHaveProperty("time");
    expect(validate({ ...validData, time: "23:00" }, times)).toHaveProperty(
      "time",
    );
  });

  test.each(["", "0", "-1", "11", "1.5"])(
    "rejects invalid guests value %p",
    (guests) => {
      expect(validate({ ...validData, guests }, times)).toHaveProperty(
        "guests",
      );
    },
  );

  test("rejects an unknown occasion", () => {
    expect(validate({ ...validData, occasion: "Party" }, times)).toHaveProperty(
      "occasion",
    );
  });

  test("only reports the invalid fields", () => {
    const errors = validate(
      { ...validData, date: "2000-01-01", guests: "0" },
      times,
    );
    expect(Object.keys(errors).sort()).toEqual(["date", "guests"]);
  });
});
