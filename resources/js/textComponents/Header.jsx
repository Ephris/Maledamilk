import React from 'react';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a href="/" className="brand">
          <img src="/images/logo.png" alt="Logo" className="logo" />
        </a>
        <nav className="main-nav">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/products">Products</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
