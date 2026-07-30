import React from 'react';
import PropTypes from 'prop-types';

function Footer({ restaurantName, year }) {
  return (
    <footer className="footer">
      <p>&copy; {year} {restaurantName}. All rights reserved.</p>
    </footer>
  );
}

Footer.propTypes = {
  restaurantName: PropTypes.string.isRequired,
  year: PropTypes.number.isRequired,
};

export default Footer;