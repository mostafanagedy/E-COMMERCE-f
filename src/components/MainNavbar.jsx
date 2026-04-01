import React from "react";
import { Navbar, Nav, Container, Form } from "react-bootstrap";

const MainNavbar = () => {
  return (
    <Navbar expand="lg" className="main-navbar" sticky="top">
      <Container className="main-navbar__inner">
        <Navbar.Brand href="#" className="main-navbar__brand">
          Hekto
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar-nav" className="main-navbar__toggle" />

        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="main-navbar__links me-auto">
            <Nav.Link href="#" className="is-active">
              Home
            </Nav.Link>
            <Nav.Link href="#">Pages</Nav.Link>
            <Nav.Link href="#">Products</Nav.Link>
            <Nav.Link href="#">Blog</Nav.Link>
            <Nav.Link href="#">Shop</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
          </Nav>

          <Form className="main-navbar__search" role="search">
            <Form.Control type="search" aria-label="Search products" />
            <button type="submit" aria-label="Search">
              Search
            </button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MainNavbar;
