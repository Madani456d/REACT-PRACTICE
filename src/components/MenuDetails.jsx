import React from 'react';
import PropTypes from 'prop-types';

function MenuDetails({ description, category }) {
  return (
    <div className="menu-details">
      <span className="category-badge">{category}</span>
      <p className="description">{description}</p>
    </div>
  );
}

MenuDetails.propTypes = {
  description: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
};

export default MenuDetails;