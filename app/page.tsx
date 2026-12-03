import Image from "next/image";
import Link from "next/link";

const products = [
	{
		name: "Rosewood Handmade Bag",
		price: "$89",
		image:
			"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",
	},
	{
		name: "Pearl Charm Keychain",
		price: "$28",
		image:
			"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
	},
	{
		name: "Golden Petal Necklace",
		price: "$68",
		image:
			"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85",
	},
];

export default function Home() {
	return (
		<main>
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
						<svg viewBox="0 0 24 24">
							<circle cx="11" cy="11" r="6" />
							<path d="m16 16 5 5" />
						</svg>
					</button>
					<button aria-label="Shopping bag" className="bag-button">
						<svg viewBox="0 0 24 24">
							<path d="M5 8h14l-1 13H6L5 8Z" />
							<path d="M9 9V6a3 3 0 0 1 6 0v3" />
						</svg>
						<span>0</span>
					</button>
				</div>
			</header>

			<section className="hero">
				<div className="hero-copy">
					<p className="eyebrow">HANDMADE WITH LOVE</p>
					<h1>
						Little luxuries,
						<br />
						<em>beautifully yours.</em>
					</h1>
					<p className="hero-text">
						Handmade bags, elegant jewellery and thoughtful gifts designed to make
						every day feel special.
					</p>
					<div className="hero-links">
						<Link className="primary-button" href="/shop">
							Shop the collection
						</Link>
						<a className="text-link" href="#story">
							Discover our story
						</a>
					</div>
				</div>

				<div
					className="hero-image"
					role="img"
					aria-label="Handmade luxury handbag"
				>
					<div className="hero-badge">
						<span>New</span>
						<strong>Collection</strong>
					</div>
				</div>
			</section>

			<section className="category-row" id="new">
				<Link href="/shop" className="category-card">
					<span className="category-number">01</span>
					<div>
						<p>Made by hand</p>
						<h2>Handmade Bags</h2>
					</div>
					<span className="arrow">→</span>
				</Link>
				<Link href="/shop" className="category-card">
					<span className="category-number">02</span>
					<div>
						<p>Jewellery collection</p>
						<h2>Rings & Necklaces</h2>
					</div>
					<span className="arrow">→</span>
				</Link>
				<Link href="/shop" className="category-card">
					<span className="category-number">03</span>
					<div>
						<p>Wrapped with care</p>
						<h2>Gift Hampers</h2>
					</div>
					<span className="arrow">→</span>
				</Link>
			</section>

			<section className="products-section" id="shop">
				<div className="section-heading">
					<div>
						<p className="eyebrow">MOST LOVED</p>
						<h2>Discover our favourites</h2>
					</div>
					<Link className="text-link" href="/shop">
						View all products
					</Link>
				</div>

				<div className="product-grid">
					{products.map((product, index) => (
						<article className="product-card" key={product.name}>
							<div className="product-image">
								<Image
									src={product.image}
									alt={product.name}
									fill
									unoptimized
								/>
								{index === 0 && (
									<span className="best-seller">Bestseller</span>
								)}
								<button
									aria-label={`Add ${product.name} to bag`}
									className="add-button"
								>
									+
								</button>
							</div>
							<div className="product-info">
								<h3>{product.name}</h3>
								<p>{product.price}</p>
							</div>
						</article>
					))}
				</div>
			</section>

			<section className="gift-section" id="gift">
				<div className="gift-image">
					<div className="gift-label">Gift with love</div>
				</div>
				<div className="gift-copy">
					<p className="eyebrow">SPECIAL MOMENTS</p>
					<h2>
						A gift as lovely
						<br />
						as they are.
					</h2>
					<p>
						Beautiful bags, jewellery and accessories, wrapped with care and ready
						to make someone smile.
					</p>
					<Link className="primary-button" href="/shop">
						Explore gift hampers
					</Link>
				</div>
			</section>

			<footer id="story">
				<Link className="footer-brand" href="/">
					ISHARA
				</Link>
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
