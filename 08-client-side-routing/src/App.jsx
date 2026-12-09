import { useEffect, useState } from "react";
import { getPage } from "./router";

function MenuPage() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/menu.json")
      .then((response) => response.json())
      .then((data) => setItems(data));
  }, []);

  const filteredItems = category === "All"
    ? items
    : items.filter((item) => item.category === category);

  return (
    <main className="container page-enter">
      <section className="intro">
        <p className="eyebrow">OUR MENU</p>
        <h1>Good food, good mood.</h1>
        <p className="subtitle">Choose something delicious for today.</p>
      </section>

      <div className="filter-row">
        <label htmlFor="category">Filter by category</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Fast Food</option>
          <option>Pakistani</option>
          <option>Desserts</option>
        </select>
      </div>

      <div className="menu-grid">
        {filteredItems.map((item) => (
          <article className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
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
    alert("Your reservation request has been received!");
  }

  return (
    <main className="container reserve-page page-enter">
      <section className="intro">
        <p className="eyebrow">BOOK A TABLE</p>
        <h1>Make a reservation.</h1>
        <p className="subtitle">We look forward to welcoming you.</p>
      </section>

      <form className="reservation-form" onSubmit={submitForm}>
        <label>Your name<input type="text" placeholder="Enter your name" required /></label>
        <label>Email address<input type="email" placeholder="you@example.com" required /></label>
        <div className="form-row">
          <label>Date<input type="date" required /></label>
          <label>Time<input type="time" required /></label>
        </div>
        <label>
          Guests
          <select defaultValue="2">
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
            <option value="6">6 guests</option>
          </select>
        </label>
        <button className="submit-button" type="submit">Request reservation</button>
      </form>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState(() => getPage(location.pathname));
  const [installEvent, setInstallEvent] = useState(null);
  const [showInstall, setShowInstall] = useState(false);

  // Update the page when the browser Back or Forward button is used.
  useEffect(() => {
    function goBackOrForward() {
      setPage(getPage(location.pathname));
    }

    window.addEventListener("popstate", goBackOrForward);
    return () => window.removeEventListener("popstate", goBackOrForward);
  }, []);

  // Save the browser's install event, then show the banner after a click.
  useEffect(() => {
    function beforeInstall(event) {
      event.preventDefault();
      setInstallEvent(event);
      window.addEventListener("click", () => setShowInstall(true), { once: true });
    }

    window.addEventListener("beforeinstallprompt", beforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", beforeInstall);
  }, []);

  function navigate(event, path) {
    event.preventDefault();
    window.history.pushState({}, "", path);
    setPage(getPage(path));
  }

  async function installApp() {
    await installEvent.prompt();
    setInstallEvent(null);
    setShowInstall(false);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="/menu" onClick={(e) => navigate(e, "/menu")}>Green Plate<span>.</span></a>
        <nav aria-label="Main navigation">
          <a className={page === "menu" ? "nav-link active" : "nav-link"} href="/menu" onClick={(e) => navigate(e, "/menu")}>Menu</a>
          <a className={page === "reserve" ? "nav-link active" : "nav-link"} href="/reserve" onClick={(e) => navigate(e, "/reserve")}>Reserve</a>
        </nav>
      </header>

      {page === "reserve" ? <ReservePage /> : <MenuPage />}

      {showInstall && installEvent && (
        <aside className="install-banner">
          <div>
            <strong>Add Green Plate to your home screen</strong>
            <p>Quick access whenever you're hungry.</p>
          </div>
          <button className="install-button" onClick={installApp}>Add</button>
          <button className="dismiss-button" aria-label="Dismiss" onClick={() => setShowInstall(false)}>×</button>
        </aside>
      )}
    </>
  );
}
