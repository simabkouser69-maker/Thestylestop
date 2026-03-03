
document.addEventListener('DOMContentLoaded', () => {

    const loginModal = document.getElementById('login-modal');
    const closeBtn = document.querySelector('.close-btn');
    const userIcon = document.getElementById('user-icon');

    // Region Select Modal Control
    const regionModal = document.getElementById('region-modal');
    const regionToggle = document.getElementById('region-toggle');
    const closeRegion = document.querySelector('.close-region');

    if (regionToggle) {
        regionToggle.onclick = () => {
            regionModal.style.display = 'block';
        };
    }

    if (closeRegion) {
        closeRegion.onclick = () => {
            regionModal.style.display = 'none';
        };
    }

    // Language Selector Logic
    const languageTrigger = document.getElementById('language-trigger');
    const languageOptions = document.getElementById('language-options');
    const currentLang = document.getElementById('current-lang');

    if (languageTrigger) {
        languageTrigger.onclick = () => {
            languageTrigger.classList.toggle('active');
            languageOptions.classList.toggle('open');
        };
    }

    if (languageOptions) {
        languageOptions.querySelectorAll('.lang-option').forEach(option => {
            option.onclick = () => {
                // Update displayed language
                currentLang.textContent = option.dataset.lang;
                // Update active state
                languageOptions.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
                option.classList.add('active');
                // Collapse the dropdown
                languageTrigger.classList.remove('active');
                languageOptions.classList.remove('open');
            };
        });
    }

    // Save Settings Logic
    const saveBtn = document.getElementById('save-settings');
    if (saveBtn) {
        saveBtn.onclick = () => {
            const selectedLang = currentLang ? currentLang.textContent : 'English';
            // Save to localStorage
            localStorage.setItem('region_country', 'Pakistan');
            localStorage.setItem('region_currency', 'PKR');
            localStorage.setItem('region_language', selectedLang);
            // Visual feedback
            saveBtn.textContent = '✓ Saved!';
            saveBtn.classList.add('saved');
            setTimeout(() => {
                saveBtn.textContent = 'Save Settings';
                saveBtn.classList.remove('saved');
                regionModal.style.display = 'none';
            }, 1500);
        };
    }

    // Modal Control
    if (closeBtn) {
        closeBtn.onclick = () => {
            loginModal.style.display = 'none';
        };
    }

    if (userIcon) {
        userIcon.onclick = () => {
            loginModal.style.display = 'block';
        };
    }

    // Wallet Modal Control
    const walletModal = document.getElementById('wallet-modal');
    const payBox = document.querySelector('.pay-box');
    const closeWallet = document.querySelector('.close-wallet');

    if (payBox) {
        payBox.onclick = () => {
            walletModal.style.display = 'block';
        };
    }

    if (closeWallet) {
        closeWallet.onclick = () => {
            walletModal.style.display = 'none';
        };
    }

    // WhatsApp Widget Control
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const whatsappChat = document.getElementById('whatsapp-chat');
    const chatClose = document.getElementById('chat-close');

    if (whatsappBtn) {
        whatsappBtn.onclick = (e) => {
            e.stopPropagation();
            whatsappChat.style.display = whatsappChat.style.display === 'flex' ? 'none' : 'flex';
        };
    }

    const contactModal = document.getElementById('contact-modal');
    const contactForm = document.getElementById('contact-form');
    const closeContact = document.getElementById('close-contact');

    const contactNavTrigger = document.getElementById('contact-nav-trigger');
    if (contactNavTrigger) {
        contactNavTrigger.onclick = (e) => {
            contactModal.style.display = 'block';
        };
    }

    if (closeContact) {
        closeContact.onclick = () => {
            contactModal.style.display = 'none';
        };
    }

    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent successfully. We will get back to you soon.');
            contactForm.reset();
            contactModal.style.display = 'none';
        };
    }

    if (chatClose) {
        chatClose.onclick = () => {
            whatsappChat.style.display = 'none';
        };
    }

    // Brand Selection Modal Control
    const brandModal = document.getElementById('brand-modal');
    const closeBrand = document.querySelector('.close-brand');
    const backToCategories = document.getElementById('back-to-categories');
    const brandCollection = document.getElementById('brand-collection');
    const selectedBrandName = document.getElementById('selected-brand-name');
    const brandProducts = document.getElementById('brand-products');
    const closeCollection = document.getElementById('close-collection');

    const categoryMapping = {
        'cat-dresses': 'Dresses',
        'cat-jewelry': 'Jewelry',
        'cat-shoes': 'Shoes',
        'cat-bags': 'Bags',
        'cat-heels': 'Heels',
        'cat-mobile-cover': 'Mobile Covers',
        'cat-cosmetic': 'Cosmetics',
        'cat-headphones': 'Headphones',
        'cat-watches': 'Watches'
    };

    // Initial Data Structure
    const initialCategoryData = {
        'Dresses': {
            'Khaadi': [
                { name: 'Khaadi Floral Lawn', price: 'RS 4,500', img: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&q=80&w=500' },
                { name: 'Khaadi Embroidered Silk', price: 'RS 8,200', img: 'https://images.unsplash.com/photo-1618333234977-6756f17cfca8?auto=format&fit=crop&q=80&w=500' }
            ],
            'Sapphire': [
                { name: 'Sapphire Summer Breeze', price: 'RS 3,900', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=500' },
                { name: 'Sapphire Festive Collection', price: 'RS 6,500', img: 'https://images.unsplash.com/photo-1539109132314-bc4d5197b808?auto=format&fit=crop&q=80&w=500' }
            ],
            'Maria.B': [
                { name: 'Maria.B Luxury Lawn', price: 'RS 12,500', img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=500' },
                { name: 'Maria.B Bridal Couture', price: 'RS 45,000', img: 'https://images.unsplash.com/photo-1549439602-43ebcb2328af?auto=format&fit=crop&q=80&w=500' }
            ],
            'Hafiz Art': [
                { name: 'Hafiz Art Premium Linen Collection', price: 'Rs: 3000/_', originalPrice: 'Rs: 3200/_', img: 'hafiz-art-linen.jpg' }
            ]
        },
        'Jewelry': {
            'Premium Jewelry': [
                { name: 'Crystal Pendant Necklace', price: 'Rs: 2,500/_', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=500' },
                { name: 'Golden Hoop Earrings', price: 'Rs: 1,800/_', img: 'https://images.unsplash.com/photo-1535633302723-995f414125a8?auto=format&fit=crop&q=80&w=500' }
            ]
        },
        'Shoes': {
            'Elite Footwear': [
                { name: 'Designer Summer Sandals', price: 'Rs: 3,500/_', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=500' },
                { name: 'Casual Comfort Flats', price: 'Rs: 2,800/_', img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=500' }
            ]
        },
        'Bags': {},
        'Heels': {},
        'Mobile Covers': {},
        'Cosmetics': {},
        'Headphones': {},
        'Watches': {}
    };

    let storedData = JSON.parse(localStorage.getItem('category_data'));
    let categoryData = JSON.parse(JSON.stringify(initialCategoryData)); // Deep copy

    if (storedData) {
        Object.keys(storedData).forEach(cat => {
            if (categoryData[cat]) {
                Object.assign(categoryData[cat], storedData[cat]);
            } else {
                categoryData[cat] = storedData[cat];
            }
        });
    }

    let activeCategory = 'Dresses';

    function saveToLocalStorage() {
        localStorage.setItem('category_data', JSON.stringify(categoryData));
    }

    function renderBrands() {
        const brandGrid = document.querySelector('.brand-grid');
        const availableBrands = Object.keys(categoryData[activeCategory] || {});

        brandGrid.innerHTML = '';

        if (availableBrands.length === 0) {
            brandGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px 20px; color: #666;">
                    <p>No brands added in ${activeCategory} yet.</p>
                    <button id="add-first-item" class="btn btn-secondary btn-sm" style="margin-top: 15px;">Add New Item</button>
                </div>`;
            const addFirstBtn = document.getElementById('add-first-item');
            if (addFirstBtn) {
                addFirstBtn.onclick = () => {
                    openAdmin(activeCategory);
                };
            }
            return;
        }

        availableBrands.forEach(brand => {
            const firstLetter = brand.charAt(0).toUpperCase();
            brandGrid.innerHTML += `
                <div class="brand-item" data-brand="${brand}">
                    <div class="brand-logo-placeholder">${firstLetter}</div>
                    <span>${brand}</span>
                </div>
            `;
        });

        attachBrandEvents();
    }

    function openBrandModal() {
        renderBrands();
        brandModal.style.display = 'block';
    }

    function attachBrandEvents() {
        document.querySelectorAll('.brand-item').forEach(item => {
            item.onclick = () => {
                const brand = item.dataset.brand;
                const categoryBrands = categoryData[activeCategory] || {};
                const data = categoryBrands[brand] || [];

                selectedBrandName.textContent = `${brand} - ${activeCategory}`;
                brandProducts.innerHTML = '';

                data.forEach(prod => {
                    const waMsg = encodeURIComponent(`Hi! I'm interested in the ${brand} ${prod.name} (${prod.price}). Is it available?`);
                    const waLink = `https://wa.me/923224656131?text=${waMsg}`;

                    const hasDiscount = prod.originalPrice;
                    let discountTag = '';
                    let originalPriceHtml = '';

                    if (hasDiscount) {
                        try {
                            const pCurrent = parseInt(prod.price.replace(/\D/g, ''));
                            const pOriginal = parseInt(prod.originalPrice.replace(/\D/g, ''));
                            const discPercent = Math.round((pOriginal - pCurrent) / pOriginal * 100);
                            discountTag = `<div class="product-badge">${discPercent}% OFF</div>`;
                            originalPriceHtml = `<span class="original-price">${prod.originalPrice}</span>`;
                        } catch (e) { }
                    }

                    brandProducts.innerHTML += `
                        <div class="product-item">
                            <div class="product-img" style="background-image: url('${prod.img}')">
                                ${discountTag}
                            </div>
                            <div class="product-info">
                                <h3>${prod.name}</h3>
                                <div class="price-container">
                                    <span class="product-price">${prod.price}</span>
                                    ${originalPriceHtml}
                                </div>
                                <a href="${waLink}" target="_blank" class="order-wa-btn">
                                    <i class="fab fa-whatsapp"></i> Order on WhatsApp
                                </a>
                            </div>
                        </div>
                    `;
                });

                brandModal.style.display = 'none';
                if (document.querySelector('.categories')) document.querySelector('.categories').style.display = 'none';
                brandCollection.style.display = 'block';
                brandCollection.scrollIntoView({ behavior: 'smooth' });
            };
        });
    }

    // Attach Category Clicks
    Object.keys(categoryMapping).forEach(id => {
        const card = document.getElementById(id);
        if (card) {
            card.onclick = () => {
                activeCategory = categoryMapping[id];
                openBrandModal();
            };
        }
    });

    if (closeBrand) {
        closeBrand.onclick = () => {
            brandModal.style.display = 'none';
        };
    }

    if (backToCategories) {
        backToCategories.onclick = () => {
            brandModal.style.display = 'none';
        };
    }

    if (closeCollection) {
        closeCollection.onclick = () => {
            brandCollection.style.display = 'none';
            if (document.querySelector('.categories')) document.querySelector('.categories').style.display = 'grid';
        };
    }

    // Admin Modal Logic
    const adminModal = document.getElementById('admin-modal');
    const addItemDirect = document.getElementById('add-item-direct');
    const closeAdmin = document.querySelector('.close-admin');
    const productForm = document.getElementById('add-product-form');
    const categorySelect = document.getElementById('prod-category');
    const brandInput = document.getElementById('prod-brand-input');
    const paymentMethodInput = document.getElementById('prod-payment-method');
    const paymentItems = document.querySelectorAll('.payment-method-item');
    const cameraTrigger = document.getElementById('camera-trigger');
    const slipFileInput = document.getElementById('prod-slip-file');
    const slipUrlInput = document.getElementById('prod-slip-url');

    // Camera Trigger Logic (Cash Slip)
    if (cameraTrigger && slipFileInput) {
        cameraTrigger.onclick = () => {
            slipFileInput.click();
        };
    }

    if (slipFileInput) {
        slipFileInput.onchange = (e) => {
            if (e.target.files && e.target.files[0]) {
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (re) => {
                    // Store the data URL in the dataset for submission
                    slipUrlInput.dataset.fileData = re.target.result;
                    slipUrlInput.value = `Attached: ${file.name}`;
                    cameraTrigger.classList.add('uploaded');
                    cameraTrigger.title = `Selected: ${file.name}`;
                };
                reader.readAsDataURL(file);
            }
        };
    }

    // Payment Selection Logic
    paymentItems.forEach(item => {
        item.onclick = () => {
            paymentItems.forEach(i => i.classList.remove('selected'));
            item.classList.add('selected');
            paymentMethodInput.value = item.dataset.method;
        };
    });

    const openAdmin = (preSelectedCat = '') => {
        if (preSelectedCat) {
            // Updated to support input type instead of select
            categorySelect.value = preSelectedCat;
            const brandMatch = selectedBrandName.textContent.split(' - ')[0];
            if (brandMatch && brandMatch !== 'Brand Name') {
                brandInput.value = brandMatch;
            }
        }
        adminModal.style.display = 'block';
    };

    if (addItemDirect) addItemDirect.onclick = () => openAdmin(activeCategory);
    if (closeAdmin) closeAdmin.onclick = () => adminModal.style.display = 'none';

    if (productForm) {
        productForm.onsubmit = (e) => {
            e.preventDefault();
            const cat = categorySelect.value;
            const brand = brandInput.value;
            // Product Name and Price are removed from UI, using defaults or empty
            const name = "Official Jewelry Item"; // Default name as fields are removed
            const price = ""; // Price hidden as per request
            const originalPrice = "";
            const paymentMethod = paymentMethodInput.value;
            // Use file data if available, otherwise fallback to URL input
            const slipImg = slipUrlInput.dataset.fileData || slipUrlInput.value;
            const img = 'https://via.placeholder.com/500x700?text=New+Product'; // Placeholder for removed field

            if (!categoryData[cat]) categoryData[cat] = {};
            if (!categoryData[cat][brand]) categoryData[cat][brand] = [];

            categoryData[cat][brand].push({
                name,
                price: price, // Empty or default
                originalPrice: null,
                img,
                paymentMethod,
                slipImg
            });

            saveToLocalStorage();
            alert(`Sweet! Product added to ${brand} - ${cat}.`);
            productForm.reset();
            // Clear any stored file data
            delete slipUrlInput.dataset.fileData;
            if (cameraTrigger) cameraTrigger.classList.remove('uploaded');

            paymentItems.forEach(i => i.classList.remove('selected'));
            paymentMethodInput.value = '';
            adminModal.style.display = 'none';

            // Refresh view if we are already looking at this brand
            if (activeCategory === cat) {
                const currentBrandMatch = selectedBrandName.textContent.split(' - ')[0];
                if (currentBrandMatch === brand) {
                    renderBrands();
                    const brandBtn = document.querySelector(`.brand-item[data-brand="${brand}"]`);
                    if (brandBtn) brandBtn.click();
                }
            }
        };
    }

    // Global click closer
    window.onclick = (event) => {
        const modals = [loginModal, regionModal, walletModal, brandModal, adminModal, contactModal];
        modals.forEach(m => {
            if (m && event.target == m) m.style.display = 'none';
        });

        const whatsappChat = document.getElementById('whatsapp-chat');
        const whatsappBtn = document.getElementById('whatsapp-btn');
        if (whatsappChat && whatsappChat.style.display === 'flex' && !whatsappChat.contains(event.target) && event.target !== whatsappBtn) {
            whatsappChat.style.display = 'none';
        }
    };

    // Login simulation
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Login successful! Welcome back.');
            loginModal.style.display = 'none';
        };
    }
});
