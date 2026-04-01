import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faHeadset,
  faHeart,
  faMagnifyingGlass,
  faMedal,
  faShieldHalved,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { Container } from "react-bootstrap";

const featuredProducts = [
  {
    id: 1,
    name: "Cantilever chair",
    code: "Y523201",
    price: "$42.00",
    image: "/images/Featured%20product.png",
  },
  {
    id: 2,
    name: "Cantilever chair",
    code: "Y523201",
    price: "$42.00",
    image: "/images/Featured%20product-1.png",
    active: true,
  },
  {
    id: 3,
    name: "Cantilever chair",
    code: "Y523201",
    price: "$42.00",
    image: "/images/Component%203.png",
  },
  {
    id: 4,
    name: "Cantilever chair",
    code: "Y523201",
    price: "$42.00",
    image: "/images/Component%204.png",
  },
];

const latestProducts = [
  {
    id: 5,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/terracotta-chair.png",
  },
  {
    id: 6,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/Leatest%20product.png",
    badge: "Sale",
  },
  {
    id: 7,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/Featured%20product.png",
  },
  {
    id: 8,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/Component%2010.png",
  },
  {
    id: 9,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/Component%2011.png",
  },
  {
    id: 10,
    name: "Comfort Handy Craft",
    price: "$42.00",
    oldPrice: "$65.00",
    image: "/images/Component%2012.png",
  },
];

const offerItems = [
  {
    id: 1,
    title: "24/7 Support",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    icon: faTruckFast,
  },
  {
    id: 2,
    title: "24/7 Support",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    icon: faHeadset,
  },
  {
    id: 3,
    title: "24/7 Support",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    icon: faMedal,
  },
  {
    id: 4,
    title: "24/7 Support",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Massa purus gravida.",
    icon: faShieldHalved,
  },
];

const SectionTitle = ({ children }) => (
  <h2 className="shop-section__title">{children}</h2>
);

const FeaturedCard = ({ product }) => (
  <article className={`featured-card ${product.active ? "is-active" : ""}`}>
    <div className="featured-card__media">
      <div className="featured-card__actions">
        <button type="button" aria-label="Add to cart">
          <FontAwesomeIcon icon={faCartShopping} />
        </button>
        <button type="button" aria-label="View details">
          <FontAwesomeIcon icon={faHeart} />
        </button>
        <button type="button" aria-label="Search product">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
      <img src={product.image} alt={product.name} className="featured-card__image" />
      {product.active && <button className="featured-card__cta">View Details</button>}
    </div>

    <div className="featured-card__content">
      <h3>{product.name}</h3>
      <div className="featured-card__dots">
        <span />
        <span />
        <span />
      </div>
      <p>Code - {product.code}</p>
      <strong>{product.price}</strong>
    </div>
  </article>
);

const LatestCard = ({ product }) => (
  <article className="latest-card">
    <div className="latest-card__media">
      {product.badge && <span className="latest-card__badge">{product.badge}</span>}
      <div className="latest-card__actions">
        <button type="button" aria-label="Add to cart">
          <FontAwesomeIcon icon={faCartShopping} />
        </button>
        <button type="button" aria-label="Add to wishlist">
          <FontAwesomeIcon icon={faHeart} />
        </button>
        <button type="button" aria-label="Quick view">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
      <img src={product.image} alt={product.name} className="latest-card__image" />
    </div>

    <div className="latest-card__content">
      <h3>{product.name}</h3>
      <div className="latest-card__price">
        <strong>{product.price}</strong>
        <span>{product.oldPrice}</span>
      </div>
    </div>
  </article>
);

const OfferCard = ({ item }) => (
  <article className="offer-card">
    <div className="offer-card__icon">
      <FontAwesomeIcon icon={item.icon} />
    </div>
    <h3>{item.title}</h3>
    <p>{item.description}</p>
  </article>
);

const FeaturedAndLatest = () => {
  return (
    <section className="shop-sections">
      <Container>
        <SectionTitle>Featured Products</SectionTitle>

        <div className="featured-grid">
          {featuredProducts.map((product) => (
            <FeaturedCard key={product.id} product={product} />
          ))}
        </div>

        <div className="featured-slider-dots" aria-hidden="true">
          <span />
          <span className="is-active" />
          <span />
        </div>

        <SectionTitle>Leatest Products</SectionTitle>

        <div className="latest-tabs">
          <button type="button" className="is-active">
            New Arrival
          </button>
          <button type="button">Best Seller</button>
          <button type="button">Featured</button>
          <button type="button">Special Offer</button>
        </div>

        <div className="latest-grid">
          {latestProducts.map((product) => (
            <LatestCard key={product.id} product={product} />
          ))}
        </div>

        <SectionTitle>What Shopex Offer!</SectionTitle>

        <div className="offer-grid">
          {offerItems.map((item) => (
            <OfferCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedAndLatest;
