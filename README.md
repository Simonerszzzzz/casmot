# SLIDE PH - Premium Footwear Webstore

A modern, professional webstore for **SLIDE PH** featuring a sleek black and white theme.

## Features

✨ **Modern Design**
- Clean black and white theme
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions

🛍️ **E-Commerce Functionality**
- Product catalog with 8 featured items
- Product filtering by category (Slides, Sandals, Sneakers)
- Shopping cart with add/remove/quantity controls
- Real-time cart counter
- Cart persistence using Local Storage

📱 **Responsive Layout**
- Mobile-first design
- Adapts seamlessly to all screen sizes
- Touch-friendly interface

🎯 **Sections**
- **Navigation Bar** - Sticky header with cart icon
- **Hero Section** - Eye-catching banner
- **Products** - Filterable product grid
- **About** - Company information and features
- **Contact** - Contact form and information
- **Footer** - Copyright and branding

## File Structure

```
index.html    - Main HTML structure
styles.css    - Complete styling and responsive design
script.js     - JavaScript functionality (cart, filtering, etc.)
README.md     - This file
```

## How to Use

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Browse products, filter by category, and add items to cart
4. Click the cart icon to view your shopping cart
5. Adjust quantities or remove items as needed
6. Proceed to checkout when ready

## Products Included

1. Classic Black Slide - ₱899
2. White Comfort Slide - ₱899
3. Black & White Sandal - ₱1,299
4. Minimalist Black Sandal - ₱1,199
5. Black Sneaker Pro - ₱2,499
6. White Sneaker Plus - ₱2,499
7. Monochrome Lifestyle Shoe - ₱2,799
8. Urban Black Sandal - ₱1,099

## Customization

### Change Logo/Branding
Edit the `<h1>` in the navbar section of `index.html`

### Modify Colors
Update color values in `styles.css`:
- Black: `#000`
- White: `#fff`
- Gray accents: `#f9f9f9`, `#333`

### Add More Products
Add product objects to the `products` array in `script.js`:

```javascript
{
    id: 9,
    name: 'Product Name',
    category: 'slides', // or 'sandals', 'sneakers'
    price: 999,
    emoji: '🎨',
    description: 'Product description'
}
```

### Update Contact Information
Edit contact details in the Contact section of `index.html`

## Browser Compatibility

- Chrome ✓
- Firefox ✓
- Safari ✓
- Edge ✓
- Mobile browsers ✓

## Features Not Yet Implemented

- Payment gateway integration
- User authentication/accounts
- Product reviews
- Inventory management
- Email notifications
- Analytics

These can be added in future updates.

## License

© 2024 SLIDE PH. All rights reserved.
