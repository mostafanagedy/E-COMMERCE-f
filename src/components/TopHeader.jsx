import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faEnvelope,
  faHeart,
  faPhone,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { Container, Dropdown } from "react-bootstrap";

const TopHeader = () => {
  return (
    <div className="top-header">
      <Container className="top-header__inner">
        <div className="top-header__contact">
          <a href="mailto:mhhasanul@gmail.com" className="top-header__link">
            <FontAwesomeIcon icon={faEnvelope} className="top-header__svg" />
            <span>Hekto.market@gmail.com</span>
          </a>
          <a href="tel:1234567890" className="top-header__link">
            <FontAwesomeIcon
              icon={faPhone}
              className="top-header__svg top-header__svg--accent"
            />
            <span>(+20)1015887140</span>
          </a>
        </div>

        <div className="top-header__actions">
          <Dropdown align="end">
            <Dropdown.Toggle
              className="top-header__dropdown-trigger"
              variant="link"
              id="language-dropdown"
            >
              English
            </Dropdown.Toggle>
            <Dropdown.Menu className="top-header__menu">
              <Dropdown.Item active>English</Dropdown.Item>
              <Dropdown.Item>Arabic</Dropdown.Item>
              <Dropdown.Item>French</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <Dropdown align="end">
            <Dropdown.Toggle
              className="top-header__dropdown-trigger"
              variant="link"
              id="currency-dropdown"
            >
              EGP
            </Dropdown.Toggle>
            <Dropdown.Menu className="top-header__menu">
              <Dropdown.Item active>EGP</Dropdown.Item>
              <Dropdown.Item>EUR</Dropdown.Item>
              <Dropdown.Item>USD</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>

          <a href="#" className="top-header__action-link">
            <span>Login</span>
            <FontAwesomeIcon
              icon={faUser}
              className="top-header__svg top-header__svg--user"
            />
          </a>
          <a href="#" className="top-header__action-link">
            <span>Wishlist</span>
            <FontAwesomeIcon
              icon={faHeart}
              className="top-header__svg top-header__svg--heart"
            />
          </a>
          <button type="button" className="top-header__cart" aria-label="Cart">
            <FontAwesomeIcon icon={faCartShopping} className="top-header__svg" />
          </button>
        </div>
      </Container>
    </div>
  );
};

export default TopHeader;
