import json
from models import db, User, Product, Order

PRODUCTS_DATA = [
    {
        "id": "bakri-01",
        "title": "The Obsidian Silk Tuxedo",
        "category": "menswear",
        "category_label": "Tailored Menswear",
        "price_usd": 3850,
        "tag": "Couture Edition",
        "fabric": "100% Como Silk & Virgin Wool",
        "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop",
        "description": "Hand-tailored in our Milan salon. Features sculpted silk-satin peak lapels, horn buttons, and breathable Bemberg cupro lining for supreme red-carpet poise.",
        "sizes": ["46 IT / 36 US", "48 IT / 38 US", "50 IT / 40 US", "52 IT / 42 US", "Bespoke Fitting"],
        "specs": ["Origin: Milan, Italy", "Dry Clean Only by Specialist", "Includes Signature Velvet Hanger & Garment Bag"]
    },
    {
        "id": "bakri-02",
        "title": "Astral Draped Velvet Gala Gown",
        "category": "womenswear",
        "category_label": "Haute Couture",
        "price_usd": 4600,
        "tag": "Runway Piece",
        "fabric": "Mulberry Silk Velvet & Chiffon",
        "image": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
        "description": "An architectural silhouette sculpted with liquid midnight-noir velvet. Features an asymmetric shoulder drape and hand-stitched internal corset support.",
        "sizes": ["FR 34 / US 2", "FR 36 / US 4", "FR 38 / US 6", "FR 40 / US 8", "Made-to-Measure"],
        "specs": ["Origin: Paris Atelier", "Hand-applied crystal micro-embroidery", "Complimentary White-Glove Pressing"]
    },
    {
        "id": "bakri-03",
        "title": "Loro Piana Cashmere Double Overcoat",
        "category": "cashmere",
        "category_label": "Silk & Cashmere",
        "price_usd": 5200,
        "tag": "Heirloom Release",
        "fabric": "100% 14-Micron Unspun Cashmere",
        "image": "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1000&auto=format&fit=crop",
        "description": "Featherweight yet exceptionally insulating double-faced cashmere overcoat. Tailored with unlined drop shoulders and a removable genuine shearling collar.",
        "sizes": ["S / 48 IT", "M / 50 IT", "L / 52 IT", "XL / 54 IT"],
        "specs": ["Origin: Biella, Italy", "Hand-buffed Buffalo Horn Buttons", "Rain & Stain Repellent Storm System®"]
    },
    {
        "id": "bakri-04",
        "title": "Aurelia Chantilly Lace & Silk Gown",
        "category": "couture",
        "category_label": "Haute Couture",
        "price_usd": 6400,
        "tag": "Numbered 1 of 25",
        "fabric": "French Chantilly Lace & Organza",
        "image": "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
        "description": "Intricately constructed with over 80 hours of hand-appliqué lace upon ethereal layers of silk organza. Designed for royal galas and premiere events.",
        "sizes": ["FR 36 / US 4", "FR 38 / US 6", "FR 40 / US 8", "Bespoke Bridal / Gala"],
        "specs": ["Numbered Certificate of Authenticity", "Private Fitting with Master Draper Included", "Archival Keepsake Box"]
    },
    {
        "id": "bakri-05",
        "title": "The Grand Savile Double-Breasted Suit",
        "category": "menswear",
        "category_label": "Tailored Menswear",
        "price_usd": 3400,
        "tag": "Signature Cut",
        "fabric": "Super 180s Tasmanian Merino Wool",
        "image": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop",
        "description": "Timeless 6x2 double-breasted silhouette with broad peak lapels and roped shoulder construction. Woven from ultra-fine Super 180s wool for a fluid drape.",
        "sizes": ["46 IT", "48 IT", "50 IT", "52 IT", "54 IT"],
        "specs": ["Origin: London / Milan Studio", "Full Canvas Construction", "Hand-sewn Milanese Lapel Buttonhole"]
    },
    {
        "id": "bakri-06",
        "title": "The Sovereign Calfskin Weekender & Bag",
        "category": "accessories",
        "category_label": "Leather & Accessories",
        "price_usd": 2850,
        "tag": "Artisanal Leather",
        "fabric": "Full-Grain Tuscan Box Calfskin",
        "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop",
        "description": "Handcrafted in Florence using vegetable-tanned full-grain calf leather. Accented with 24k champagne-gold plated solid brass hardware and suede lining.",
        "sizes": ["One Size (48cm x 28cm x 24cm)"],
        "specs": ["Origin: Florence, Italy", "Hand-painted Edge Dyeing", "Complimentary Hot-Stamped Monogramming"]
    },
    {
        "id": "bakri-07",
        "title": "Sculpted Cashmere & Silk Turtleneck",
        "category": "cashmere",
        "category_label": "Silk & Cashmere",
        "price_usd": 1650,
        "tag": "Essential Luxury",
        "fabric": "70% Mongolian Cashmere, 30% Mulberry Silk",
        "image": "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop",
        "description": "Seamlessly knitted using Japanese wholegarment technology with zero waste. Cloud-soft against the skin with refined ribbed collar and cuffs.",
        "sizes": ["XS", "S", "M", "L", "XL"],
        "specs": ["Origin: Umbria, Italy", "Ultra-light 18-gauge knit", "Pilling-resistant treated yarn"]
    },
    {
        "id": "bakri-08",
        "title": "Verona Silk Charmeuse Bias Evening Slip",
        "category": "womenswear",
        "category_label": "Haute Couture",
        "price_usd": 2400,
        "tag": "Evening Salon",
        "fabric": "Heavyweight 22-Momme Silk Charmeuse",
        "image": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop",
        "hover_image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
        "description": "Cut on the true bias for a liquid, serpentine drape that flatters the natural feminine form. Detailed with adjustable silk-satin rouleau straps.",
        "sizes": ["FR 34", "FR 36", "FR 38", "FR 40", "FR 42"],
        "specs": ["Origin: Lake Como, Italy", "French Seam Internal Finish", "Signature Gold-Plated Chain Hem Weight"]
    }
]

