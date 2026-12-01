import { useEffect, useState } from "react";

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // Load menu data from menu.json
  useEffect(() => {
    fetch("/menu.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Menu could not load");
        }
        return response.json();
      })
      .then((data) => {
        setMenuItems(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  // Show all dishes or only the selected category
  const filteredItems =
    category === "All"
      ? menuItems
      : menuItems.filter((dish) => dish.category === category);

  return (
    <>
      <header className="header">
        <div className="brand">Green Plate<span>.</span></div>
        <p>Fresh food, made with care</p>
      </header>

      <main className="container">
        <section className="intro">
          <p className="eyebrow">OUR MENU</p>
          <h1>Good food, good mood.</h1>
          <p className="subtitle">Choose something delicious for today.</p>
        </section>

        <section className="menu-section">
          <div className="filter-row">
            <label htmlFor="category">Filter by category</label>
            <select
              id="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="All">All categories</option>
              <option value="Fast Food">Fast Food</option>
              <option value="Pakistani">Pakistani</option>
              <option value="Desserts">Desserts</option>
            </select>
          </div>

          {loading && <p className="status">Loading menu...</p>}
          {!loading && menuItems.length === 0 && (
            <p className="status">Menu could not load. Please try again online.</p>
          )}

          <div className="menu-grid">
            {filteredItems.map((dish) => (
              <article className="card" key={dish.id}>
                <img src={dish.image} alt={dish.name} />
                <div className="card-content">
                  <div className="card-top">
                    <h2>{dish.name}</h2>
                    <span className="price">Rs. {dish.price}</span>
                  </div>
                  <span className="category-tag">{dish.category}</span>
                  <p>{dish.description}</p>
                </div>
              </article>
            ))}
            {!loading && menuItems.length > 0 && filteredItems.length === 0 && (
              <p className="empty">No dishes found in this category.</p>
            )}
          </div>
        </section>
      </main>

      <footer>© 2026 Green Plate Restaurant</footer>
    </>
  );
}

export default App;
