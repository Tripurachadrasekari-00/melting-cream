const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const products = [
  { id: 1, title: 'Strawberry Delight', price: 149, badge: 'Popular', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900' },
  { id: 2, title: 'Chocolate Dream', price: 169, badge: 'New', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=900' },
  { id: 3, title: 'Vanilla Scoop', price: 129, badge: 'Special', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=900' },
  { id: 4, title: 'Mango Ice Cream', price: 159, badge: 'Sale', image: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=900' }
];

const reviews = [
  { id: 1, rating: 5, text: 'Very creamy and tasty.' },
  { id: 2, rating: 5, text: 'Looks beautiful and flavors are amazing.' },
  { id: 3, rating: 5, text: 'Perfect mini project website.' }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

// Serve static files (index.html, CSS, images)
app.use(express.static(path.join(__dirname)));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
