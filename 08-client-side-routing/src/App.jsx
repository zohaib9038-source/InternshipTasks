
import { useEffect, useState } from "react";
const BASE_PATH = import.meta.env.BASE_URL;

console.log("BASE_PATH:", BASE_PATH);
import {
  BrowserRouter,
  Link,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";



function MenuPage() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch(`${BASE_PATH}menu.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load menu");
        }
        return response.json();
      })
      .then((data) => setItems(data))
      .catch((error) => console.error("Menu loading failed:", error));
  }, []);

  const filteredItems =
    category === "All"
      ? items
      : items.filter((item) => item.category === category);

  return (
    <main className="container page-enter">

      <section className="intro">
        <p className="eyebrow">OUR MENU</p>
        <h1>Good food, good mood.</h1>
        <p className="subtitle">
          Choose something delicious for today.
        </p>
      </section>

      <div className="filter-row">
        <label htmlFor="category">Filter by category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Fast Food</option>
          <option>Pakistani</option>
          <option>Desserts</option>
        </select>
      </div>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <article className="card" key={item.id}>
            <img
              src={`${BASE_PATH}${item.image.replace(/^\/+/, "")}`}
              alt={item.name}
            />

            <div className="card-content">
              <div className="card-top">
                <h2>{item.name}</h2>
                <span className="price">Rs. {item.price}</span>
              </div>

              <span className="category-tag">{item.category}</span>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <footer>© 2026 Green Plate Restaurant</footer>
    </main>
  );
}

function ReservePage() {
  function submitForm(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const reservation = {
      id: Date.now(),
      name: formData.get("name"),
      email: formData.get("email"),
      date: formData.get("date"),
      time: formData.get("time"),
      guests: formData.get("guests"),
      createdAt: new Date().toISOString(),
    };

    try {
      const existingReservations = JSON.parse(
        localStorage.getItem("reservations") || "[]"
      );

      existingReservations.push(reservation);

      localStorage.setItem(
        "reservations",
        JSON.stringify(existingReservations)
      );

      alert("Reservation saved successfully!");
      form.reset();
    } catch (error) {
      console.error("Reservation saving failed:", error);
      alert("Unable to save reservation.");
    }
  }

  return (
    <main className="container reserve-page page-enter">
      <section className="intro">
        <p className="eyebrow">BOOK A TABLE</p>
        <h1>Make a reservation.</h1>
        <p className="subtitle">
          We look forward to welcoming you.
        </p>
      </section>

      <form className="reservation-form" onSubmit={submitForm}>
        <label>
          Your name
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Email address
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <div className="form-row">
          <label>
            Date
            <input type="date" name="date" required />
          </label>

          <label>
            Time
            <input type="time" name="time" required />
          </label>
        </div>

        <label>
          Guests
          <select name="guests" defaultValue="2">
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
            <option value="6">6 guests</option>
          </select>
        </label>

        <button className="submit-button" type="submit">
          Request reservation
        </button>
      </form>
    </main>
  );
}

function Layout() {
  const location = useLocation();

  const [installEvent, setInstallEvent] = useState(null);
  const [showInstall, setShowInstall] = useState(false);

  useEffect(() => {
    function beforeInstall(event) {
      event.preventDefault();
      setInstallEvent(event);
      setShowInstall(true);
    }

    window.addEventListener("beforeinstallprompt", beforeInstall);

    return () =>
      window.removeEventListener("beforeinstallprompt", beforeInstall);
  }, []);

  async function installApp() {
    if (!installEvent) return;

    await installEvent.prompt();

    setInstallEvent(null);
    setShowInstall(false);
  }

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/menu">
          Green Plate<span>.</span>
        </Link>

        <nav aria-label="Main navigation">
          <Link
            className={
              location.pathname.endsWith("/menu") ||
                location.pathname.endsWith("/")
                ? "nav-link active"
                : "nav-link"
            }
            to="/menu"
          >
            Menu
          </Link>

          <Link
            className={
              location.pathname.endsWith("/reserve")
                ? "nav-link active"
                : "nav-link"
            }
            to="/reserve"
          >
            Reserve
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<MenuPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/reserve" element={<ReservePage />} />
      </Routes>

      {showInstall && installEvent && (
        <aside className="install-banner">
          <div>
            <strong>Add Green Plate to your home screen</strong>
            <p>Quick access whenever you're hungry.</p>
          </div>

          <button className="install-button" onClick={installApp}>
            Add
          </button>

          <button
            className="dismiss-button"
            aria-label="Dismiss"
            onClick={() => setShowInstall(false)}
          >
            ×
          </button>
        </aside>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={BASE_PATH.replace(/\/$/, "")}>
      <Layout />
    </BrowserRouter>
  );
}
