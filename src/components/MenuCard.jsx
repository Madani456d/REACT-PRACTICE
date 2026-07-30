import React from 'react';
import PropTypes from 'prop-types';
import MenuDetails from './MenuDetails';

function MenuCard({ name, description, price, category, image }) {
  return (
    <div className="menu-card">
      <img src={image} alt={name} className="menu-image" />
      <div className="menu-info">
        <h3>{name}</h3>
        <MenuDetails description={description} category={category} />
        <div className="price-action">
          <span className="price">${price.toFixed(2)}</span>
          <button onClick={() => alert(`Added ${name} to order!`)}>Order Now</button>
        </div>
      </div>
    </div>
  );
}

MenuCard.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  category: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
};

export default MenuCard;