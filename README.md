# HiVision Online Academy

A modern, responsive online learning platform featuring three core programs:
- **Learn Programming** - Master coding skills from beginner to advanced
- **Learn Igbo** - Connect with heritage through language learning
- **Individual Learning Program** - Specialized one-on-one instruction for children with unique learning needs

## Features

### 🎨 Design
- Clean, modern interface inspired by Khan Academy
- Fully responsive design for all devices
- Smooth animations and transitions
- Professional color scheme with green primary color (#14bf96)

### 💰 Pricing & Currency
- **USD/Naira Currency Toggle** - Easily switch between currencies
- **Programming Course**: $20/month (₦32,000/month)
- **Igbo Course**: $16/month (₦25,000/month)
- **Individual Learning Program**: $65/month (₦104,000/month)

### 📅 Booking System
- Integration with Google Calendar Appointment Scheduler
- **Programming Course**: Active booking link
- **Igbo & Individual Learning**: Placeholder for future booking links

### 🖼️ Images
- All images sourced from Unsplash (open source)
- High-quality, professional imagery

## File Structure

```
hivision-academy/
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Currency toggle and interactions
└── README.md          # This file
```

## How to Use

1. **Open the Website**: Simply open `index.html` in any modern web browser
2. **Switch Currency**: Click the currency toggle button in the header to switch between USD and NGN
3. **Book a Session**: Click "Book a Session" on the Programming course to access Google Calendar booking
4. **Add More Booking Links**: When ready, update the disabled buttons in `index.html`:
   - Find the "Coming Soon" buttons
   - Replace with: `<a href="YOUR_BOOKING_LINK" target="_blank" class="book-button">Book a Session</a>`
   - Remove the "coming-soon-note" paragraph

## Customization

### Adding New Booking Links
To add booking links for Igbo and Individual Learning courses:

1. Open `index.html`
2. Find the course card for Igbo or Individual Learning
3. Replace this:
   ```html
   <button class="book-button book-button-disabled" disabled>Coming Soon</button>
   <p class="coming-soon-note">Booking link will be available soon</p>
   ```
   
   With this:
   ```html
   <a href="YOUR_GOOGLE_CALENDAR_LINK" target="_blank" class="book-button">Book a Session</a>
   ```

### Updating Prices
Prices are set in the HTML. To change them:
- USD prices: Look for `<span class="price usd-price">$XX</span>`
- NGN prices: Look for `<span class="price ngn-price" style="display: none;">₦XX,XXX</span>`

### Changing Images
Images are from Unsplash. To change them, replace the `src` URL in the `<img>` tags with new Unsplash URLs or your own images.

## Browser Compatibility
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

## Next Steps
1. ✅ Programming booking link active
2. ⏳ Add Igbo course booking link
3. ⏳ Add Individual Learning Program booking link
4. ⏳ Optional: Add contact form
5. ⏳ Optional: Add testimonials section
6. ⏳ Optional: Deploy to hosting platform

## Technologies Used
- HTML5
- CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript
- Google Fonts (Lato)
- Unsplash for images
- Google Calendar Appointment Scheduler

---

**Created for HiVision Online Academy - Empowering learners worldwide** 🎓
