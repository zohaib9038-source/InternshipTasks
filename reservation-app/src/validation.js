export function validateForm(form) {
  const errors = {};
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  if (!form.name.trim()) {
    errors.name = "Name is required";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email";
  }

  if (!form.date) {
    errors.date = "Date is required";
  } else if (form.date < localToday) {
    errors.date = "Choose today or a future date";
  }

  if (!form.guests || Number(form.guests) < 1) {
    errors.guests = "At least one guest is required";
  }

  return errors;
}
