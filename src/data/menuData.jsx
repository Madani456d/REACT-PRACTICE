import pizzaImg from '../assets/pizza.jpg';
import burgerImg from '../assets/burger.jpg';
import saladImg from '../assets/salad.jpg';
import pastaImg from '../assets/pasta.jpg';
import sushiImg from '../assets/sushi.jpg';
import brownieImg from '../assets/brownie.jpg';

export const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Classic cheese, fresh tomatoes, and basil on a crisp crust.",
    price: 12.99,
    category: "Italian",
    image: pizzaImg,
  },
  {
    id: 2,
    name: "Cheeseburger",
    description: "Juicy beef patty with cheddar cheese, lettuce, and tomato.",
    price: 10.49,
    category: "Fast Food",
    image: burgerImg,
  },
  {
    id: 3,
    name: "Caesar Salad",
    description: "Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.",
    price: 8.99,
    category: "Salad",
    image: saladImg,
  },
  {
    id: 4,
    name: "Spaghetti Bolognese",
    description: "Traditional Italian pasta with a rich meat sauce and herbs.",
    price: 14.50,
    category: "Italian",
    image: pastaImg,
  },
  {
    id: 5,
    name: "Sushi Platter",
    description: "Assorted fresh nigiri and maki rolls served with soy and Wasabi.",
    price: 18.99,
    category: "Japanese",
    image: sushiImg,
  },
  {
    id: 6,
    name: "Chocolate Brownie",
    description: "Warm, rich chocolate brownie served with vanilla ice cream.",
    price: 6.99,
    category: "Dessert",
    image: brownieImg,
  },
];