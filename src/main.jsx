import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import "./styles.css";

const products = [
  {
    id: 1,
    name: "Level Laptop Stand",
    category: "Stands",
    price: 44,
    color: "Silver",
    material: "Aluminum",
    rating: 5,
    stock: true,
    tag: "best posture fix",
    tone: "silver",
    shape: "stand",
    blurb:
      "Foldable support that lifts screens to eye level without taking over the desk.",
    specs: ["6 viewing angles", "Folds flat", "Recycled aluminum"],
  },
  {
    id: 2,
    name: "Halo Desk Lamp",
    category: "Lighting",
    price: 58,
    color: "Black",
    material: "Metal",
    rating: 4,
    stock: true,
    tag: "warm + cool light",
    tone: "ink",
    shape: "lamp",
    blurb:
      "A compact light with a dimmer dial for late study sessions and early calls.",
    specs: ["3 temperatures", "Touch dimmer", "USB-C powered"],
  },
  {
    id: 3,
    name: "Quietline Keyboard",
    category: "Keyboards",
    price: 86,
    color: "White",
    material: "Plastic",
    rating: 5,
    stock: true,
    tag: "quiet keys",
    tone: "cream",
    shape: "keyboard",
    blurb:
      "Low-profile wireless keyboard with soft keys for writing-heavy days.",
    specs: ["Bluetooth", "Low profile", "Mac/Windows layout"],
  },
  {
    id: 4,
    name: "Divide Organizer",
    category: "Organizers",
    price: 28,
    color: "Oak",
    material: "Wood",
    rating: 4,
    stock: true,
    tag: "eco pick",
    tone: "oak",
    shape: "organizer",
    blurb:
      "A wooden catch-all for pens, sticky notes, charging cables, and tiny clutter.",
    specs: ["Solid wood", "Cable channel", "Pen rail"],
  },
  {
    id: 5,
    name: "Plane Desk Mat",
    category: "Mats",
    price: 34,
    color: "Green",
    material: "Vegan leather",
    rating: 4,
    stock: true,
    tag: "new color",
    tone: "sage",
    shape: "mat",
    blurb: "A smooth work surface that visually defines your focus zone.",
    specs: ["Water resistant", "Smooth glide", "31 × 15 in"],
  },
  {
    id: 6,
    name: "Silence Headphones",
    category: "Audio",
    price: 119,
    color: "Black",
    material: "Plastic",
    rating: 5,
    stock: false,
    tag: "waitlist",
    tone: "ink",
    shape: "headphones",
    blurb: "Noise-reducing headphones built for deep work blocks.",
    specs: ["Noise reducing", "Soft cushions", "30 hr battery"],
  },
  {
    id: 7,
    name: "Shelf Monitor Stand",
    category: "Stands",
    price: 52,
    color: "Oak",
    material: "Wood",
    rating: 4,
    stock: true,
    tag: "hidden storage",
    tone: "oak",
    shape: "monitor",
    blurb: "Raises your monitor and creates a clean shelf underneath.",
    specs: ["Raises 4.5 in", "Shelf storage", "Non-slip feet"],
  },
  {
    id: 8,
    name: "Tether Cable Kit",
    category: "Organizers",
    price: 18,
    color: "White",
    material: "Silicone",
    rating: 3,
    stock: true,
    tag: "under $20",
    tone: "cream",
    shape: "cables",
    blurb: "Reusable clips and ties for hiding charging chaos.",
    specs: ["12-piece kit", "Reusable ties", "Desk clips"],
  },
  {
    id: 9,
    name: "Orbit Mouse Pad",
    category: "Mats",
    price: 22,
    color: "Black",
    material: "Vegan leather",
    rating: 4,
    stock: true,
    tag: "compact",
    tone: "ink",
    shape: "pad",
    blurb: "Rounded mouse pad for small desks and precise cursor movement.",
    specs: ["Rounded edges", "Non-slip base", "Easy clean"],
  },
];

const blankFilters = {
  query: "",
  category: "All",
  color: "All",
  material: "All",
  maxPrice: 130,
  stockOnly: false,
};
const money = (n) => `$${n.toFixed(2).replace(".00", "")}`;

