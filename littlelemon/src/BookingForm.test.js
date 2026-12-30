import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

const renderForm = () =>
  render(
    <BookingForm
      availableTimes={["17:00", "18:00"]}
      dispatch={() => {}}
      submitForm={() => {}}
    />
  );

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
