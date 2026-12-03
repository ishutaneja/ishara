import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Rosewood Handmade Bag",
    category: "Handmade Bags",
    price: "$89",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Pearl Charm Keychain",
    category: "Keychains",
    price: "$28",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Golden Petal Ring",
    category: "Rings",
    price: "$45",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Moonlight Necklace",
    category: "Necklaces",
    price: "$68",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Rose Gold Bracelet",
    category: "Bracelets",
    price: "$52",
    image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Celebration Gift Hamper",
    category: "Gift Hampers",
    price: "$110",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Floral Mini Tote",
    category: "Handmade Bags",
    price: "$76",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Crystal Flower Keychain",
    category: "Keychains",
    price: "$32",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = [
  "All Products",
  "Handmade Bags",
  "Keychains",
  "Rings",
  "Necklaces",
  "Bracelets",
  "Gift Hampers",
];

export default function Shop() {
  return (
    <main className="shop-page">
      <header className="header">
        <Link className="brand" href="/">
          <span className="brand-mark">I</span>
          <span>ISHARA</span>
        </Link>

        <nav className="nav">
          <Link href="/">New In</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/#gift">Gifts</Link>
          <Link href="/#story">Our Story</Link>
        </nav>

        <div className="actions">
          <button aria-label="Search" className="icon-button">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/></svg>
          </button>
          <button aria-label="Shopping bag" className="bag-button">
            <svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>
            <span>0</span>
          </button>
        </div>
      </header>

      <section className="shop-heading">
        <p className="eyebrow">THE ISHARA COLLECTION</p>
        <h1>Shop beautiful little things</h1>
      </section>

      <section className="shop-layout">
        <aside className="shop-sidebar">
          <h2>Categories</h2>
          {categories.map((category) => (
            <a href="#shop-products" key={category}>
              {category}
              <span>{category === "All Products" ? products.length : 1}</span>
            </a>
          ))}
        </aside>

        <div id="shop-products" className="shop-products">
          <div className="shop-toolbar">
            <p>{products.length} products</p>
            <button>Sort: Featured <span>⌄</span></button>
          </div>

          <div className="shop-grid">
            {products.map((product, index) => (
              <article className="shop-product" key={product.name}>
                <div className="shop-product-image">
                  <Image src={product.image} alt={product.name} fill unoptimized />
                  {index < 2 && <span className="best-seller">New</span>}
                  <button aria-label={`Add ${product.name} to bag`} className="add-button">+</button>
                </div>
                <p className="shop-category">{product.category}</p>
                <div className="shop-product-info">
                  <h2>{product.name}</h2>
                  <p>{product.price}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="story">
        <Link className="footer-brand" href="/">ISHARA</Link>
        <p>Luxury for the everyday.</p>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </main>
  );
}
