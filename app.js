// Business Billing App - Pure HTML/CSS/JavaScript
// Data Storage using localStorage

const app = {
    // Initialize app
    init() {
        this.loadSettings();
        this.setupNavigation();
        this.loadAllData();
        this.updateDashboard();
        
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        if (document.getElementById('sales-date')) {
            document.getElementById('sales-date').value = today;
        }
        if (document.getElementById('purchase-date')) {
            document.getElementById('purchase-date').value = today;
        }

        // Font size preview listener
        const fontSizeInput = document.getElementById('lbl-font-size');
        const fontSizeVal = document.getElementById('lbl-font-size-val');
        if (fontSizeInput && fontSizeVal) {
            fontSizeInput.addEventListener('input', (e) => {
                fontSizeVal.textContent = e.target.value + 'px';
            });
        }
    },

    // Navigation
    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = btn.dataset.page;
                this.showPage(page);
            });
        });
    },

    navigate(pageName) {
        this.showPage(pageName);
    },

    showPage(pageName) {
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        // Update pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageName).classList.add('active');

        // Load data for the page
        this.loadPageData(pageName);
    },

    loadPageData(pageName) {
        switch(pageName) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'items':
                this.loadItems();
                break;
            case 'barcode-print':
                this.loadBarcodePrint();
                break;
            case 'customers':
                this.loadCustomers();
                break;
            case 'suppliers':
                this.loadSuppliers();
                break;
            case 'sales':
                this.loadSales();
                break;
            case 'purchases':
                this.loadPurchases();
                break;
        }
    },

    // Local Storage Helpers
    getData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    },

    setData(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    getSettings() {
        const settings = localStorage.getItem('settings');
        return settings ? JSON.parse(settings) : {
            businessName: '',
            address: '',
            phone: '',
            email: '',
            gst: '',
            enableGst: false,
            printerWidth: 40,
            printerHeight: 30
        };
    },

    saveSettings() {
        const settings = {
            businessName: document.getElementById('business-name').value,
            address: document.getElementById('business-address').value,
            phone: document.getElementById('business-phone').value,
            email: document.getElementById('business-email').value,
            gst: document.getElementById('business-gst').value,
            enableGst: document.getElementById('enable-gst').checked,
            printerWidth: parseInt(document.getElementById('ptr-width').value) || 40,
            printerHeight: parseInt(document.getElementById('ptr-height').value) || 30
        };
        this.setData('settings', settings);
        this.applyPrinterStyles(); // Apply dynamic CSS
        alert('Settings saved successfully!');
        this.updateGstVisibility();
    },

    loadSettings() {
        const settings = this.getSettings();
        if (document.getElementById('business-name')) {
            document.getElementById('business-name').value = settings.businessName || '';
            document.getElementById('business-address').value = settings.address || '';
            document.getElementById('business-phone').value = settings.phone || '';
            document.getElementById('business-email').value = settings.email || '';
            document.getElementById('business-gst').value = settings.gst || '';
            document.getElementById('enable-gst').checked = settings.enableGst || false;
            
            if (document.getElementById('ptr-width')) {
                document.getElementById('ptr-width').value = settings.printerWidth || 40;
                document.getElementById('ptr-height').value = settings.printerHeight || 30;
            }
        }
        this.updateGstVisibility();
        this.applyPrinterStyles();
    },

    applyPrinterStyles() {
        const settings = this.getSettings();
        const width = settings.printerWidth || 40;
        const height = settings.printerHeight || 30;
        
        // Dynamic CSS inject
        let styleTag = document.getElementById('dynamic-printer-styles');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = 'dynamic-printer-styles';
            document.head.appendChild(styleTag);
        }
        
        styleTag.innerHTML = `
            @media print {
                #barcode-print-area.layout-grid .barcode-label {
                    width: ${width}mm !important;
                    height: ${height}mm !important;
                    margin: 1mm !important;
                }
                #barcode-print-area.layout-grid .barcode-label svg {
                    width: ${width * 0.8}mm !important;
                }
            }
        `;
    },

    resetPrinterSettings() {
        document.getElementById('ptr-width').value = 40;
        document.getElementById('ptr-height').value = 30;
        this.saveSettings();
    },

    printTestLabel() {
        const settings = this.getSettings();
        const width = settings.printerWidth || 40;
        const height = settings.printerHeight || 30;
        
        const printArea = document.getElementById('barcode-print-area');
        printArea.className = 'print-only layout-grid';
        printArea.style.display = 'block';
        
        printArea.innerHTML = `
            <div class="barcode-label" style="width: ${width}mm; height: ${height}mm; border: 1px solid black; padding: 2mm;">
                <div style="font-size: 8pt; font-weight: bold; border-bottom: 1px solid #000; margin-bottom: 2mm;">TEST LABEL</div>
                <div style="font-size: 7pt;">PRINTER CONNECTED</div>
                <svg id="test-barcode-svg"></svg>
                <div style="font-size: 6pt; margin-top: 1mm;">${width}mm x ${height}mm</div>
                <div style="font-size: 7pt; font-weight: bold; margin-top: 2mm;">READY TO PRINT</div>
            </div>
        `;
        
        setTimeout(() => {
            if (typeof JsBarcode !== 'undefined') {
                JsBarcode("#test-barcode-svg", "12345678", {
                    format: "CODE128",
                    width: 2,
                    height: 30,
                    displayValue: false
                });
                
                setTimeout(() => {
                    window.print();
                    printArea.style.display = 'none';
                }, 500);
            }
        }, 100);
    },

    updateGstVisibility() {
        const settings = this.getSettings();
        const gstEnabled = settings.enableGst;
        
        ['sales', 'purchase'].forEach(type => {
            const gstRow = document.getElementById(`${type}-gst-row`);
            if (gstRow) {
                gstRow.style.display = gstEnabled ? 'flex' : 'none';
            }
        });
    },

    loadAllData() {
        this.loadItems();
        this.loadCustomers();
        this.loadSuppliers();
        this.loadSales();
        this.loadPurchases();
    },

    // Dashboard
    updateDashboard() {
        const items = this.getData('items');
        const customers = this.getData('customers');
        const suppliers = this.getData('suppliers');
        const sales = this.getData('sales');

        document.getElementById('stat-items').textContent = items.length;
        document.getElementById('stat-customers').textContent = customers.length;
        document.getElementById('stat-suppliers').textContent = suppliers.length;
        document.getElementById('stat-sales').textContent = sales.length;

        // Recent sales
        const recent = sales.slice(-5).reverse();
        const recentSalesHtml = recent.map(sale => {
            const customer = customers.find(c => c.id === sale.customerId);
            return `
                <div style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
                    <strong>Invoice #${sale.id}</strong> - ${customer?.name || 'Unknown'} - ₹${sale.total.toFixed(2)}
                    <br><small>${new Date(sale.date).toLocaleDateString()}</small>
                </div>
            `;
        }).join('');
        document.getElementById('recent-sales').innerHTML = recentSalesHtml || '<p>No recent sales</p>';
    },

    // Items Management
    loadItems() {
        const items = this.getData('items');
        const tbody = document.getElementById('items-table');
        tbody.innerHTML = items.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.category || '-'}</td>
                <td>
                    ${item.barcode ? `<div style="display: flex; align-items: center; gap: 8px;">
                        <svg class="barcode-mini" data-barcode="${item.barcode}"></svg>
                        <small style="color: #666;">${item.barcode}</small>
                    </div>` : '<small style="color: #999;">No barcode</small>'}
                </td>
                <td>₹${item.salePrice.toFixed(2)}</td>
                <td>${item.stock} ${item.unit}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editItem(${item.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteItem(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
        
        // Generate mini barcodes only if library is loaded
        setTimeout(() => {
            if (typeof JsBarcode !== 'undefined' && window.JsBarcode) {
                document.querySelectorAll('.barcode-mini').forEach(svg => {
                    const barcode = svg.getAttribute('data-barcode');
                    if (barcode) {
                        try {
                            JsBarcode(svg, barcode, {
                                width: 1,
                                height: 30,
                                displayValue: false,
                                margin: 0
                            });
                        } catch(e) {
                            svg.innerHTML = '<text y="20" style="font-size: 12px;">Invalid</text>';
                        }
                    }
                });
            } else {
                // Show text only if library not loaded
                document.querySelectorAll('.barcode-mini').forEach(svg => {
                    svg.style.display = 'none';
                });
            }
        }, 100);
    },

    searchItems(query) {
        const items = this.getData('items');
        const filtered = items.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            (item.category && item.category.toLowerCase().includes(query.toLowerCase())) ||
            (item.barcode && item.barcode.includes(query))
        );
        const tbody = document.getElementById('items-table');
        tbody.innerHTML = filtered.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.category || '-'}</td>
                <td>
                    ${item.barcode ? `<div style="display: flex; align-items: center; gap: 8px;">
                        <svg class="barcode-mini" data-barcode="${item.barcode}"></svg>
                        <small style="color: #666;">${item.barcode}</small>
                    </div>` : '<small style="color: #999;">No barcode</small>'}
                </td>
                <td>₹${item.salePrice.toFixed(2)}</td>
                <td>${item.stock} ${item.unit}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editItem(${item.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteItem(${item.id})">Delete</button>
                </td>
            </tr>
        `).join('');
        
        // Generate mini barcodes only if library is loaded
        setTimeout(() => {
            if (typeof JsBarcode !== 'undefined' && window.JsBarcode) {
                document.querySelectorAll('.barcode-mini').forEach(svg => {
                    const barcode = svg.getAttribute('data-barcode');
                    if (barcode) {
                        try {
                            JsBarcode(svg, barcode, {
                                width: 1,
                                height: 30,
                                displayValue: false,
                                margin: 0
                            });
                        } catch(e) {
                            svg.innerHTML = '<text y="20" style="font-size: 12px;">Invalid</text>';
                        }
                    }
                });
            } else {
                // Hide SVG if library not loaded
                document.querySelectorAll('.barcode-mini').forEach(svg => {
                    svg.style.display = 'none';
                });
            }
        }, 100);
    },

    showItemForm() {
    },

    showItemForm() {
        document.getElementById('item-modal-title').textContent = 'Add Item';
        document.getElementById('item-id').value = '';
        document.getElementById('item-name').value = '';
        document.getElementById('item-barcode').value = '';
        document.getElementById('item-category').value = '';
        document.getElementById('item-unit').value = 'pcs';
        document.getElementById('item-purchase-price').value = '';
        document.getElementById('item-sale-price').value = '';
        document.getElementById('item-stock').value = '0';
        document.getElementById('barcode-preview').style.display = 'none';
        this.openModal('modal-item');
    },

    editItem(id) {
        const items = this.getData('items');
        const item = items.find(i => i.id === id);
        if (item) {
            document.getElementById('item-modal-title').textContent = 'Edit Item';
            document.getElementById('item-id').value = item.id;
            document.getElementById('item-name').value = item.name;
            document.getElementById('item-barcode').value = item.barcode || '';
            document.getElementById('item-category').value = item.category || '';
            document.getElementById('item-unit').value = item.unit;
            document.getElementById('item-purchase-price').value = item.purchasePrice || '';
            document.getElementById('item-sale-price').value = item.salePrice;
            document.getElementById('item-stock').value = item.stock;
            this.openModal('modal-item');
        }
    },

    saveItem(event) {
        event.preventDefault();
        const items = this.getData('items');
        const id = document.getElementById('item-id').value;
        
        const item = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('item-name').value,
            barcode: document.getElementById('item-barcode').value || null,
            category: document.getElementById('item-category').value,
            unit: document.getElementById('item-unit').value,
            purchasePrice: parseFloat(document.getElementById('item-purchase-price').value) || 0,
            salePrice: parseFloat(document.getElementById('item-sale-price').value),
            stock: parseFloat(document.getElementById('item-stock').value) || 0
        };

        if (id) {
            const index = items.findIndex(i => i.id === parseInt(id));
            items[index] = item;
        } else {
            items.push(item);
        }

        this.setData('items', items);
        this.closeModal('modal-item');
        this.loadItems();
        this.updateDashboard();
    },

    deleteItem(id) {
        if (confirm('Are you sure you want to delete this item?')) {
            let items = this.getData('items');
            items = items.filter(i => i.id !== id);
            this.setData('items', items);
            this.loadItems();
            this.updateDashboard();
        }
    },

    // Customers Management
    loadCustomers() {
        const customers = this.getData('customers');
        const tbody = document.getElementById('customers-table');
        tbody.innerHTML = customers.map(customer => `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.phone || '-'}</td>
                <td>${customer.email || '-'}</td>
                <td>₹${customer.balance.toFixed(2)}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editCustomer(${customer.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteCustomer(${customer.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    },

    searchCustomers(query) {
        const customers = this.getData('customers');
        const filtered = customers.filter(c => 
            c.name.toLowerCase().includes(query.toLowerCase()) ||
            (c.phone && c.phone.includes(query)) ||
            (c.email && c.email.toLowerCase().includes(query.toLowerCase()))
        );
        const tbody = document.getElementById('customers-table');
        tbody.innerHTML = filtered.map(customer => `
            <tr>
                <td>${customer.name}</td>
                <td>${customer.phone || '-'}</td>
                <td>${customer.email || '-'}</td>
                <td>₹${customer.balance.toFixed(2)}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editCustomer(${customer.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteCustomer(${customer.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    },

    showCustomerForm() {
        document.getElementById('customer-modal-title').textContent = 'Add Customer';
        document.getElementById('customer-id').value = '';
        document.getElementById('customer-name').value = '';
        document.getElementById('customer-phone').value = '';
        document.getElementById('customer-email').value = '';
        document.getElementById('customer-address').value = '';
        document.getElementById('customer-balance').value = '0';
        this.openModal('modal-customer');
    },

    editCustomer(id) {
        const customers = this.getData('customers');
        const customer = customers.find(c => c.id === id);
        if (customer) {
            document.getElementById('customer-modal-title').textContent = 'Edit Customer';
            document.getElementById('customer-id').value = customer.id;
            document.getElementById('customer-name').value = customer.name;
            document.getElementById('customer-phone').value = customer.phone || '';
            document.getElementById('customer-email').value = customer.email || '';
            document.getElementById('customer-address').value = customer.address || '';
            document.getElementById('customer-balance').value = customer.balance;
            this.openModal('modal-customer');
        }
    },

    saveCustomer(event) {
        event.preventDefault();
        const customers = this.getData('customers');
        const id = document.getElementById('customer-id').value;
        
        const customer = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('customer-name').value,
            phone: document.getElementById('customer-phone').value,
            email: document.getElementById('customer-email').value,
            address: document.getElementById('customer-address').value,
            balance: parseFloat(document.getElementById('customer-balance').value) || 0
        };

        if (id) {
            const index = customers.findIndex(c => c.id === parseInt(id));
            customers[index] = customer;
        } else {
            customers.push(customer);
        }

        this.setData('customers', customers);
        this.closeModal('modal-customer');
        this.loadCustomers();
        this.updateDashboard();
    },

    deleteCustomer(id) {
        if (confirm('Are you sure you want to delete this customer?')) {
            let customers = this.getData('customers');
            customers = customers.filter(c => c.id !== id);
            this.setData('customers', customers);
            this.loadCustomers();
            this.updateDashboard();
        }
    },

    // Suppliers Management
    loadSuppliers() {
        const suppliers = this.getData('suppliers');
        const tbody = document.getElementById('suppliers-table');
        tbody.innerHTML = suppliers.map(supplier => `
            <tr>
                <td>${supplier.name}</td>
                <td>${supplier.phone || '-'}</td>
                <td>${supplier.email || '-'}</td>
                <td>₹${supplier.balance.toFixed(2)}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editSupplier(${supplier.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteSupplier(${supplier.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    },

    searchSuppliers(query) {
        const suppliers = this.getData('suppliers');
        const filtered = suppliers.filter(s => 
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            (s.phone && s.phone.includes(query)) ||
            (s.email && s.email.toLowerCase().includes(query.toLowerCase()))
        );
        const tbody = document.getElementById('suppliers-table');
        tbody.innerHTML = filtered.map(supplier => `
            <tr>
                <td>${supplier.name}</td>
                <td>${supplier.phone || '-'}</td>
                <td>${supplier.email || '-'}</td>
                <td>₹${supplier.balance.toFixed(2)}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="app.editSupplier(${supplier.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="app.deleteSupplier(${supplier.id})">Delete</button>
                </td>
            </tr>
        `).join('');
    },

    showSupplierForm() {
        document.getElementById('supplier-modal-title').textContent = 'Add Supplier';
        document.getElementById('supplier-id').value = '';
        document.getElementById('supplier-name').value = '';
        document.getElementById('supplier-phone').value = '';
        document.getElementById('supplier-email').value = '';
        document.getElementById('supplier-address').value = '';
        document.getElementById('supplier-balance').value = '0';
        this.openModal('modal-supplier');
    },

    editSupplier(id) {
        const suppliers = this.getData('suppliers');
        const supplier = suppliers.find(s => s.id === id);
        if (supplier) {
            document.getElementById('supplier-modal-title').textContent = 'Edit Supplier';
            document.getElementById('supplier-id').value = supplier.id;
            document.getElementById('supplier-name').value = supplier.name;
            document.getElementById('supplier-phone').value = supplier.phone || '';
            document.getElementById('supplier-email').value = supplier.email || '';
            document.getElementById('supplier-address').value = supplier.address || '';
            document.getElementById('supplier-balance').value = supplier.balance;
            this.openModal('modal-supplier');
        }
    },

    saveSupplier(event) {
        event.preventDefault();
        const suppliers = this.getData('suppliers');
        const id = document.getElementById('supplier-id').value;
        
        const supplier = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('supplier-name').value,
            phone: document.getElementById('supplier-phone').value,
            email: document.getElementById('supplier-email').value,
            address: document.getElementById('supplier-address').value,
            balance: parseFloat(document.getElementById('supplier-balance').value) || 0
        };

        if (id) {
            const index = suppliers.findIndex(s => s.id === parseInt(id));
            suppliers[index] = supplier;
        } else {
            suppliers.push(supplier);
        }

        this.setData('suppliers', suppliers);
        this.closeModal('modal-supplier');
        this.loadSuppliers();
        this.updateDashboard();
    },

    deleteSupplier(id) {
        if (confirm('Are you sure you want to delete this supplier?')) {
            let suppliers = this.getData('suppliers');
            suppliers = suppliers.filter(s => s.id !== id);
            this.setData('suppliers', suppliers);
            this.loadSuppliers();
            this.updateDashboard();
        }
    },

    // Sales Management
    loadSales(filter = 'all') {
        const sales = this.getData('sales');
        const customers = this.getData('customers');
        const tbody = document.getElementById('sales-table');
        
        let filteredSales = sales;
        if (filter !== 'all') {
            filteredSales = sales.filter(s => s.paymentStatus === filter);
        }
        
        tbody.innerHTML = filteredSales.map(sale => {
            const customer = customers.find(c => c.id === sale.customerId);
            const customerName = sale.customerId ? (customer?.name || 'Unknown') : 'Walk-in Customer';
            const statusClass = `status-${sale.paymentStatus || 'paid'}`;
            const statusText = (sale.paymentStatus || 'paid').toUpperCase();
            const paymentIcon = {
                'cash': '💵',
                'card': '💳',
                'upi': '📱',
                'bank': '🏦',
                'cheque': '📝'
            }[sale.paymentMethod || 'cash'];
            
            return `
                <tr>
                    <td><strong>#${sale.id}</strong></td>
                    <td>${new Date(sale.date).toLocaleDateString()}</td>
                    <td>${customerName}</td>
                    <td><span class="payment-method">${paymentIcon} ${(sale.paymentMethod || 'cash').toUpperCase()}</span></td>
                    <td><strong>₹${sale.total.toFixed(2)}</strong></td>
                    <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                    <td>
                        <button class="action-btn print-btn" onclick="app.printSales(${sale.id})">Print</button>
                        <button class="action-btn delete-btn" onclick="app.deleteSales(${sale.id})">Delete</button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    filterSales(status) {
        this.loadSales(status);
    },

    showSalesForm() {
        // Populate customer dropdown
        const customers = this.getData('customers');
        const select = document.getElementById('sales-customer');
        select.innerHTML = '<option value="">Select Customer</option>' + 
            customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
        
        // Reset form
        document.getElementById('sales-id').value = '';
        document.getElementById('sales-payment-method').value = 'cash';
        document.getElementById('sales-payment-status').value = 'paid';
        document.getElementById('sales-discount').value = '0';
        document.getElementById('sales-discount-type').value = 'amount';
        document.getElementById('sales-paid-amount').value = '0';
        document.getElementById('sales-notes').value = '';
        document.getElementById('sales-items').innerHTML = '';
        
        this.addSalesItem();
        this.calculateSalesTotal();
        this.togglePaymentFields();
        this.openModal('modal-sales');
        
        // Add event listeners for payment fields
        document.getElementById('sales-payment-method').addEventListener('change', () => {
            this.togglePaymentFields();
            this.calculateChange();
        });
        document.getElementById('sales-payment-status').addEventListener('change', () => {
            this.togglePaymentFields();
        });
    },

    addSalesItem() {
        const items = this.getData('items');
        const tbody = document.getElementById('sales-items');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div style="display: flex; gap: 5px; align-items: center;">
                    <select class="sales-item-select" onchange="app.updateSalesItemPrice(this)" style="flex: 1;">
                        <option value="">Select Item</option>
                        ${items.map(i => `<option value="${i.id}" data-price="${i.salePrice}">${i.name}</option>`).join('')}
                    </select>
                    <button type="button" class="btn btn-small" onclick="app.quickAddItem(this)" title="Quick Add Item" style="padding: 4px 8px; font-size: 14px;">+</button>
                </div>
            </td>
            <td><input type="number" class="sales-qty" value="1" min="1" onchange="app.calculateSalesTotal()"></td>
            <td><input type="number" class="sales-price" step="0.01" value="0" onchange="app.calculateSalesTotal()"></td>
            <td class="sales-amount">₹0.00</td>
            <td><button type="button" onclick="this.closest('tr').remove(); app.calculateSalesTotal()">✕</button></td>
        `;
        tbody.appendChild(row);
    },

    updateSalesItemPrice(select) {
        const row = select.closest('tr');
        const price = select.options[select.selectedIndex]?.dataset.price || 0;
        row.querySelector('.sales-price').value = price;
        this.calculateSalesTotal();
    },

    calculateSalesTotal() {
        const rows = document.querySelectorAll('#sales-items tr');
        let subtotal = 0;
        
        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.sales-qty').value) || 0;
            const price = parseFloat(row.querySelector('.sales-price').value) || 0;
            const amount = qty * price;
            row.querySelector('.sales-amount').textContent = '₹' + amount.toFixed(2);
            subtotal += amount;
        });

        // Calculate discount
        const discount = parseFloat(document.getElementById('sales-discount')?.value) || 0;
        const discountType = document.getElementById('sales-discount-type')?.value || 'amount';
        let discountAmount = 0;
        
        if (discount > 0) {
            if (discountType === 'percent') {
                discountAmount = subtotal * (discount / 100);
            } else {
                discountAmount = discount;
            }
        }
        
        const afterDiscount = subtotal - discountAmount;
        const settings = this.getSettings();
        const gst = settings.enableGst ? afterDiscount * 0.18 : 0;
        const total = afterDiscount + gst;

        document.getElementById('sales-subtotal').textContent = '₹' + subtotal.toFixed(2);
        
        // Show/hide discount display
        const discountDisplay = document.getElementById('sales-discount-display');
        if (discountAmount > 0) {
            discountDisplay.style.display = 'flex';
            document.getElementById('sales-discount-amount').textContent = '-₹' + discountAmount.toFixed(2);
        } else {
            discountDisplay.style.display = 'none';
        }
        
        document.getElementById('sales-gst').textContent = '₹' + gst.toFixed(2);
        document.getElementById('sales-total').textContent = '₹' + total.toFixed(2);
        
        this.calculateChange();
    },

    calculateChange() {
        const total = parseFloat(document.getElementById('sales-total')?.textContent.replace('₹', '')) || 0;
        const paidAmount = parseFloat(document.getElementById('sales-paid-amount')?.value) || 0;
        const paymentMethod = document.getElementById('sales-payment-method')?.value;
        const changeDisplay = document.getElementById('sales-change-display');
        
        if (paymentMethod === 'cash' && paidAmount > total) {
            const change = paidAmount - total;
            changeDisplay.style.display = 'flex';
            document.getElementById('sales-change').textContent = '₹' + change.toFixed(2);
        } else {
            changeDisplay.style.display = 'none';
        }
    },

    togglePaymentFields() {
        const paymentStatus = document.getElementById('sales-payment-status')?.value;
        const paidAmountCol = document.getElementById('sales-paid-amount-col');
        const paymentMethod = document.getElementById('sales-payment-method')?.value;
        
        // Show paid amount field for partial payments or cash (for change calculation)
        if (paymentStatus === 'partial' || paymentMethod === 'cash') {
            if (paidAmountCol) paidAmountCol.style.display = 'block';
        } else {
            if (paidAmountCol) paidAmountCol.style.display = 'none';
        }
    },

    quickAddCustomer() {
        const name = prompt('Enter customer name:');
        if (name) {
            const phone = prompt('Enter phone number (optional):') || '';
            const customers = this.getData('customers');
            const customer = {
                id: Date.now(),
                name: name,
                phone: phone,
                email: '',
                address: '',
                balance: 0
            };
            customers.push(customer);
            this.setData('customers', customers);
            
            // Refresh dropdown and select new customer
            const select = document.getElementById('sales-customer');
            select.innerHTML = '<option value="">Walk-in Customer</option>' + 
                customers.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
            select.value = customer.id;
            
            alert('Customer added successfully!');
        }
    },

    quickAddItem(button) {
        const name = prompt('Enter item name:');
        if (!name) return;
        
        const salePrice = parseFloat(prompt('Enter sale price:'));
        if (isNaN(salePrice) || salePrice <= 0) {
            alert('Please enter a valid sale price');
            return;
        }
        
        const purchasePrice = parseFloat(prompt('Enter purchase price (optional):') || salePrice);
        const stock = parseFloat(prompt('Enter initial stock quantity (optional):') || 0);
        
        const items = this.getData('items');
        const item = {
            id: Date.now(),
            name: name,
            sku: 'SKU-' + Date.now(),
            category: 'General',
            purchasePrice: purchasePrice,
            salePrice: salePrice,
            stock: stock,
            minStock: 0
        };
        items.push(item);
        this.setData('items', items);
        
        // Find the select element in the same row
        const row = button.closest('tr');
        const select = row.querySelector('.sales-item-select');
        
        // Refresh all item dropdowns in the invoice
        const allSelects = document.querySelectorAll('.sales-item-select');
        allSelects.forEach(sel => {
            const currentValue = sel.value;
            sel.innerHTML = '<option value="">Select Item</option>' + 
                items.map(i => `<option value="${i.id}" data-price="${i.salePrice}">${i.name}</option>`).join('');
            // Restore previous selection for other dropdowns
            if (sel !== select) {
                sel.value = currentValue;
            }
        });
        
        // Select the newly added item in current row
        select.value = item.id;
        row.querySelector('.sales-price').value = item.salePrice;
        this.calculateSalesTotal();
        
        alert('Item added successfully!');
    },

    // Invoice Item Search Functions
    searchInvoiceItems(query) {
        const resultsDiv = document.getElementById('invoice-search-results');
        
        if (!query || query.trim() === '') {
            resultsDiv.style.display = 'none';
            return;
        }
        
        const items = this.getData('items');
        const filtered = items.filter(item => 
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            (item.category && item.category.toLowerCase().includes(query.toLowerCase())) ||
            (item.barcode && item.barcode.toLowerCase().includes(query.toLowerCase()))
        );
        
        if (filtered.length === 0) {
            resultsDiv.innerHTML = '<div style="padding: 15px; text-align: center; color: #666;">No items found</div>';
            resultsDiv.style.display = 'block';
            return;
        }
        
        resultsDiv.innerHTML = filtered.map(item => `
            <div class="invoice-search-item" onclick="app.addItemFromSearch(${item.id})" style="padding: 12px; border-bottom: 1px solid #e5e7eb; cursor: pointer; transition: background 0.2s;" 
                 onmouseover="this.style.background='#f0f9ff'" 
                 onmouseout="this.style.background='white'">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                        <strong style="color: #1e293b; font-size: 14px;">${item.name}</strong>
                        <div style="font-size: 12px; color: #64748b; margin-top: 2px;">
                            ${item.category || 'No category'} ${item.barcode ? `• ${item.barcode}` : ''}
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <div style="font-weight: 600; color: #3b82f6; font-size: 15px;">₹${item.salePrice.toFixed(2)}</div>
                        <div style="font-size: 11px; color: #64748b;">Stock: ${item.stock} ${item.unit}</div>
                    </div>
                </div>
            </div>
        `).join('');
        
        resultsDiv.style.display = 'block';
    },

    showInvoiceSearchResults() {
        const searchInput = document.getElementById('invoice-item-search');
        if (searchInput.value.trim() !== '') {
            this.searchInvoiceItems(searchInput.value);
        }
    },

    hideInvoiceSearchResults() {
        setTimeout(() => {
            document.getElementById('invoice-search-results').style.display = 'none';
        }, 200);
    },

    addItemFromSearch(itemId) {
        const items = this.getData('items');
        const item = items.find(i => i.id === itemId);
        
        if (!item) return;
        
        // Check if item already exists in invoice
        const rows = document.querySelectorAll('#sales-items tr');
        let found = false;
        
        rows.forEach(row => {
            const select = row.querySelector('.sales-item-select');
            if (select && select.value == itemId) {
                // Item exists, increase quantity
                const qtyInput = row.querySelector('.sales-qty');
                qtyInput.value = parseInt(qtyInput.value) + 1;
                found = true;
            }
        });
        
        if (!found) {
            // Add new row
            this.addSalesItem();
            // Wait for row to be added, then select the item
            setTimeout(() => {
                const newRow = document.querySelector('#sales-items tr:last-child');
                if (newRow) {
                    const select = newRow.querySelector('.sales-item-select');
                    select.value = itemId;
                    this.updateSalesItemPrice(select);
                }
            }, 50);
        } else {
            this.calculateSalesTotal();
        }
        
        // Clear search
        document.getElementById('invoice-item-search').value = '';
        document.getElementById('invoice-search-results').style.display = 'none';
        
        // Show feedback
        const notification = document.createElement('div');
        notification.textContent = `✓ ${item.name} added to invoice`;
        notification.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #10b981; color: white; padding: 12px 20px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 10000; animation: slideIn 0.3s ease;';
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    },

    saveSales(event) {
        event.preventDefault();
        
        const customerValue = document.getElementById('sales-customer').value;
        const customerId = customerValue ? parseInt(customerValue) : null;

        const rows = document.querySelectorAll('#sales-items tr');
        const items = [];
        
        rows.forEach(row => {
            const itemId = parseInt(row.querySelector('.sales-item-select').value);
            const qty = parseFloat(row.querySelector('.sales-qty').value) || 0;
            const price = parseFloat(row.querySelector('.sales-price').value) || 0;
            
            if (itemId && qty > 0) {
                items.push({ itemId, qty, price, amount: qty * price });
            }
        });

        if (items.length === 0) {
            alert('Please add at least one item');
            return;
        }

        const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
        
        // Calculate discount
        const discount = parseFloat(document.getElementById('sales-discount').value) || 0;
        const discountType = document.getElementById('sales-discount-type').value;
        let discountAmount = 0;
        
        if (discount > 0) {
            if (discountType === 'percent') {
                discountAmount = subtotal * (discount / 100);
            } else {
                discountAmount = discount;
            }
        }
        
        const afterDiscount = subtotal - discountAmount;
        const settings = this.getSettings();
        const gst = settings.enableGst ? afterDiscount * 0.18 : 0;
        const total = afterDiscount + gst;
        
        // Get payment details
        const paymentMethod = document.getElementById('sales-payment-method').value;
        const paymentStatus = document.getElementById('sales-payment-status').value;
        const paidAmount = parseFloat(document.getElementById('sales-paid-amount').value) || 0;
        const notes = document.getElementById('sales-notes').value;

        const sales = this.getData('sales');
        const sale = {
            id: Date.now(),
            date: document.getElementById('sales-date').value,
            customerId: customerId,
            items: items,
            subtotal: subtotal,
            discount: discountAmount,
            discountType: discountType,
            gst: gst,
            total: total,
            paymentMethod: paymentMethod,
            paymentStatus: paymentStatus,
            paidAmount: paidAmount,
            notes: notes
        };

        sales.push(sale);
        this.setData('sales', sales);

        // Update customer balance (only if customer selected)
        if (customerId) {
            const customers = this.getData('customers');
            const customer = customers.find(c => c.id === customerId);
            if (customer) {
                customer.balance += total;
                this.setData('customers', customers);
            }
        }

        // Update item stock
        const allItems = this.getData('items');
        items.forEach(saleItem => {
            const item = allItems.find(i => i.id === saleItem.itemId);
            if (item) {
                item.stock -= saleItem.qty;
            }
        });
        this.setData('items', allItems);

        this.closeModal('modal-sales');
        this.loadSales();
        this.updateDashboard();
        alert('Sales invoice saved successfully!');
    },

    saveSalesAsDraft() {
        alert('Draft saving feature - Coming soon!\nFor now, all invoices are saved when you click Save Invoice.');
    },

    printSales(id) {
        const sales = this.getData('sales');
        const customers = this.getData('customers');
        const items = this.getData('items');
        const settings = this.getSettings();
        
        const sale = sales.find(s => s.id === id);
        const customer = sale.customerId ? customers.find(c => c.id === sale.customerId) : null;
        
        const itemsHtml = sale.items.map(saleItem => {
            const item = items.find(i => i.id === saleItem.itemId);
            return `
                <tr>
                    <td>${item?.name || 'Unknown'}</td>
                    <td>${saleItem.qty}</td>
                    <td>₹${saleItem.price.toFixed(2)}</td>
                    <td>₹${saleItem.amount.toFixed(2)}</td>
                </tr>
            `;
        }).join('');

        const printWindow = window.open('', '', 'width=800,height=600');
        printWindow.document.write(`
            <html>
            <head>
                <title>Sales Invoice #${sale.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { text-align: center; color: #1e3a8a; }
                    .header { margin-bottom: 30px; }
                    .info { margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background: #1e3a8a; color: white; }
                    .totals { text-align: right; margin-top: 20px; }
                    .totals div { margin: 5px 0; }
                    .total-final { font-size: 18px; font-weight: bold; }
                    @media print { button { display: none; } }
                </style>
            </head>
            <body>
                <h1>SALES INVOICE</h1>
                <div class="header">
                    <strong>${settings.businessName || 'Business Name'}</strong><br>
                    ${settings.address || ''}<br>
                    ${settings.phone || ''} | ${settings.email || ''}<br>
                    ${settings.gst ? 'GST: ' + settings.gst : ''}
                </div>
                <div class="info">
                    <strong>Invoice #:</strong> ${sale.id}<br>
                    <strong>Date:</strong> ${new Date(sale.date).toLocaleDateString()}<br>
                    <strong>Customer:</strong> ${customer?.name || 'Walk-in Customer'}<br>
                    ${customer?.phone ? '<strong>Phone:</strong> ' + customer.phone + '<br>' : ''}
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>
                <div class="totals">
                    <div>Subtotal: ₹${sale.subtotal.toFixed(2)}</div>
                    ${sale.gst > 0 ? `<div>GST (18%): ₹${sale.gst.toFixed(2)}</div>` : ''}
                    <div class="total-final">Total: ₹${sale.total.toFixed(2)}</div>
                </div>
                <br><br>
                <button onclick="window.print()">Print</button>
                <button onclick="window.close()">Close</button>
            </body>
            </html>
        `);
        printWindow.document.close();
    },

    deleteSales(id) {
        if (confirm('Are you sure you want to delete this sales invoice?')) {
            let sales = this.getData('sales');
            sales = sales.filter(s => s.id !== id);
            this.setData('sales', sales);
            this.loadSales();
            this.updateDashboard();
        }
    },

    // Purchases Management (similar to sales)
    loadPurchases() {
        const purchases = this.getData('purchases');
        const suppliers = this.getData('suppliers');
        const tbody = document.getElementById('purchases-table');
        tbody.innerHTML = purchases.map(purchase => {
            const supplier = suppliers.find(s => s.id === purchase.supplierId);
            return `
                <tr>
                    <td>#${purchase.id}</td>
                    <td>${new Date(purchase.date).toLocaleDateString()}</td>
                    <td>${supplier?.name || 'Unknown'}</td>
                    <td>₹${purchase.total.toFixed(2)}</td>
                    <td>
                        <button class="action-btn print-btn" onclick="app.printPurchase(${purchase.id})">Print</button>
                        <button class="action-btn delete-btn" onclick="app.deletePurchase(${purchase.id})">Delete</button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showPurchaseForm() {
        const suppliers = this.getData('suppliers');
        const select = document.getElementById('purchase-supplier');
        select.innerHTML = '<option value="">Select Supplier</option>' + 
            suppliers.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
        
        document.getElementById('purchase-id').value = '';
        document.getElementById('purchase-items').innerHTML = '';
        this.addPurchaseItem();
        this.calculatePurchaseTotal();
        this.openModal('modal-purchase');
    },

    addPurchaseItem() {
        const items = this.getData('items');
        const tbody = document.getElementById('purchase-items');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <select class="purchase-item-select" onchange="app.updatePurchaseItemPrice(this)">
                    <option value="">Select Item</option>
                    ${items.map(i => `<option value="${i.id}" data-price="${i.purchasePrice || i.salePrice}">${i.name}</option>`).join('')}
                </select>
            </td>
            <td><input type="number" class="purchase-qty" value="1" min="1" onchange="app.calculatePurchaseTotal()"></td>
            <td><input type="number" class="purchase-price" step="0.01" value="0" onchange="app.calculatePurchaseTotal()"></td>
            <td class="purchase-amount">₹0.00</td>
            <td><button type="button" onclick="this.closest('tr').remove(); app.calculatePurchaseTotal()">✕</button></td>
        `;
        tbody.appendChild(row);
    },

    updatePurchaseItemPrice(select) {
        const row = select.closest('tr');
        const price = select.options[select.selectedIndex]?.dataset.price || 0;
        row.querySelector('.purchase-price').value = price;
        this.calculatePurchaseTotal();
    },

    calculatePurchaseTotal() {
        const rows = document.querySelectorAll('#purchase-items tr');
        let subtotal = 0;
        
        rows.forEach(row => {
            const qty = parseFloat(row.querySelector('.purchase-qty').value) || 0;
            const price = parseFloat(row.querySelector('.purchase-price').value) || 0;
            const amount = qty * price;
            row.querySelector('.purchase-amount').textContent = '₹' + amount.toFixed(2);
            subtotal += amount;
        });

        const settings = this.getSettings();
        const gst = settings.enableGst ? subtotal * 0.18 : 0;
        const total = subtotal + gst;

        document.getElementById('purchase-subtotal').textContent = '₹' + subtotal.toFixed(2);
        document.getElementById('purchase-gst').textContent = '₹' + gst.toFixed(2);
        document.getElementById('purchase-total').textContent = '₹' + total.toFixed(2);
    },

    savePurchase(event) {
        event.preventDefault();
        
        const supplierId = parseInt(document.getElementById('purchase-supplier').value);
        if (!supplierId) {
            alert('Please select a supplier');
            return;
        }

        const rows = document.querySelectorAll('#purchase-items tr');
        const items = [];
        
        rows.forEach(row => {
            const itemId = parseInt(row.querySelector('.purchase-item-select').value);
            const qty = parseFloat(row.querySelector('.purchase-qty').value) || 0;
            const price = parseFloat(row.querySelector('.purchase-price').value) || 0;
            
            if (itemId && qty > 0) {
                items.push({ itemId, qty, price, amount: qty * price });
            }
        });

        if (items.length === 0) {
            alert('Please add at least one item');
            return;
        }

        const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
        const settings = this.getSettings();
        const gst = settings.enableGst ? subtotal * 0.18 : 0;
        const total = subtotal + gst;

        const purchases = this.getData('purchases');
        const purchase = {
            id: Date.now(),
            date: document.getElementById('purchase-date').value,
            supplierId: supplierId,
            items: items,
            subtotal: subtotal,
            gst: gst,
            total: total
        };

        purchases.push(purchase);
        this.setData('purchases', purchases);

        // Update supplier balance
        const suppliers = this.getData('suppliers');
        const supplier = suppliers.find(s => s.id === supplierId);
        if (supplier) {
            supplier.balance += total;
            this.setData('suppliers', suppliers);
        }

        // Update item stock (increase for purchases)
        const allItems = this.getData('items');
        items.forEach(purchaseItem => {
            const item = allItems.find(i => i.id === purchaseItem.itemId);
            if (item) {
                item.stock += purchaseItem.qty;
            }
        });
        this.setData('items', allItems);

        this.closeModal('modal-purchase');
        this.loadPurchases();
        this.updateDashboard();
        alert('Purchase invoice saved successfully!');
    },

    printPurchase(id) {
        const purchases = this.getData('purchases');
        const suppliers = this.getData('suppliers');
        const items = this.getData('items');
        const settings = this.getSettings();
        
        const purchase = purchases.find(p => p.id === id);
        const supplier = suppliers.find(s => s.id === purchase.supplierId);
        
        const itemsHtml = purchase.items.map(purchaseItem => {
            const item = items.find(i => i.id === purchaseItem.itemId);
            return `
                <tr>
                    <td>${item?.name || 'Unknown'}</td>
                    <td>${purchaseItem.qty}</td>
                    <td>₹${purchaseItem.price.toFixed(2)}</td>
                    <td>₹${purchaseItem.amount.toFixed(2)}</td>
                </tr>
            `;
        }).join('');

        const printWindow = window.open('', '', 'width=800,height=600');
        printWindow.document.write(`
            <html>
            <head>
                <title>Purchase Invoice #${purchase.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    h1 { text-align: center; color: #1e3a8a; }
                    .header { margin-bottom: 30px; }
                    .info { margin-bottom: 20px; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background: #1e3a8a; color: white; }
                    .totals { text-align: right; margin-top: 20px; }
                    .totals div { margin: 5px 0; }
                    .total-final { font-size: 18px; font-weight: bold; }
                    @media print { button { display: none; } }
                </style>
            </head>
            <body>
                <h1>PURCHASE INVOICE</h1>
                <div class="header">
                    <strong>${settings.businessName || 'Business Name'}</strong><br>
                    ${settings.address || ''}<br>
                    ${settings.phone || ''} | ${settings.email || ''}<br>
                    ${settings.gst ? 'GST: ' + settings.gst : ''}
                </div>
                <div class="info">
                    <strong>Invoice #:</strong> ${purchase.id}<br>
                    <strong>Date:</strong> ${new Date(purchase.date).toLocaleDateString()}<br>
                    <strong>Supplier:</strong> ${supplier?.name || 'Unknown'}<br>
                    ${supplier?.phone ? '<strong>Phone:</strong> ' + supplier.phone + '<br>' : ''}
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHtml}
                    </tbody>
                </table>
                <div class="totals">
                    <div>Subtotal: ₹${purchase.subtotal.toFixed(2)}</div>
                    ${purchase.gst > 0 ? `<div>GST (18%): ₹${purchase.gst.toFixed(2)}</div>` : ''}
                    <div class="total-final">Total: ₹${purchase.total.toFixed(2)}</div>
                </div>
                <br><br>
                <button onclick="window.print()">Print</button>
                <button onclick="window.close()">Close</button>
            </body>
            </html>
        `);
        printWindow.document.close();
    },

    deletePurchase(id) {
        if (confirm('Are you sure you want to delete this purchase invoice?')) {
            let purchases = this.getData('purchases');
            purchases = purchases.filter(p => p.id !== id);
            this.setData('purchases', purchases);
            this.loadPurchases();
            this.updateDashboard();
        }
    },

    // Reports
    generateReport(type) {
        const output = document.getElementById('report-output');
        let html = '';

        switch(type) {
            case 'sales':
                html = this.generateSalesReport();
                break;
            case 'purchases':
                html = this.generatePurchasesReport();
                break;
            case 'stock':
                html = this.generateStockReport();
                break;
            case 'profit':
                html = this.generateProfitReport();
                break;
        }

        output.innerHTML = html;
    },

    generateSalesReport() {
        const sales = this.getData('sales');
        const customers = this.getData('customers');
        
        const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
        
        const rows = sales.map(sale => {
            const customer = customers.find(c => c.id === sale.customerId);
            const customerName = sale.customerId ? (customer?.name || 'Unknown') : 'Walk-in Customer';
            return `
                <tr>
                    <td>${new Date(sale.date).toLocaleDateString()}</td>
                    <td>#${sale.id}</td>
                    <td>${customerName}</td>
                    <td>₹${sale.subtotal.toFixed(2)}</td>
                    <td>₹${sale.gst.toFixed(2)}</td>
                    <td>₹${sale.total.toFixed(2)}</td>
                </tr>
            `;
        }).join('');

        return `
            <h3>Sales Report</h3>
            <p><strong>Total Sales:</strong> ₹${totalSales.toFixed(2)}</p>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Invoice</th>
                        <th>Customer</th>
                        <th>Subtotal</th>
                        <th>GST</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
            <button class="btn btn-primary" onclick="window.print()">Print Report</button>
        `;
    },

    generatePurchasesReport() {
        const purchases = this.getData('purchases');
        const suppliers = this.getData('suppliers');
        
        const totalPurchases = purchases.reduce((sum, p) => sum + p.total, 0);
        
        const rows = purchases.map(purchase => {
            const supplier = suppliers.find(s => s.id === purchase.supplierId);
            return `
                <tr>
                    <td>${new Date(purchase.date).toLocaleDateString()}</td>
                    <td>#${purchase.id}</td>
                    <td>${supplier?.name || 'Unknown'}</td>
                    <td>₹${purchase.subtotal.toFixed(2)}</td>
                    <td>₹${purchase.gst.toFixed(2)}</td>
                    <td>₹${purchase.total.toFixed(2)}</td>
                </tr>
            `;
        }).join('');

        return `
            <h3>Purchase Report</h3>
            <p><strong>Total Purchases:</strong> ₹${totalPurchases.toFixed(2)}</p>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Invoice</th>
                        <th>Supplier</th>
                        <th>Subtotal</th>
                        <th>GST</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
            <button class="btn btn-primary" onclick="window.print()">Print Report</button>
        `;
    },

    generateStockReport() {
        const items = this.getData('items');
        
        const rows = items.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.category || '-'}</td>
                <td>${item.stock} ${item.unit}</td>
                <td>₹${item.purchasePrice.toFixed(2)}</td>
                <td>₹${item.salePrice.toFixed(2)}</td>
                <td>₹${(item.stock * item.purchasePrice).toFixed(2)}</td>
            </tr>
        `).join('');

        const totalValue = items.reduce((sum, item) => sum + (item.stock * item.purchasePrice), 0);

        return `
            <h3>Stock Report</h3>
            <p><strong>Total Stock Value:</strong> ₹${totalValue.toFixed(2)}</p>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Category</th>
                        <th>Stock</th>
                        <th>Purchase Price</th>
                        <th>Sale Price</th>
                        <th>Value</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
            <button class="btn btn-primary" onclick="window.print()">Print Report</button>
        `;
    },

    generateProfitReport() {
        const sales = this.getData('sales');
        const purchases = this.getData('purchases');
        
        const totalSales = sales.reduce((sum, s) => sum + s.subtotal, 0);
        const totalPurchases = purchases.reduce((sum, p) => sum + p.subtotal, 0);
        const profit = totalSales - totalPurchases;

        return `
            <h3>Profit & Loss Report</h3>
            <table class="data-table">
                <tbody>
                    <tr>
                        <td><strong>Total Sales</strong></td>
                        <td style="text-align: right; color: green; font-weight: bold;">₹${totalSales.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td><strong>Total Purchases</strong></td>
                        <td style="text-align: right; color: red; font-weight: bold;">₹${totalPurchases.toFixed(2)}</td>
                    </tr>
                    <tr>
                        <td><strong>Gross Profit</strong></td>
                        <td style="text-align: right; color: ${profit >= 0 ? 'green' : 'red'}; font-weight: bold; font-size: 20px;">₹${profit.toFixed(2)}</td>
                    </tr>
                </tbody>
            </table>
            <button class="btn btn-primary" onclick="window.print()">Print Report</button>
        `;
    },

    // Data Management
    exportData() {
        const data = {
            items: this.getData('items'),
            customers: this.getData('customers'),
            suppliers: this.getData('suppliers'),
            sales: this.getData('sales'),
            purchases: this.getData('purchases'),
            settings: this.getSettings()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `billing-data-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    if (confirm('This will overwrite all existing data. Continue?')) {
                        this.setData('items', data.items || []);
                        this.setData('customers', data.customers || []);
                        this.setData('suppliers', data.suppliers || []);
                        this.setData('sales', data.sales || []);
                        this.setData('purchases', data.purchases || []);
                        this.setData('settings', data.settings || {});
                        alert('Data imported successfully!');
                        location.reload();
                    }
                } catch (error) {
                    alert('Invalid file format');
                }
            };
            reader.readAsText(file);
        };
        input.click();
    },

    clearAllData() {
        if (confirm('Are you sure you want to delete ALL data? This cannot be undone!')) {
            if (confirm('Really sure? All invoices, items, customers, and suppliers will be deleted!')) {
                localStorage.clear();
                alert('All data cleared');
                location.reload();
            }
        }
    },

    // Barcode Functions
    generateBarcode() {
        const barcodeInput = document.getElementById('item-barcode');
        let barcode = barcodeInput.value;
        
        // If no barcode entered, generate one
        if (!barcode) {
            barcode = 'ITEM' + Date.now().toString().slice(-8);
            barcodeInput.value = barcode;
        }
        
        // Show preview
        const preview = document.getElementById('barcode-preview');
        const svg = document.getElementById('barcode-svg');
        
        if (typeof JsBarcode !== 'undefined' && window.JsBarcode) {
            try {
                JsBarcode(svg, barcode, {
                    format: 'CODE128',
                    width: 2,
                    height: 60,
                    displayValue: true,
                    fontSize: 14,
                    margin: 10
                });
                preview.style.display = 'block';
            } catch (error) {
                alert('Invalid barcode format. Please use alphanumeric characters.');
                preview.style.display = 'none';
            }
        } else {
            alert('Barcode library not loaded. Please check your internet connection and refresh the page.\n\nNote: Barcodes are still saved and searchable, but visual preview requires internet connection on first load.');
            // Still save the barcode even if preview fails
            preview.style.display = 'none';
        }
    },

    // Barcode Print Functions
    loadBarcodePrint() {
        const items = this.getData('items').filter(item => item.barcode);
        const grid = document.getElementById('barcode-grid');
        const noItems = document.getElementById('no-barcodes');
        
        if (items.length === 0) {
            grid.style.display = 'none';
            noItems.style.display = 'block';
            return;
        }
        
        grid.style.display = 'grid';
        noItems.style.display = 'none';
        
        grid.innerHTML = items.map(item => `
            <div class="barcode-card" onclick="app.toggleBarcodeSelection(${item.id})" id="barcode-card-${item.id}">
                <div class="barcode-card-header">
                    <input type="checkbox" class="barcode-checkbox" id="barcode-check-${item.id}" onclick="event.stopPropagation()">
                    <div class="barcode-card-title">${item.name}</div>
                </div>
                <div class="barcode-card-body">
                    <svg id="barcode-svg-${item.id}"></svg>
                    <div class="barcode-number">${item.barcode}</div>
                </div>
                <div class="barcode-card-info">
                    <span>
                        <strong>Price</strong>
                        ₹${item.salePrice.toFixed(2)}
                    </span>
                    <span>
                        <strong>Stock</strong>
                        ${item.stock} ${item.unit}
                    </span>
                </div>
                <div class="barcode-card-qty" style="padding: 10px; border-top: 1px solid #eee; display: flex; align-items: center; justify-content: space-between; background: #fdfdfd;">
                    <label style="font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase;">Copies:</label>
                    <input type="number" class="barcode-qty" id="barcode-qty-${item.id}" value="1" min="1" onclick="event.stopPropagation()" style="width: 50px; padding: 5px; border: 1.5px solid #e2e8f0; border-radius: 6px; font-size: 12px; font-weight: bold; text-align: center;">
                </div>
            </div>
        `).join('');
        
        // Generate barcodes
        setTimeout(() => {
            if (typeof JsBarcode !== 'undefined' && window.JsBarcode) {
                items.forEach(item => {
                    try {
                        JsBarcode(`#barcode-svg-${item.id}`, item.barcode, {
                            format: 'CODE128',
                            width: 2,
                            height: 60,
                            displayValue: true,
                            fontSize: 12,
                            margin: 5
                        });
                    } catch(e) {
                        console.error('Barcode generation failed for item:', item.name);
                    }
                });
            }
        }, 100);
    },

    searchBarcodePrint(query) {
        const items = this.getData('items').filter(item => 
            item.barcode && (
                item.name.toLowerCase().includes(query.toLowerCase()) ||
                item.barcode.includes(query) ||
                (item.category && item.category.toLowerCase().includes(query.toLowerCase()))
            )
        );
        
        const grid = document.getElementById('barcode-grid');
        const noItems = document.getElementById('no-barcodes');
        
        if (items.length === 0) {
            grid.style.display = 'none';
            noItems.style.display = 'block';
            return;
        }
        
        grid.style.display = 'grid';
        noItems.style.display = 'none';
        
        grid.innerHTML = items.map(item => `
            <div class="barcode-card" onclick="app.toggleBarcodeSelection(${item.id})" id="barcode-card-${item.id}">
                <div class="barcode-card-header">
                    <input type="checkbox" class="barcode-checkbox" id="barcode-check-${item.id}" onclick="event.stopPropagation()">
                    <div class="barcode-card-title">${item.name}</div>
                </div>
                <div class="barcode-card-body">
                    <svg id="barcode-svg-${item.id}"></svg>
                    <div class="barcode-number">${item.barcode}</div>
                </div>
                <div class="barcode-card-info">
                    <span>
                        <strong>Price</strong>
                        ₹${item.salePrice.toFixed(2)}
                    </span>
                    <span>
                        <strong>Stock</strong>
                        ${item.stock} ${item.unit}
                    </span>
                </div>
                <div class="barcode-card-qty" style="padding: 10px; border-top: 1px solid #eee; display: flex; align-items: center; justify-content: space-between; background: #fdfdfd;">
                    <label style="font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase;">Copies:</label>
                    <input type="number" class="barcode-qty" id="barcode-qty-${item.id}" value="1" min="1" onclick="event.stopPropagation()" style="width: 50px; padding: 5px; border: 1.5px solid #e2e8f0; border-radius: 6px; font-size: 12px; font-weight: bold; text-align: center;">
                </div>
            </div>
        `).join('');
        
        // Generate barcodes
        setTimeout(() => {
            if (typeof JsBarcode !== 'undefined' && window.JsBarcode) {
                items.forEach(item => {
                    try {
                        JsBarcode(`#barcode-svg-${item.id}`, item.barcode, {
                            format: 'CODE128',
                            width: 2,
                            height: 60,
                            displayValue: true,
                            fontSize: 12,
                            margin: 5
                        });
                    } catch(e) {
                        console.error('Barcode generation failed');
                    }
                });
            }
        }, 100);
    },

    toggleBarcodeSelection(itemId) {
        const card = document.getElementById(`barcode-card-${itemId}`);
        const checkbox = document.getElementById(`barcode-check-${itemId}`);
        
        checkbox.checked = !checkbox.checked;
        
        if (checkbox.checked) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    },

    selectAllBarcodes() {
        document.querySelectorAll('.barcode-checkbox').forEach(checkbox => {
            checkbox.checked = true;
            document.getElementById(`barcode-card-${checkbox.id.replace('barcode-check-', '')}`).classList.add('selected');
        });
    },

    deselectAllBarcodes() {
        document.querySelectorAll('.barcode-checkbox').forEach(checkbox => {
            checkbox.checked = false;
            document.getElementById(`barcode-card-${checkbox.id.replace('barcode-check-', '')}`).classList.remove('selected');
        });
    },

    printSelectedBarcodes() {
        const selectedCheckboxes = Array.from(document.querySelectorAll('.barcode-checkbox:checked'));
        
        if (selectedCheckboxes.length === 0) {
            alert('Please select at least one item to print');
            return;
        }
        
        // Get settings from designer panel
        const showName = document.getElementById('lbl-show-name')?.checked;
        const showPrice = document.getElementById('lbl-show-price')?.checked;
        const showCompany = document.getElementById('lbl-show-company')?.checked;
        const showMRP = document.getElementById('lbl-show-mrp')?.checked;
        const codeType = document.getElementById('lbl-barcode-type')?.value || 'barcode';
        const fontSize = document.getElementById('lbl-font-size')?.value || 12;
        const companyName = localStorage.getItem('business-name') || 'Our Store';
        
        const items = this.getData('items');
        const selectedItems = selectedCheckboxes.map(checkbox => {
            const itemId = parseInt(checkbox.id.replace('barcode-check-', ''));
            return items.find(item => item.id === itemId);
        }).filter(item => item);
        
        // Get selected layout
        const layout = document.getElementById('barcode-layout-select')?.value || 'grid';
        
        // Create print area content
        const printArea = document.getElementById('barcode-print-area');
        printArea.className = 'print-only ' + (layout === '2up' ? 'layout-2up' : 'layout-grid');
        
        let labelHTML = '';
        const itemsToGenerate = [];

        selectedItems.forEach(item => {
            const qty = parseInt(document.getElementById(`barcode-qty-${item.id}`)?.value || 1);
            for(let i = 0; i < qty; i++) {
                const uniqueId = `${item.id}-${i}`;
                itemsToGenerate.push({ ...item, uniqueId });
                labelHTML += `
                    <div class="barcode-label" style="font-size: ${fontSize}px;">
                        ${showCompany ? `<div class="barcode-label-company">${companyName}</div>` : ''}
                        ${showName ? `<div class="barcode-label-name">${item.name}</div>` : ''}
                        
                        <div class="barcode-code-container">
                            ${codeType === 'barcode' ? 
                                `<svg id="print-barcode-${uniqueId}"></svg>` : 
                                `<div id="print-qrcode-${uniqueId}" class="qrcode-wrapper"></div>`
                            }
                        </div>
                        
                        <div class="barcode-label-code">${item.barcode}</div>
                        
                        <div class="barcode-footer">
                            ${showMRP && item.purchasePrice > 0 ? `<div class="barcode-label-mrp">MRP: ₹${(item.salePrice * 1.2).toFixed(0)}</div>` : ''}
                            ${showPrice ? `<div class="barcode-label-price">₹${item.salePrice.toFixed(2)}</div>` : ''}
                        </div>
                    </div>
                `;
            }
        });

        printArea.innerHTML = labelHTML;
        
        // Generate barcodes/QR codes in print area
        setTimeout(() => {
            itemsToGenerate.forEach(item => {
                try {
                    const is2Up = layout === '2up';
                    const uniqueId = item.uniqueId;
                    
                    if (codeType === 'barcode') {
                        if (typeof JsBarcode !== 'undefined') {
                            JsBarcode(`#print-barcode-${uniqueId}`, item.barcode, {
                                format: 'CODE128',
                                width: is2Up ? 3 : 2,
                                height: is2Up ? 80 : 40,
                                displayValue: false,
                                margin: 5
                            });
                        }
                    } else if (codeType === 'qrcode') {
                        if (typeof QRCode !== 'undefined') {
                            const qrDiv = document.getElementById(`print-qrcode-${uniqueId}`);
                            new QRCode(qrDiv, {
                                text: item.barcode,
                                width: is2Up ? 150 : 80,
                                height: is2Up ? 150 : 80,
                                colorDark: "#000000",
                                colorLight: "#ffffff",
                                correctLevel: QRCode.CorrectLevel.H
                            });
                        }
                    }
                } catch(e) {
                    console.error('Print code generation failed for:', item.name, e);
                }
            });
            
            // Trigger print
            setTimeout(() => {
                window.print();
            }, 500);
        }, 200);
    },

    // Modal Helpers
    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    },

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }
};

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
