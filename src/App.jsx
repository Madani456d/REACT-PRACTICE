import React from 'react';
import Header from './components/Header.jsx';
import MenuCard from './components/MenuCard.jsx';
import Footer from './components/Footer.jsx';
import { menuItems } from './data/menuData.jsx';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header 
        title="Gourmet Haven" 
        subtitle="Explore our exquisite selection of delicious dishes." 
      />
      
      <main className="menu-grid">
        {menuItems.map((item) => (
          <MenuCard 
            key={item.id}
            name={item.name}
            description={item.description}
            price={item.price}
            category={item.category}
            image={item.image}
          />
        ))}
      </main>

      <Footer restaurantName="Gourmet Haven Restaurant" year={2026} />
    </div>
  );
}

export default App;