# HiVision Online Academy - Complete Website Guide

## 📋 Overview
A comprehensive online learning platform featuring three core educational programs with integrated Google Calendar booking system.

---

## 🎯 Website Structure

### Pages Included:
1. **index.html** - Homepage with course overview
2. **about.html** - About Us page with mission, values, and story
3. **contact.html** - Contact form and contact information
4. **faq.html** - Frequently Asked Questions with search and filtering
5. **terms.html** - Terms of Service (includes refund and rescheduling policies)
6. **privacy.html** - Privacy Policy (comprehensive data protection information)

### Supporting Files:
- **styles.css** - Complete styling for all pages
- **script.js** - Interactive features (currency toggle, FAQ accordion, etc.)
- **README.md** - Technical documentation

---

## 💰 Pricing Structure

| Course | USD Price | Naira Price | Status |
|--------|-----------|-------------|--------|
| Programming | $20/month | ₦32,000/month | ✅ Booking Active |
| Learn Igbo | $16/month | ₦25,000/month | ⏳ Coming Soon |
| Individual Learning | $65/month | ₦104,000/month | ⏳ Coming Soon |

### Currency Toggle Feature:
- Users can switch between USD and NGN display
- Click the currency button in the header
- All prices update automatically

---

## 📅 Booking System

### Active Booking Link:
- **Programming Course**: https://calendar.app.google/yfmA8dzEUBNrsVaT6

### To Add New Booking Links:

1. Open the relevant HTML file (index.html)
2. Find the course card for Igbo or Individual Learning
3. Replace:
   ```html
   <button class="book-button book-button-disabled" disabled>Coming Soon</button>
   <p class="coming-soon-note">Booking link will be available soon</p>
   ```

   With:
   ```html
   <a href="YOUR_GOOGLE_CALENDAR_LINK" target="_blank" class="book-button">Book a Session</a>
   ```

---

## 📜 Key Policies Implemented

### Refund Policy (7-Day Full Refund):
✅ **Full refund** if canceled within 7 days of enrollment
- Clearly stated in Terms of Service (Section 5.1)
- Mentioned in FAQ
- Contact: info@hivisionacademy.com

### Missed Class Policy:
✅ **Rescheduling allowed** for missed classes
- Can reschedule to a later date before next class
- Requires 24 hours notice for best service
- Covered in Terms of Service (Section 6)
- Explained in FAQ

### Additional Policies:
- Automatic monthly renewal
- Pro-rated refunds (case by case)
- Class recording policy
- Student conduct guidelines
- Privacy and data protection

---

## 🎨 Design Features

