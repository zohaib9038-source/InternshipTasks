import { useEffect, useState } from "react";
import { validateForm } from "./validation";
import {
  saveReservation,
  getReservations,
  deleteReservation
} from "./db";

const emptyForm = {
  name: "",
  email: "",
  date: "",
  guests: "1"
};

function App() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");

  function showToast(message) {
    setToast(message);
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => setToast(""), 4500);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const updatedForm = { ...form, [name]: value };
    setForm(updatedForm);
    setErrors(validateForm(updatedForm));
  }

  async function syncManually() {
    const reservations = await getReservations();

    for (const reservation of reservations) {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation)
      });

      if (!response.ok) {
        throw new Error("Could not send reservation");
      }

      await deleteReservation(reservation.id);
    }

    if (reservations.length > 0) {
      showToast("Reservation sent successfully!");
    }
  }

  async function requestSync() {
    const registration = await navigator.serviceWorker.ready;

    if ("sync" in registration) {
      await registration.sync.register("sync-reservations");
    } else if (navigator.onLine) {
      await syncManually();
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    try {
      await saveReservation(form);
      setForm(emptyForm);
      setErrors({});

      if (!navigator.onLine) {
        showToast("Reservation saved – will be sent when online");
      } else {
        showToast("Reservation saved – sending...");
      }

      await requestSync();
    } catch (error) {
      console.error(error);
      showToast("Could not save or sync reservation. It is still stored locally.");
    }
  }

  useEffect(() => {
    function handleOnline() {
      requestSync().catch((error) => {
        console.error(error);
        showToast("Could not sync yet. Reservation is still saved.");
      });
    }

    function handleServiceWorkerMessage(event) {
      if (event.data?.type === "SYNC_SUCCESS") {
        showToast("Reservation sent successfully!");
      }

      if (event.data?.type === "SYNC_FAILED") {
        showToast("Reservation is still waiting to be sent");
      }
    }

    window.addEventListener("online", handleOnline);
    navigator.serviceWorker?.addEventListener(
      "message",
      handleServiceWorkerMessage
    );

    return () => {
      window.removeEventListener("online", handleOnline);
      navigator.serviceWorker?.removeEventListener(
        "message",
        handleServiceWorkerMessage
      );
    };
  }, []);

  const today = new Date();
  const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  return (
    <main className="container">
      <div className="heading">
        <span className="eyebrow">GOOD FOOD, GOOD TIMES</span>
        <h1>Reserve a Table</h1>
        <p>Book your table in just a few steps.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby="name-error"
            required
          />
          <small id="name-error" className="error" role="alert">
            {errors.name || ""}
          </small>
        </div>

        <div className="field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby="email-error"
            required
          />
          <small id="email-error" className="error" role="alert">
            {errors.email || ""}
          </small>
        </div>

        <div className="field">
          <label htmlFor="date">Reservation date</label>
          <input
            id="date"
            name="date"
            type="date"
            min={minDate}
            value={form.date}
            onChange={handleChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby="date-error"
            required
          />
          <small id="date-error" className="error" role="alert">
            {errors.date || ""}
          </small>
        </div>

        <div className="field">
          <label htmlFor="guests">Number of guests</label>
          <input
            id="guests"
            name="guests"
            type="number"
            min="1"
            max="20"
            value={form.guests}
            onChange={handleChange}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby="guests-error"
            required
          />
          <small id="guests-error" className="error" role="alert">
            {errors.guests || ""}
          </small>
        </div>

        <button type="submit">Book reservation</button>
      </form>

      <p className="offline-note">
        Your reservation can be saved while you are offline.
      </p>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </main>
  );
}

export default App;
