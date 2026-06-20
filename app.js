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
        
        menu_title_1: "นมสดร้อนต้นตำรับ",
        menu_desc_1: "นมสดแท้ 100% สตรีมร้อนจนได้ฟองนมนุ่มละมุน ดื่มง่าย อุ่นท้อง เหมาะสำหรับเริ่มต้นวันใหม่หรือผ่อนคลายยามค่ำคืน",
        menu_title_2: "นมสดเย็นรสหวานละมุน",
        menu_desc_2: "นมสดแท้แช่เย็นเจี๊ยบ ปรุงความหวานกลมกล่อมกำลังดี ดับร้อนได้อย่างยอดเยี่ยม หอมกลิ่นนมโคแท้เด่นชัด",
        menu_title_3: "ปังปิ้งเนยนมน้ำตาล",
        menu_desc_3: "ขนมปังแผ่นหนานุ่มปิ้งบนเตาถ่านจนได้ผิวนอกที่กรอบหอม ทาเนยแท้ชุ่มๆ ราดนมข้นหวานและโรยน้ำตาล อร่อยแบบคลาสสิก",
        menu_title_4: "ปังเย็นช็อกโกแลตเข้มข้น",
        menu_desc_4: "น้ำแข็งไสเกล็ดหิมะปั่นรสช็อกโกแลตเข้มข้น ท็อปปิ้งด้วยผงช็อกโกแลตภูเขาไฟ ขนมปังกรุบกรอบ และราดซอสช็อกโกแลตเยิ้มๆ",
        menu_title_5: "ปังปิ้งสังขยาใบเตยสด",
        menu_desc_5: "ขนมปังเตาถ่านกรอบนอกนุ่มใน ราดด้วยซอสสังขยาใบเตยสูตรกวนเองของทางร้าน หอมกลิ่นใบเตยแท้ รสชาติหวานมันลงตัว",
        menu_title_6: "ปังภูเขาไฟไมโล",
        menu_desc_6: "น้ำแข็งไสนมสดรสกลมกล่อม ราดด้วยนมข้นหวานและผงไมโลแบบจัดเต็ม พร้อมขนมปังเต๋าชิ้นพอดีคำด้านล่าง ทานเพลินเคี้ยวสนุก",
        menu_title_7: "สตรอว์เบอร์รีนมสดเย็น",
        menu_desc_7: "ซอสสตรอว์เบอร์รีเข้มข้นสูตรโฮมเมดที่มีเนื้อผลไม้เน้นๆ เลเยอร์ชั้นล่างสุด ราดทับด้วยนมสดแท้รสจืดเย็นจัด สดชื่นเปรี้ยวหวานลงตัว",
        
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
        
        contact_loc_label: "สถานที่ตั้ง & ที่จอดรถ",
        contact_loc_desc1: "ตั้งอยู่ใจกลางเมือง เดินทางสะดวกสบาย",
        contact_loc_desc2: "มีพื้นที่จอดรถกว้างขวางรองรับฟรีสำหรับลูกค้า",
        
        map_title: "พิกัดร้านเปรมนมสด",
        map_desc: "มาตามกลิ่นหอมของขนมปังเตาถ่านและนมสดแท้ได้เลย! ร้านของเราพร้อมต้อนรับคุณด้วยกลิ่นอายไม้แสนอบอุ่น",
        map_suffix: "(Google Maps จำลองเพื่อความสมบูรณ์ในการแสดงผล)",
        
        footer_caption: "เปรมนมสด - อร่อย หอม มัน อบอุ่นทุกครั้งที่มาเยือน",
        footer_copy: "© 2026 เปรมนมสด (Prem Fresh Milk). All Rights Reserved."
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
        
        menu_title_1: "Original Hot Fresh Milk",
        menu_desc_1: "100% fresh milk steamed to create a smooth, velvety foam. Easy to drink and stomach-warming, perfect for starting the day or winding down at night.",
        menu_title_2: "Iced Sweet Fresh Milk",
        menu_desc_2: "Chilled fresh milk with just the right amount of sweetness. Extremely refreshing and highlighting the aromatic dairy flavor.",
        menu_title_3: "Butter & Condensed Milk Toast",
        menu_desc_3: "Thick slice of soft bread charcoal-toasted to a golden brown. Slathered with premium butter, sweetened condensed milk, and a sprinkle of sugar. A classic favorite.",
        menu_title_4: "Rich Chocolate Shaved Ice",
        menu_desc_4: "A mountain of finely shaved chocolate ice, loaded with Milo powder, crisp toasted bread cubes, and a heavy drizzle of rich chocolate syrup.",
        menu_title_5: "Pandan Custard Charcoal Toast",
        menu_desc_5: "Crispy charcoal-toasted bread topped with our house-made pandan custard sauce. Wonderfully fragrant with pandan leaf extract and not overly sweet.",
        menu_title_6: "Milo Volcano Shaved Ice",
        menu_desc_6: "Shaved fresh milk ice drizzled with condensed milk and a generous mountain of Milo powder, sitting on crispy toast cubes. A fun and delicious treat.",
        menu_title_7: "Premium Iced Strawberry Milk",
        menu_desc_7: "Rich home-made strawberry compote with real fruit chunks at the bottom, topped with ice-cold premium fresh milk. Perfectly sweet, tart, and refreshing.",
        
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
        
        contact_loc_label: "Location & Parking",
        contact_loc_desc1: "Located in the city center with easy access",
        contact_loc_desc2: "Spacious complimentary parking area available for customers",
        
        map_title: "Prem Fresh Milk Location",
        map_desc: "Follow the aroma of toasted bread and fresh milk! Our cozy wooden cafe is ready to welcome you.",
        map_suffix: "(Mock Google Map for display purposes)",
        
        footer_caption: "Prem Fresh Milk - Delicious, rich, and warm in every visit.",
        footer_copy: "© 2026 Prem Fresh Milk. All Rights Reserved."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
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

});