### Khan Academy-Inspired Elements:
- ✅ Clean, modern interface
- ✅ Teal/green primary color (#14bf96)
- ✅ Professional typography (Lato font)
- ✅ Card-based course layout
- ✅ Smooth animations and transitions
- ✅ Responsive design (mobile, tablet, desktop)

### Color Scheme:
- **Primary**: #14bf96 (Teal Green)
- **Secondary**: #1c4980 (Deep Blue)
- **Accent**: #fa8415 (Orange)
- **Text**: #21242c (Dark Gray)
- **Background**: #f7f8fa (Light Gray)

### Images:
All images sourced from Unsplash (open source):
- Hero section: Students learning
- Programming: Code on screen
- Igbo: Language learning
- Individual Learning: One-on-one instruction
- About page: Collaborative learning

---

## ✨ Interactive Features

### 1. Currency Toggle
- Switch between USD and Naira
- Preserves user preference during session
- All prices update simultaneously

### 2. FAQ System
- **Search functionality**: Find questions by keyword
- **Category filtering**: General, Enrollment, Payment, Classes, Technical
- **Accordion interface**: Click to expand/collapse answers
- Smooth animations

### 3. Contact Form
- Form validation
- Success message on submission
- Multiple contact methods displayed
- Links to social media

### 4. Navigation
- Sticky header
- Active page highlighting
- Smooth scrolling for anchor links
- Mobile-responsive menu

### 5. Animations
- Scroll-triggered card animations
- Hover effects on buttons and cards
- Smooth transitions throughout

---

## 📱 Mobile Responsiveness

All pages are fully responsive with breakpoints at:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

Mobile optimizations:
- Stacked layouts for small screens
- Touch-friendly buttons
- Optimized font sizes
- Collapsible navigation (ready to implement)

---

## 🔧 How to Use

### 1. Launch the Website:
Simply open `index.html` in any modern web browser

### 2. Navigate Pages:
- Use the navigation menu at the top
- Click course "Book a Session" buttons
- Access legal pages from footer

### 3. Test Features:
- Toggle currency (USD ↔ NGN)
- Try FAQ search and filters
- Fill out contact form
- Test on mobile devices

---

## 📝 Customization Guide

### Update Prices:
1. Open `index.html`
2. Find course cards in the courses section
3. Update USD and NGN prices
4. Exchange rate can be adjusted in `script.js` (currently 1:1600)

### Change Colors:
1. Open `styles.css`
2. Modify `:root` CSS variables at the top
3. All colors update automatically

### Add New Course:
1. Copy existing course card in `index.html`
2. Update title, description, price, and features
3. Add booking link when ready

### Update Contact Information:
Replace placeholder contact details in:
- `contact.html`
- `terms.html`
- `privacy.html`
- Footer sections in all pages

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Add real booking links for Igbo and Individual Learning
- [ ] Replace placeholder email (info@hivisionacademy.com) with real email
- [ ] Update phone number (+1 234 567-8900)
- [ ] Add social media links
- [ ] Set up actual contact form backend
- [ ] Review and customize Terms of Service
- [ ] Review and customize Privacy Policy
- [ ] Test all links and navigation
- [ ] Test on multiple devices and browsers
- [ ] Optimize images for web
- [ ] Add Google Analytics (optional)
- [ ] Set up SSL certificate for security

---

## 📞 Support & Contact

### Placeholder Contact Information:
- **Email**: info@hivisionacademy.com
- **Privacy**: privacy@hivisionacademy.com
- **Phone**: +1 (234) 567-8900

*(Replace with actual contact information before launch)*

---

## 🎓 Course Details

### Programming Course ($20/month)
- Live interactive sessions
- Project-based learning
- Career guidance
- Certificate upon completion
- **Booking**: Active ✅

### Learn Igbo ($16/month - ₦25,000)
- Native speaker instructors
- Cultural immersion
- Speaking & writing practice
- Flexible scheduling
- **Booking**: Coming soon ⏳

### Individual Learning Program ($65/month)
- 1-on-1 personalized attention
- Customized learning plans
- Experienced special educators
- Progress tracking & reports
- **Booking**: Coming soon ⏳

---

## 🔒 Legal & Compliance

### Terms of Service Highlights:
- 7-day full refund guarantee
- Missed class rescheduling policy
- Monthly subscription with auto-renewal
- Student conduct guidelines
- Intellectual property protections

### Privacy Policy Highlights:
- GDPR and CCPA compliant structure
- Children's privacy protections
- Data security measures
- User rights (access, deletion, correction)
- Cookie usage transparency

---

## 🎯 Next Steps

### Immediate:
1. Add remaining booking links
2. Set up contact form backend
3. Update all placeholder contact info
4. Review legal documents with attorney

### Future Enhancements:
1. Student login/dashboard
2. Payment integration (Stripe, PayPal)
3. Progress tracking system
4. Certificate generation
5. Testimonials section
6. Blog for educational content
7. Course preview videos
8. Live chat support

---

## 📊 Browser Compatibility

Tested and compatible with:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎉 Launch Ready!

Your HiVision Online Academy website is complete and ready to customize with your specific details. All core functionality is implemented, including:

- ✅ 6 complete pages
- ✅ Full navigation system
- ✅ Currency toggle (USD/NGN)
- ✅ Google Calendar booking integration
- ✅ Interactive FAQ
- ✅ Contact form
- ✅ Terms of Service with refund policy
- ✅ Privacy Policy
- ✅ Mobile responsive design
- ✅ Khan Academy-inspired styling
- ✅ Professional and accessible

**Ready to empower learners worldwide!** 🚀

---

*Created: February 17, 2026*  
*Version: 1.0*