function App() {
  const [page, setPage] = useState("home");
  const [filters, setFilters] = useState(blankFilters);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    card: "",
    exp: "",
    zip: "",
  });
  const [touched, setTouched] = useState({});
  const [surveySent, setSurveySent] = useState(false);

  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const colors = ["All", ...new Set(products.map((p) => p.color))];
  const materials = ["All", ...new Set(products.map((p) => p.material))];
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(filters.query.toLowerCase()) &&
          (filters.category === "All" || p.category === filters.category) &&
          (filters.color === "All" || p.color === filters.color) &&
          (filters.material === "All" || p.material === filters.material) &&
          p.price <= Number(filters.maxPrice) &&
          (!filters.stockOnly || p.stock),
      ),
    [filters],
  );

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 6;
  const total = subtotal + shipping;

  function addToCart(product) {
    if (!product.stock) return;

    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);

      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });

    setSelectedProduct(null);
  }
  function updateQty(id, qty) {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, qty) } : item,
      ),
    );
  }
  function removeItem(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }
  function placeOrder() {
    setStep(4);
    setCart([]);
  }
  function finishFeedback() {
    setStep(1);
    setForm({
      name: "",
      email: "",
      address: "",
      city: "",
      card: "",
      exp: "",
      zip: "",
    });
    setTouched({});
    setPage("survey");
  }

  return (
    <div className="site">
      <header className="topbar">
        <button className="wordmark" onClick={() => setPage("home")}>
          <span></span>Stillwork
        </button>
        <nav>
          {["home", "shop", "survey"].map((key) => (
            <button
              key={key}
              className={page === key ? "active" : ""}
              onClick={() => setPage(key)}
            >
              {key === "survey" ? "Feedback" : key}
            </button>
          ))}
          <button
            className={`bag ${page === "cart" ? "active" : ""}`}
            onClick={() => setPage("cart")}
          >
            <ShoppingBag size={18} />
            {cartCount}
          </button>
        </nav>
      </header>

      {page === "home" && <Home setPage={setPage} />}
      {page === "shop" && (
        <Shop
          filters={filters}
          setFilters={setFilters}
          products={filtered}
          cart={cart}
          addToCart={addToCart}
          updateQty={updateQty}
          removeItem={removeItem}
          setSelectedProduct={setSelectedProduct}
          categories={categories}
          colors={colors}
          materials={materials}
        />
      )}
      {page === "cart" && (
        <Cart
          cart={cart}
          setPage={setPage}
          updateQty={updateQty}
          removeItem={removeItem}
          subtotal={subtotal}
          shipping={shipping}
          total={total}
        />
      )}
      {page === "checkout" && (
        <Checkout
          step={step}
          setStep={setStep}
          form={form}
          setForm={setForm}
          touched={touched}
          setTouched={setTouched}
          cart={cart}
          subtotal={subtotal}
          shipping={shipping}
          total={total}
          placeOrder={placeOrder}
          finishFeedback={finishFeedback}
        />
      )}
      {page === "survey" && (
        <Survey
          surveySent={surveySent}
          setSurveySent={setSurveySent}
          setPage={setPage}
        />
      )}
      {selectedProduct && (
        <QuickView
          product={selectedProduct}
          close={() => setSelectedProduct(null)}
          addToCart={addToCart}
          cartItem={cart.find((item) => item.id === selectedProduct.id)}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      )}

      <footer className="footer">
        <b>Stillwork</b>
        <span>Objects for quieter work.</span>
        <span>Independent tools for sharper focus.</span>
      </footer>
    </div>
  );
}

function Home({ setPage }) {
  return (
    <main className="home">
      <section className="studio-hero">
        <div className="hero-copy">
          <p className="kicker">
            <Sparkles size={16} /> Objects for quieter work
          </p>
          <h1>Make work feel quieter before it even starts.</h1>
          <p className="lede">
            A curated shop for students and remote workers who want fewer
            distractions, better posture, and a setup that actually feels calm.
          </p>
          <div className="hero-actions">
            <button className="cta" onClick={() => setPage("shop")}>
              Start shopping <ArrowRight size={18} />
            </button>
            <button className="ghost" onClick={() => setPage("survey")}>
              Share feedback
            </button>
          </div>
        </div>
        <div
          className="desk-scene"
          aria-label="Stylized workspace illustration"
        >
          <div className="sun-card">
            <b>15%</b>
            <span>desk lighting</span>
          </div>
          <div className="monitor"></div>
          <div className="standline"></div>
          <div className="lamp-arm"></div>
          <div className="lamp-head"></div>
          <div className="mat-block"></div>
          <div className="keyboard-block"></div>
          <div className="plant">
            <i></i>
            <i></i>
            <i></i>
          </div>
        </div>
      </section>
      <section className="design-strip">
        <article>
          <span>01</span>
          <h3>Browse with intent</h3>
          <p>
            Filters are visible, labeled, and designed as part of the shopping
            experience.
          </p>
        </article>
        <article>
          <span>02</span>
          <h3>Check out without friction</h3>
          <p>
            Each step tells you where you are, what is done, and what comes
            next.
          </p>
        </article>
        <article>
          <span>03</span>
          <h3>Stay oriented</h3>
          <p>
            Copy uses action, information, and connection without overwhelming
            the user.
          </p>
        </article>
      </section>
    </main>
  );
}