def seed_database():
    # 1. Seed Products if table is empty
    if Product.query.count() == 0:
        print("[SEEDS] Populating Maison BAKRI curated haute couture catalog...")
        for p in PRODUCTS_DATA:
            product = Product(
                id=p["id"],
                title=p["title"],
                category=p["category"],
                category_label=p["category_label"],
                price_usd=p["price_usd"],
                tag=p["tag"],
                fabric=p["fabric"],
                image=p["image"],
                hover_image=p["hover_image"],
                description=p["description"],
                sizes_json=json.dumps(p["sizes"]),
                specs_json=json.dumps(p["specs"])
            )
            db.session.add(product)
        db.session.commit()
        print(f"[SEEDS] {len(PRODUCTS_DATA)} luxury products seeded successfully.")

    # 2. Seed Default VIP Client: Lord Alistair Sterling
    demo_user = User.query.filter_by(email="alistair@bakri-salon.com").first()
    if not demo_user:
        print("[SEEDS] Creating Prestige Connoisseur profile for Lord Alistair Sterling...")
        demo_user = User(
            client_id="MB-VIP-8821",
            salutation="Lord",
            full_name="Alistair Sterling",
            email="alistair@bakri-salon.com",
            gender="Male",
            bio="Patron of haute couture and connoisseur of fine Italian silk tailoring and Savile Row heritage.",
            tier="Haute Connoisseur & Atelier Patron",
            member_since="2024",
            salon="Paris Atelier — Rue du Faubourg Saint-Honoré",
            concierge="Mme. Geneviève Laurent",
            orders_count=2,
            initials="AS"
        )
        demo_user.set_password("MaisonBakri2026!")
        db.session.add(demo_user)
        db.session.commit()

        # Seed sample past commission orders for Lord Alistair
        sample_order_1 = Order(
            order_number="MB-2026-8942",
            user_id=demo_user.id,
            client_name="Lord Alistair Sterling",
            client_email="alistair@bakri-salon.com",
            items_json=json.dumps([
                {
                    "id": "bakri-01",
                    "title": "The Obsidian Silk Tuxedo",
                    "size": "48 IT / 38 US",
                    "quantity": 1,
                    "priceUSD": 3850,
                    "image": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop"
                }
            ]),
            subtotal_usd=3850,
            currency="USD",
            shipping_address="14 Place Vendôme, Suite 402",
            shipping_city="Paris",
            shipping_country="France",
            shipping_phone="+33 1 42 68 55 00",
            delivery_notes="White-glove courier delivery to private salon concierge.",
            packaging_gift=True,
            gift_message="For the Paris Autumn Gala preview.",
            payment_method="Centurion / Black Card",
            status="In Atelier Hand-Pressing"
        )

        sample_order_2 = Order(
            order_number="MB-2026-7731",
            user_id=demo_user.id,
            client_name="Lord Alistair Sterling",
            client_email="alistair@bakri-salon.com",
            items_json=json.dumps([
                {
                    "id": "bakri-06",
                    "title": "The Sovereign Calfskin Weekender & Bag",
                    "size": "One Size (48cm x 28cm x 24cm)",
                    "quantity": 1,
                    "priceUSD": 2850,
                    "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop"
                }
            ]),
            subtotal_usd=2850,
            currency="USD",
            shipping_address="14 Place Vendôme, Suite 402",
            shipping_city="Paris",
            shipping_country="France",
            shipping_phone="+33 1 42 68 55 00",
            delivery_notes="Personal delivery with signature hot-stamped monogram.",
            packaging_gift=True,
            gift_message="Commemorating the Grand Savile release.",
            payment_method="Direct Swiss Wire Transfer",
            status="Dispatched White-Glove"
        )

        db.session.add(sample_order_1)
        db.session.add(sample_order_2)
        db.session.commit()
        print("[SEEDS] Demo VIP Client & past commission history seeded successfully.")
