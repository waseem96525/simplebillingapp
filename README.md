# Business Billing App

## 📊 Complete Billing Solution (Pure HTML/CSS/JavaScript)

A fully functional business billing application built with **zero dependencies** - just HTML, CSS, and JavaScript. No frameworks, no backend, no installation required!

## ✨ Features

### 📦 **Items Management**
- Add, edit, delete products
- Track stock levels
- Set purchase and sale prices
- Categorize items

### 👥 **Customer Management**
- Manage customer database
- Track customer balances
- Store contact information
- View customer history

### 🏭 **Supplier Management**
- Maintain supplier records
- Track payables
- Manage supplier contacts

### 🧾 **Sales Invoicing**
- Create professional invoices
- Multiple items per invoice
- Automatic stock updates
- GST calculation (18%)
- Print invoices

### 📥 **Purchase Invoicing**
- Record purchases
- Update stock automatically
- Track supplier payments
- GST support

### 📊 **Reports**
- **Sales Report**: Complete sales history
- **Purchase Report**: All purchases
- **Stock Report**: Current inventory levels and value
- **Profit & Loss**: Financial performance

### ⚙️ **Settings**
- Business information
- GST toggle
- Invoice customization
- Data export/import
- Backup & restore

## 🚀 How to Use

### Option 1: Direct Open
Simply double-click `index.html` to open in your browser!

### Option 2: Local Server (Recommended)
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 💾 Data Storage

All data is stored locally in your browser using **localStorage**:
- ✅ No server required
- ✅ Works offline
- ✅ Private and secure
- ✅ Persistent across sessions

**Note**: Data is specific to your browser. Use Export/Import to backup or transfer data.

## 📱 Features Breakdown

### Dashboard
- Real-time statistics
- Recent sales overview
- Quick access to all modules

### Invoicing
- Dynamic item selection
- Automatic calculations
- GST support (toggle on/off)
- Print-ready format

### Reports
- One-click report generation
- Printable reports
- Real-time data

### Data Management
- **Export Data**: Download all data as JSON
- **Import Data**: Restore from backup
- **Clear Data**: Fresh start option

## 🎨 Responsive Design

Works perfectly on:
- 💻 Desktop computers
- 📱 Tablets
- 📲 Mobile phones

## 🔒 Security & Privacy

- ✅ **100% Client-Side**: All processing in your browser
- ✅ **No Cloud**: Data never leaves your device
- ✅ **Offline Ready**: Works without internet
- ✅ **No Tracking**: Zero analytics or tracking

## 📊 Tech Stack

- **HTML5**: Structure
- **CSS3**: Styling (with modern features)
- **Vanilla JavaScript**: All functionality
- **localStorage**: Data persistence

**Zero Dependencies!** No libraries, no frameworks, no npm packages.

## 🛠️ Customization

### Colors
Edit `style.css` and change the primary color:
```css
/* Current: Blue */
background: #1e3a8a;

/* Change to any color you like */
background: #059669; /* Green */
background: #dc2626; /* Red */
```

### Business Logo
Go to Settings and fill in your business information.

### GST Rate
Currently set to 18%. To change, edit `app.js`:
```javascript
const gst = settings.enableGst ? subtotal * 0.18 : 0;
// Change 0.18 to your rate (e.g., 0.12 for 12%)
```

## 📝 Usage Guide

### 1. First Time Setup
1. Click **Settings** in sidebar
2. Fill in your business details
3. Enable GST if applicable
4. Save settings

### 2. Add Products
1. Go to **Items**
2. Click "+ Add Item"
3. Enter product details
4. Save

### 3. Add Customers/Suppliers
1. Go to **Customers** or **Suppliers**
2. Click "+ Add Customer/Supplier"
3. Fill in details
4. Save

### 4. Create Invoice
1. Go to **Sales** or **Purchases**
2. Click "+ New Sale/Purchase"
3. Select customer/supplier
4. Add items with quantities
5. Review totals
6. Save invoice
7. Print if needed

### 5. View Reports
1. Go to **Reports**
2. Click any report type
3. View/Print report

## 💡 Tips

- **Backup Regularly**: Use Export Data to save backups
- **Print Invoices**: Professional print layouts included
- **Stock Management**: Stock auto-updates with each invoice
- **Search Function**: Use search boxes to find items/customers quickly
- **Mobile Friendly**: Use on tablets at your shop counter

## 🐛 Troubleshooting

### Data Not Saving
- Check browser localStorage is enabled
- Not in private/incognito mode
- Clear browser cache and reload

### Print Not Working
- Allow pop-ups for this page
- Use Chrome/Edge for best printing

### Can't See Data
- Data is browser-specific
- Use Export/Import to transfer between browsers/devices

## 📦 File Structure

```
Business Billing App/
├── index.html      # Main HTML file
├── style.css       # All styles
├── app.js          # All functionality
└── README.md       # This file
```

## 🔄 Backup Strategy

### Regular Backups
1. Go to Settings
2. Click "Export Data"
3. Save the JSON file
4. Keep multiple dated backups

### Restore
1. Go to Settings
2. Click "Import Data"
3. Select your backup JSON file
4. Confirm restoration

## 🌟 Advantages

✅ **Simple**: Just 3 files - HTML, CSS, JS
✅ **Fast**: Instant loading, no server delays
✅ **Free**: No subscriptions, no fees
✅ **Private**: Your data stays on your device
✅ **Portable**: Copy files anywhere
✅ **Offline**: Works without internet
✅ **Customizable**: Easy to modify
✅ **No Installation**: Open and use

## 📈 Future Enhancements (DIY)

Want to add more features? The code is simple and well-commented:

- Add more report types
- Custom invoice templates
- Barcode integration
- Multiple currencies
- Tax variations
- Payment tracking
- Email invoices
- WhatsApp integration

## 🤝 Contributing

This is a standalone app. Feel free to:
- Customize for your business
- Add new features
- Change the design
- Share improvements

## 📄 License

Free to use for personal and commercial purposes.

## 🙏 Credits

Built with ❤️ for small businesses who need a simple, reliable billing solution without the complexity of cloud-based systems.

---

## Quick Start

**Just open `index.html` in your browser and start billing!** 🎉

---

**Need Help?** 
- The app is self-explanatory
- Hover over buttons to see what they do
- All data is safe in your browser
- Export regularly for backups

**Happy Billing!** 📊✨