function Shop({
  filters,
  setFilters,
  products,
  cart,
  addToCart,
  updateQty,
  removeItem,
  setSelectedProduct,
  categories,
  colors,
  materials,
}) {
  const activeCount = [
    filters.category !== "All",
    filters.color !== "All",
    filters.material !== "All",
    filters.stockOnly,
    filters.query,
    filters.maxPrice < 130,
  ].filter(Boolean).length;
  return (
    <main className="shop-page">
      <section className="shop-intro">
        <div>
          <p className="kicker">Stillwork collection</p>
          <h1>Choose tools by how you focus.</h1>
        </div>
        <p>
          Use facets to explore by role, material, color, budget, and
          availability. The product list updates immediately so there is no
          guessing.
        </p>
      </section>
      <div className="commerce-shell">
        <aside className="filter-rail">
          <div className="filter-title">
            <span>{activeCount}</span>
            <h2>Active refinements</h2>
          </div>
          <label className="searchbox">
            <Search size={17} />
            <input
              value={filters.query}
              onChange={(e) =>
                setFilters({ ...filters, query: e.target.value })
              }
              placeholder="Search lamp, mat, stand..."
            />
          </label>
          <FilterChips
            title="Category"
            options={categories}
            value={filters.category}
            onChange={(v) => setFilters({ ...filters, category: v })}
          />
          <FilterChips
            title="Color"
            options={colors}
            value={filters.color}
            onChange={(v) => setFilters({ ...filters, color: v })}
          />
          <FilterChips
            title="Material"
            options={materials}
            value={filters.material}
            onChange={(v) => setFilters({ ...filters, material: v })}
          />
          <label className="range-label">
            <span>Budget ceiling</span>
            <b>{money(Number(filters.maxPrice))}</b>
            <input
              type="range"
              min="18"
              max="130"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
            />
          </label>
          <label className="switch">
            <input
              type="checkbox"
              checked={filters.stockOnly}
              onChange={(e) =>
                setFilters({ ...filters, stockOnly: e.target.checked })
              }
            />
            <span></span>In stock only
          </label>
          <button className="reset" onClick={() => setFilters(blankFilters)}>
            Clear all filters
          </button>
        </aside>
        <section className="catalogue">
          <div className="catalogue-bar">
            <b>{products.length} matching products</b>
            <span>Sorted by focus value</span>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                cartItem={cart.find((item) => item.id === product.id)}
                addToCart={addToCart}
                updateQty={updateQty}
                removeItem={removeItem}
                open={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function FilterChips({ title, options, value, onChange }) {
  return (
    <div className="filter-block">
      <h3>{title}</h3>
      <div className="chips">
        {options.map((option) => (
          <button
            key={option}
            className={value === option ? "selected" : ""}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  product,
  cartItem,
  addToCart,
  updateQty,
  removeItem,
  open,
}) {
  return (
    <article className={`product-card tone-${product.tone}`}>
      <button
        className="art"
        onClick={open}
        aria-label={`View details for ${product.name}`}
      >
        <ProductArt product={product} />
      </button>

      <div className="product-info">
        <span className="tag">{product.tag}</span>
        <h3>{product.name}</h3>
        <p>{product.blurb}</p>
        <div className="stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < product.rating ? "currentColor" : "none"}
            />
          ))}
        </div>
      </div>

      <div className="buy-line">
        <b>{money(product.price)}</b>
        <ProductActions
          product={product}
          cartItem={cartItem}
          addToCart={addToCart}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      </div>
    </article>
  );
}

function ProductActions({ product, cartItem, addToCart, updateQty, removeItem }) {
  if (!product.stock) {
    return (
      <button disabled className="add-button">
        Waitlist
      </button>
    );
  }

  if (!cartItem) {
    return (
      <button className="add-button" onClick={() => addToCart(product)}>
        Add
      </button>
    );
  }

  return (
    <div className="inline-cart-controls" aria-label={`${product.name} quantity`}>
      <button
        type="button"
        aria-label={`Decrease ${product.name} quantity`}
        onClick={() =>
          cartItem.qty === 1
            ? removeItem(product.id)
            : updateQty(product.id, cartItem.qty - 1)
        }
      >
        <Minus size={14} />
      </button>
      <strong>{cartItem.qty}</strong>
      <button
        type="button"
        aria-label={`Increase ${product.name} quantity`}
        onClick={() => updateQty(product.id, cartItem.qty + 1)}
      >
        <Plus size={14} />
      </button>
      <button
        type="button"
        className="inline-remove"
        onClick={() => removeItem(product.id)}
      >
        Remove
      </button>
    </div>
  );
}

function ProductArt({ product }) {
  return (
    <div className={`product-art ${product.shape}`}>
      <i></i>
      <i></i>
      <i></i>
      <span></span>
    </div>
  );
}

function QuickView({
  product,
  close,
  addToCart,
  cartItem,
  updateQty,
  removeItem,
}) {
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <section className={`quickview tone-${product.tone}`}>
        <button className="close" onClick={close}>
          <X size={18} />
        </button>
        <div className="quick-art">
          <ProductArt product={product} />
        </div>
        <div>
          <p className="kicker">{product.category}</p>
          <h2>{product.name}</h2>
          <p>{product.blurb}</p>
          <ul>
            {product.specs.map((s) => (
              <li key={s}>
                <Check size={16} />
                {s}
              </li>
            ))}
          </ul>
          <div className="quick-buy">
            <b>{money(product.price)}</b>
            <button
              className="cta"
              disabled={!product.stock}
              onClick={() => addToCart(product)}
            >
              {product.stock ? "Add to cart" : "Join waitlist"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Cart({
  cart,
  setPage,
  updateQty,
  removeItem,
  subtotal,
  shipping,
  total,
}) {
  return (
    <main className="cart-page">
      <section className="cart-list">
        <p className="kicker">Review setup</p>
        <h1>Your Stillwork kit</h1>
        {cart.length === 0 ? (
          <div className="empty">
            <h2>Your cart is empty.</h2>
            <p>
              Start with one useful object: better light, a raised screen, or
              fewer cables.
            </p>
            <button className="cta" onClick={() => setPage("shop")}>
              Browse products
            </button>
          </div>
        ) : (
          cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className={`mini tone-${item.tone}`}>
                <ProductArt product={item} />
              </div>
              <div>
                <h3>{item.name}</h3>
                <p>
                  {money(item.price)} each · {item.color} · {item.material}
                </p>
              </div>
              <div className="qty">
                <button onClick={() => updateQty(item.id, item.qty - 1)}>
                  <Minus size={15} />
                </button>
                <b>{item.qty}</b>
                <button onClick={() => updateQty(item.id, item.qty + 1)}>
                  <Plus size={15} />
                </button>
              </div>
              <button className="remove" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </article>
          ))
        )}
      </section>
      <OrderCard
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        disabled={cart.length === 0}
        action={() => setPage("checkout")}
      />
    </main>
  );
}

function OrderCard({ subtotal, shipping, total, disabled, action }) {
  return (
    <aside className="order-card">
      <h2>Order summary</h2>
      <p>
        <span>Subtotal</span>
        <b>{money(subtotal)}</b>
      </p>
      <p>
        <span>Shipping</span>
        <b>{shipping === 0 ? "Free" : money(shipping)}</b>
      </p>
      <p className="grand">
        <span>Total</span>
        <b>{money(total)}</b>
      </p>
      <div className="note">
        <CheckCircle2 size={18} />
        Free shipping over $75
      </div>
      <button className="cta" disabled={disabled} onClick={action}>
        Continue to checkout
      </button>
    </aside>
  );
}

function Checkout({
  step,
  setStep,
  form,
  setForm,
  touched,
  setTouched,
  cart,
  subtotal,
  shipping,
  total,
  placeOrder,
  finishFeedback,
}) {
  const needs = {
    name: "Full name is required.",
    email: "Use an email with @.",
    address: "Delivery address is required.",
    city: "City is required.",
    card: "Enter at least 4 demo digits.",
    exp: "Expiration is required.",
    zip: "ZIP is required.",
  };
  const validInfo =
    form.name && form.email.includes("@") && form.address && form.city;
  const validPay = form.card.length >= 4 && form.exp && form.zip;
  function field(key, label, type = "text") {
    const show = touched[key] && !form[key];
    const emailBad =
      key === "email" &&
      touched.email &&
      form.email &&
      !form.email.includes("@");
    return (
      <label className={show || emailBad ? "field error" : "field"}>
        {label}
        <input
          type={type}
          value={form[key]}
          onBlur={() => setTouched({ ...touched, [key]: true })}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        />
        {(show || emailBad) && (
          <small>{emailBad ? needs.email : needs[key]}</small>
        )}
      </label>
    );
  }
  return (
    <main className="checkout-page">
      <section className="checkout-main">
        <p className="kicker">Secure checkout</p>
        <h1>Finish your Stillwork order.</h1>
        <div className="stepper">
          {["Information", "Payment", "Review", "Done"].map((label, i) => (
            <button
              key={label}
              className={
                step === i + 1 ? "current" : step > i + 1 ? "complete" : ""
              }
            >
              <span>{step > i + 1 ? "✓" : i + 1}</span>
              {label}
            </button>
          ))}
        </div>
        {step === 1 && (
          <div className="checkout-panel">
            <h2>Contact and delivery</h2>
            <div className="field-grid">
              {field("name", "Full name")}
              {field("email", "Email", "email")}
              {field("address", "Delivery address")}
              {field("city", "City")}
            </div>
            <button
              className="cta"
              disabled={!validInfo}
              onClick={() => setStep(2)}
            >
              Next: payment
            </button>
          </div>
        )}
        {step === 2 && (
          <div className="checkout-panel">
            <h2>Demo payment</h2>
            <p>
              This class prototype never processes real payment information. Any
              demo values work.
            </p>
            <div className="field-grid">
              {field("card", "Demo card digits")}
              {field("exp", "Expiration")}
              {field("zip", "Billing ZIP")}
            </div>
            <button className="ghost" onClick={() => setStep(1)}>
              Back
            </button>
            <button
              className="cta"
              disabled={!validPay}
              onClick={() => setStep(3)}
            >
              Review order
            </button>
          </div>
        )}
        {step === 3 && (
          <div className="checkout-panel">
            <h2>Review before placing</h2>
            {cart.map((item) => (
              <p className="review-row" key={item.id}>
                <span>
                  {item.qty} × {item.name}
                </span>
                <b>{money(item.price * item.qty)}</b>
              </p>
            ))}
            <button className="ghost" onClick={() => setStep(2)}>
              Back
            </button>
            <button className="cta" onClick={placeOrder}>
              Place order
            </button>
          </div>
        )}
        {step === 4 && (
          <div className="confirmation">
            <CheckCircle2 size={54} />
            <h2>Order confirmed</h2>
            <p>
              Thanks, {form.name || "shopper"}. The cart has been cleared and
              the system is ready for feedback.
            </p>
            <button className="cta" onClick={finishFeedback}>
              Share feedback
            </button>
          </div>
        )}
      </section>
      <OrderCard
        subtotal={subtotal}
        shipping={shipping}
        total={total}
        disabled={true}
        action={() => {}}
      />
    </main>
  );
}

function Survey({ surveySent, setSurveySent, setPage }) {
  return (
    <main className="survey-page">
      <section className="survey-card">
        <p className="kicker">Post-purchase feedback</p>
        {surveySent ? (
          <>
            <CheckCircle2 size={52} />
            <h1>Thanks for helping shape Stillwork.</h1>
            <p>
              Your response would help the team refine product filters, checkout
              wording, and overall ease of use.
            </p>
            <button className="cta" onClick={() => setPage("shop")}>
              Return to shop
            </button>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSurveySent(true);
            }}
          >
            <h1>How did the Stillwork experience feel?</h1>
            <div className="rating-row">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n}>
                  <input name="rating" type="radio" required />
                  <span>{n}</span>
                </label>
              ))}
            </div>
            <label className="field">
              What should we improve?
              <textarea placeholder="Example: filters, checkout wording, product details..." />
            </label>
            <label className="switch">
              <input type="checkbox" />
              <span></span>I would recommend Stillwork to a friend.
            </label>
            <button className="cta">Submit feedback</button>
          </form>
        )}
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
