/* ==========================================================================
   เปรมนมสด - Cozy Wooden Cafe Interactive JavaScript (Bilingual Support)
   ========================================================================== */

// --- 1. Translation Dictionary (TH / EN) ---
const translations = {
    th: {
        nav_home: "หน้าแรก",
        nav_menu: "เมนูแนะนำ",
        nav_atmosphere: "บรรยากาศร้าน",
        nav_reviews: "รีวิวจากลูกค้า",
        nav_contact: "ติดต่อร้าน",
        
        hero_tagline: "อบอุ่น ละมุนลิ้น ทุกคำที่สัมผัส",
        hero_title: "เปรมนมสด",
        hero_description: "สัมผัสรสชาติอันกลมกล่อมของนมโคสดแท้ 100% หอมมัน ส่งตรงจากฟาร์มคุณภาพ เสิร์ฟเคียงคู่กับขนมปังปิ้งเตาถ่านกรอบนอกนุ่มในสูตรโบราณดั้งเดิม ในบรรยากาศอบอุ่นเป็นกันเองสไตล์คาเฟ่ไม้",
        hero_btn_menu: "ดูเมนูแนะนำ",
        hero_btn_contact: "พิกัดร้าน",
        
        menu_section_title: "เมนูแนะนำของเปรมนมสด",
        menu_section_subtitle: "คัดสรรวัตถุดิบชั้นเลิศเพื่อส่งมอบความอร่อยหอมมันในทุกๆ แก้วและทุกๆ ชิ้น",
        
        currency: "บาท",
        
        menu_title_1: "ปังปิ้งราดช็อกโกแลต",
        menu_desc_1: "ขนมปังแผ่นหนานุ่มปิ้งจนร้อนกรอบนอกนุ่มใน ราดด้วยซอสช็อกโกแลตเข้มข้นลายตารางแสนอร่อย ทานง่ายอร่อยเต็มคำ",
        menu_title_2: "ชุดของทอดทานเล่น (นักเก็ต & เกี๊ยวซ่า)",
        menu_desc_2: "ของว่างทานเล่นยอดนิยม นักเก็ตไก่เนื้อแน่นทอดจนสีเหลืองทองกรอบอร่อย คู่กับเกี๊ยวซ่าทอดรสกลมกล่อม เสิร์ฟพร้อมซอสจิ้มสูตรเด็ด",
        menu_title_3: "ปังปิ้งแยมส้ม & นมร้อนสูตรเด็ด",
        menu_desc_3: "ขนมปังปิ้งทาแยมส้มรสหวานอมเปรี้ยวชุ่มฉ่ำ ทานคู่กับนมสดร้อนกลมกล่อมสูตรเฉพาะในแก้วเปรมนมสดสุดคลาสสิก",
        menu_title_4: "ชุดปังเย็นโกโก้ & ปังปิ้งเนยนม",
        menu_desc_4: "ปังเย็นเกล็ดหิมะโกโก้เข้มข้นท็อปปิ้งด้วยคอนเฟลกและเวเฟอร์ เสิร์ฟคู่กับขนมปังปิ้งราดเนยและนมข้นหวานเยิ้มๆ สุดลงตัว",
        menu_title_5: "เฟรนช์ฟรายส์ทอดร้อนๆ",
        menu_desc_5: "มันฝรั่งทอดร้อนๆ สีเหลืองทอง กรอบนอกนุ่มใน โรยเกลือบางเบา เสิร์ฟพร้อมซอสมะเขือเทศ มายองเนส และซอสพริกคู่ใจ",
        menu_title_6: "นมชมพูหวานเย็นสูตรเปรม",
        menu_desc_6: "นมสดแท้ผสมน้ำหวานสีแดงเข้มข้น รสหวานหอมมันกลมกล่อมเย็นสดชื่นชื่นใจ เสิร์ฟในแก้วโหลแบรนด์เปรมนมสด",
        menu_title_7: "ปังปิ้งเนยราดโอวัลตินช็อกโกแลต",
        menu_desc_7: "ขนมปังปิ้งเนยชุ่มๆ โรยหน้าด้วยผงโอวัลตินช็อกโกแลตมอลต์แบบเน้นๆ สะใจ ราดทับด้วยซอสช็อกโกแลตแสนอร่อย",
        
        atmosphere_title: "บรรยากาศอบอุ่นในร้าน",
        atmosphere_subtitle: "สัมผัสกลิ่นอายคาเฟ่ไม้แสนสบาย เหมาะสำหรับเป็นแหล่งพบปะพูดคุยและพักผ่อนหย่อนใจ",
        
        slide_caption_1: "หน้าร้านเปรมนมสดสไตล์คาเฟ่ไม้ อบอุ่น ยินดีต้อนรับทุกท่าน",
        slide_caption_2: "มุมนั่งพักผ่อนชิวๆ คุยเล่นกันอย่างเป็นกันเอง",
        slide_caption_3: "แสงไฟโทนอุ่นชวนให้รู้สึกผ่อนคลาย สบายอารมณ์",
        slide_caption_4: "พื้นที่กว้างขวาง เหมาะสำหรับการมาจัดตารางอ่านหนังสือหรือนั่งคุยงาน",
        slide_caption_5: "ทุกมุมได้รับการเอาใจใส่ดูแล เพื่อมอบความอบอุ่นใจให้ลูกค้าทุกคน",
        
        reviews_title: "ความรู้สึกจากลูกค้าของเรา",
        reviews_subtitle: "คำยืนยันและการันตีความอร่อยและความอบอุ่นประทับใจจากผู้ใช้บริการจริง",
        
        review_text_1: "\"นมสดเย็นอร่อยมากๆ ค่ะ มีความหอมมันของนมโคแท้ๆ ที่ไม่หวานเลี่ยนจนเกินไป ทานคู่กับปังปิ้งเนยนมน้ำตาลกรอบๆ ฟินสุดๆ ร้านก็ตกแต่งโทนไม้อบอุ่นน่านั่งมาก แนะนำเลยค่ะ\"",
        review_author_1: "คุณกัญญารัตน์ พ.",
        review_role_1: "ลูกค้าประจำ",
        
        review_text_2: "\"ชอบปังภูเขาไฟไมโลมาก ให้ผงไมโลพูนๆ สะใจสุดๆ ขนมปังปิ้งเตาถ่านหอมกลิ่นเตาถ่านอ่อนๆ มีเอกลักษณ์ต่างจากร้านปิ้งเครื่องทั่วไป ราคาไม่แพง คุ้มค่ามากครับ\"",
        review_author_2: "คุณธนกร น.",
        review_role_2: "ผู้ชื่นชอบของหวาน",
        
        review_text_3: "\"เป็นร้านประจำหลังเลิกงานเลยครับ บรรยากาศเงียบสงบ อบอุ่น สไตล์ไม้คาเฟ่ นมสดร้อนอุ่นๆ ดื่มแล้วคลายเครียดจากการทำงานได้ดี พนักงานบริการยิ้มแย้มแจ่มใสดีมากครับ\"",
        review_author_3: "คุณอภิสิทธิ์ ว.",
        review_role_3: "ลูกค้าประจำหลังเลิกงาน",
        
        contact_title: "ข้อมูลร้าน & พิกัดติดต่อ",
        contact_subtitle: "พร้อมให้บริการความสดอร่อยทุกวัน แวะเวียนมาหาเราได้เลย",
        contact_panel_title: "เปรมนมสด (Prem Fresh Milk)",
        
        contact_time_label: "เวลาทำการ",
        contact_time_desc1: "เปิดให้บริการทุกวัน จันทร์ - อาทิตย์",
        contact_time_desc2: "เวลา 12:00 น. - 22:00 น.",
        
        contact_phone_label: "เบอร์โทรศัพท์",
        
        contact_address_label: "ที่อยู่ร้าน",
        contact_address_desc: "123/4 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110",
        
        contact_loc_label: "สถานที่ตั้ง & ที่จอดรถ",
        contact_loc_desc1: "ตั้งอยู่ใจกลางเมือง เดินทางสะดวกสบาย",
        contact_loc_desc2: "มีพื้นที่จอดรถกว้างขวางรองรับฟรีสำหรับลูกค้า",
        
        map_title: "พิกัดร้านเปรมนมสด",
        map_desc: "มาตามกลิ่นหอมของขนมปังเตาถ่านและนมสดแท้ได้เลย! ร้านของเราพร้อมต้อนรับคุณด้วยกลิ่นอายไม้แสนอบอุ่น",
        map_suffix: "(Google Maps จำลองเพื่อความสมบูรณ์ในการแสดงผล)",
        
        footer_caption: "เปรมนมสด - อร่อย หอม มัน อบอุ่นทุกครั้งที่มาเยือน",
        footer_copy: "© 2026 เปรมนมสด (Prem Fresh Milk). All Rights Reserved.",
        
        cart_title: "ตะกร้าสินค้าของคุณ",
        cart_empty: "ไม่มีสินค้าในตะกร้า",
        cart_total: "ยอดรวมทั้งหมด:",
        cart_checkout_btn: "สั่งซื้อสินค้า",
        modal_success_title: "สั่งซื้อสินค้าสำเร็จ! 🎉",
        modal_success_desc: "ขอบคุณที่เลือกเปรมนมสด รายการสั่งซื้อจำลองของคุณได้รับการบันทึกแล้ว",
        modal_close_btn: "ปิดหน้าต่าง"
    },
    en: {
        nav_home: "Home",
        nav_menu: "Menu",
        nav_atmosphere: "Atmosphere",
        nav_reviews: "Reviews",
        nav_contact: "Contact Us",
        
        hero_tagline: "Warm, smooth, delicious in every bite",
        hero_title: "Prem Fresh Milk",
        hero_description: "Experience the rich, smooth, and balanced flavor of 100% fresh milk sent straight from quality dairy farms, served alongside charcoal-toasted bread that is crispy outside and soft inside. All within a warm and friendly wooden cafe atmosphere.",
        hero_btn_menu: "View Recommend Menus",
        hero_btn_contact: "Directions",
        
        menu_section_title: "Prem's Recommended Menus",
        menu_section_subtitle: "We select the finest ingredients to deliver rich, fresh flavor in every glass and slice.",
        
        currency: "THB",
        
        menu_title_1: "Chocolate Drizzled Toast",
        menu_desc_1: "Thick slice of soft bread charcoal-toasted to a golden brown, drizzled with rich, decadent chocolate sauce.",
        menu_title_2: "Fried Snack Combo (Nuggets & Gyoza)",
        menu_desc_2: "A popular crispy snack basket featuring golden chicken nuggets and savory deep-fried gyoza wontons, served with sweet chili dipping sauce.",
        menu_title_3: "Orange Jam Toast & Hot Milk Combo",
        menu_desc_3: "Golden charcoal-toasted bread slathered with sweet and tangy orange marmalade jam, served alongside a warm cup of signature hot fresh milk.",
        menu_title_4: "Cocoa Shaved Ice & Butter-Milk Toast Set",
        menu_desc_4: "The ultimate dessert combo: A large bowl of finely shaved cocoa ice loaded with cornflakes and chocolate wafers, paired with crispy butter-condensed milk toast.",
        menu_title_5: "Hot Crispy French Fries",
        menu_desc_5: "Crispy golden French fries lightly salted, served with a trio of delicious dipping sauces (ketchup, mayonnaise, and chili sauce).",
        menu_title_6: "Prem's Signature Pink Milk (Nom Yen)",
        menu_desc_6: "A refreshing Thai classic drink made of fresh premium milk mixed with sweet red syrup, creamy and aromatic, served in a signature mason jar.",
        menu_title_7: "Ovaltine Chocolate Toast",
        menu_desc_7: "Charcoal-toasted bread layered with rich butter, generously dusted with Ovaltine chocolate malt powder and drizzled with chocolate sauce.",
        
        atmosphere_title: "Warm Store Atmosphere",
        atmosphere_subtitle: "Immerse yourself in our cozy wooden cafe vibes, a perfect spot to meet up, chat, and relax.",
        
        slide_caption_1: "Prem Fresh Milk wooden storefront, warmly welcoming everyone",
        slide_caption_2: "Cozy seating corners for relaxing and casual chats",
        slide_caption_3: "Warm lighting that promotes a peaceful and relaxing vibe",
        slide_caption_4: "Spacious seating, perfect for reading books or holding small study sessions",
        slide_caption_5: "Every corner is crafted with care to make you feel right at home",
        
        reviews_title: "What Our Customers Say",
        reviews_subtitle: "Honest feedback and ratings on our taste and cozy hospitality from real visitors",
        
        review_text_1: "\"The iced fresh milk is incredibly delicious! It has the rich, authentic aroma of dairy without being cloyingly sweet. Paired with the crispy butter-sugar toast, it's absolutely heavenly. The wooden decor is also super cozy. Highly recommended!\"",
        review_author_1: "Kanyarat P.",
        review_role_1: "Regular Customer",
        
        review_text_2: "\"I love the Milo Volcano Shaved Ice so much! They heap on the Milo powder, which is amazing. The bread toasted over charcoal has a distinct smoky aroma. Great prices and excellent value.\"",
        review_author_2: "Thanakorn N.",
        review_role_2: "Dessert Lover",
        
        review_text_3: "\"This is my go-to spot after work. It's quiet, warm, and has a beautiful wooden theme. A cup of warm fresh milk works wonders to destress. The staff are always friendly and smiling.\"",
        review_author_3: "Apisith W.",
        review_role_3: "After-Work Regular",
        
        contact_title: "Location & Store Info",
        contact_subtitle: "Serving fresh treats daily. Pay us a visit anytime!",
        contact_panel_title: "Prem Fresh Milk",
        
        contact_time_label: "Opening Hours",
        contact_time_desc1: "Open Daily (Monday - Sunday)",
        contact_time_desc2: "12:00 PM - 10:00 PM",
        
        contact_phone_label: "Phone Number",
        
        contact_address_label: "Address",
        contact_address_desc: "123/4 Sukhumvit Rd, Khlong Toei, Bangkok 10110",
        
        contact_loc_label: "Location & Parking",
        contact_loc_desc1: "Located in the city center with easy access",
        contact_loc_desc2: "Spacious complimentary parking area available for customers",
        
        map_title: "Prem Fresh Milk Location",
        map_desc: "Follow the aroma of toasted bread and fresh milk! Our cozy wooden cafe is ready to welcome you.",
        map_suffix: "(Mock Google Map for display purposes)",
        
        footer_caption: "Prem Fresh Milk - Delicious, rich, and warm in every visit.",
        footer_copy: "© 2026 Prem Fresh Milk. All Rights Reserved.",
        
        cart_title: "Your Shopping Cart",
        cart_empty: "Your cart is empty",
        cart_total: "Total Amount:",
        cart_checkout_btn: "Place Order",
        modal_success_title: "Order Placed Successfully! 🎉",
        modal_success_desc: "Thank you for choosing Prem Fresh Milk. Your simulated order has been received.",
        modal_close_btn: "Close Window"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    let renderCart;
    
    // --- 2. Language Switcher Logic ---
    const langBtns = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('selectedLang') || 'th';

    const applyTranslations = (lang) => {
        document.querySelectorAll('[data-i18n]').forEach(elem => {
            const key = elem.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                elem.textContent = translations[lang][key];
            }
        });
        document.documentElement.lang = lang;
    };

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('selectedLang', lang);
        applyTranslations(lang);
        
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Rerender cart if initialized
        if (typeof renderCart === 'function') {
            renderCart();
        }
    };

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Initialize Language
    setLanguage(currentLang);


    // --- 3. Header Scrolled Styling ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    // --- 4. Mobile Responsive Menu ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.replace('fa-xmark', 'fa-bars');
        });
    });


    // --- 5. Scroll Spy (Highlight active nav link) ---
    const sections = document.querySelectorAll('section');

    const scrollSpy = () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // offset header height
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // run once on load


    // --- 6. Lightbox Modal for Menus ---
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const menuImgContainers = document.querySelectorAll('.menu-img-container');

    menuImgContainers.forEach(container => {
        container.addEventListener('click', () => {
            const imgSrc = container.getAttribute('data-image');
            const menuId = container.getAttribute('data-menu-id');
            
            // Look up translated title
            const num = menuId.split('_')[1];
            const key = `menu_title_${num}`;
            const imgTitle = translations[currentLang][key] || '';
            
            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = imgTitle;
            
            lightboxModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent page scrolling
        });
    });

    const closeLightbox = () => {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = ''; // restore scrolling
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    };

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on click outside of content
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
            closeLightbox();
        }
    });


    // --- 7. Atmosphere Carousel Slider ---
    const carouselWrapper = document.getElementById('carouselWrapper');
    const prevBtn = document.getElementById('carouselPrevBtn');
    const nextBtn = document.getElementById('carouselNextBtn');
    const slides = document.querySelectorAll('.carousel-slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    let autoSlideInterval;

    // Grab dot indicators
    const dots = document.querySelectorAll('.carousel-dot');

    const updateCarousel = () => {
        carouselWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        dots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    };

    const prevSlide = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    };

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
            resetAutoSlide();
        });
    });

    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    // Initialize Auto Slide
    startAutoSlide();

    // Pause on hover
    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    carouselContainer.addEventListener('mouseleave', startAutoSlide);

    // --- 8. Interactive Shopping Cart Logic ---
    let cart = JSON.parse(localStorage.getItem('premnomsod_cart')) || [];

    // Elements
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    const cartBadge = document.getElementById('cartBadge');
    const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');
    const successModal = document.getElementById('successModal');
    const successCloseBtn = document.getElementById('successCloseBtn');

    // Menu Item Data
    const menuItemsData = {
        menu_1: { nameTh: "ปังปิ้งราดช็อกโกแลต", nameEn: "Chocolate Drizzled Toast", price: 35, img: "เมนูร้าน/44318093_775478239458207_3282462492936110080_n.jpg" },
        menu_2: { nameTh: "ชุดของทอดทานเล่น (นักเก็ต & เกี๊ยวซ่า)", nameEn: "Fried Snack Combo (Nuggets & Gyoza)", price: 45, img: "เมนูร้าน/44342331_775477832791581_5534039281854578688_n.jpg" },
        menu_3: { nameTh: "ปังปิ้งแยมส้ม & นมร้อนสูตรเด็ด", nameEn: "Orange Jam Toast & Hot Milk Combo", price: 35, img: "เมนูร้าน/492412841_2527023350970345_4918805182070823305_n.jpg" },
        menu_4: { nameTh: "ชุดปังเย็นโกโก้ & ปังปิ้งเนยนม", nameEn: "Cocoa Shaved Ice & Butter-Milk Toast Set", price: 69, img: "เมนูร้าน/492846847_2529634777375869_7035050521733813971_n.jpg" },
        menu_5: { nameTh: "เฟรนช์ฟรายส์ทอดร้อนๆ", nameEn: "Hot Crispy French Fries", price: 40, img: "เมนูร้าน/492942909_2528367987502548_811911000064678643_n.jpg" },
        menu_6: { nameTh: "นมชมพูหวานเย็นสูตรเปรม", nameEn: "Prem's Signature Pink Milk (Nom Yen)", price: 79, img: "เมนูร้าน/493473120_2528534147485932_1438962868243656304_n.jpg" },
        menu_7: { nameTh: "ปังปิ้งเนยราดโอวัลตินช็อกโกแลต", nameEn: "Ovaltine Chocolate Toast", price: 55, img: "เมนูร้าน/493540617_2527023530970327_8570458719034524791_n.jpg" }
    };

    const saveCart = () => {
        localStorage.setItem('premnomsod_cart', JSON.stringify(cart));
    };

    const updateCartBadge = () => {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
        if (totalItems > 0) {
            cartBadge.style.display = 'flex';
        } else {
            cartBadge.style.display = 'none';
        }
    };

    const openCart = () => {
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCart = () => {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    renderCart = () => {
        if (!cartItemsContainer) return;
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty-message">
                    <i class="fa-solid fa-shopping-basket"></i>
                    <p>${translations[currentLang].cart_empty || "ไม่มีสินค้าในตะกร้า"}</p>
                </div>
            `;
            cartTotalPrice.textContent = '0';
            return;
        }

        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const name = currentLang === 'th' ? item.nameTh : item.nameEn;

            const itemHtml = `
                <div class="cart-item">
                    <img src="${item.img}" alt="${name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${name}</h4>
                        <div class="cart-item-price">${item.price} ${translations[currentLang].currency}</div>
                    </div>
                    <div class="cart-item-control">
                        <button class="cart-control-btn minus-btn" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="cart-control-btn plus-btn" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.insertAdjacentHTML('beforeend', itemHtml);
        });

        cartTotalPrice.textContent = total;

        // Add control listeners
        cartItemsContainer.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                changeQuantity(id, -1);
            });
        });

        cartItemsContainer.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                changeQuantity(id, 1);
            });
        });
    };

    const changeQuantity = (id, amount) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += amount;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            saveCart();
            updateCartBadge();
            renderCart();
        }
    };

    const addToCart = (id) => {
        const itemData = menuItemsData[id];
        if (!itemData) return;

        const existingItem = cart.find(i => i.id === id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: id,
                nameTh: itemData.nameTh,
                nameEn: itemData.nameEn,
                price: itemData.price,
                img: itemData.img,
                quantity: 1
            });
        }

        saveCart();
        updateCartBadge();
        renderCart();
        openCart();
    };

    // Event Listeners for Cart
    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Bind Add Buttons
    document.querySelectorAll('.btn-add-cart').forEach((btn) => {
        const card = btn.closest('.menu-card');
        const imgContainer = card.querySelector('.menu-img-container');
        const menuId = imgContainer.getAttribute('data-menu-id');
        
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent opening lightbox
            addToCart(menuId);
        });
    });

    // Checkout button
    cartCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        
        // Clear Cart
        cart = [];
        saveCart();
        updateCartBadge();
        renderCart();
        closeCart();

        // Show Success Modal
        successModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Success Close Button
    successCloseBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Initialize Cart badge and drawer
    updateCartBadge();
    renderCart();

});
