import os
import json
import random
from datetime import datetime
from flask import Flask, request, jsonify, session, send_from_directory, abort
from models import db, User, Product, Order, Appointment, Newsletter
from seed_data import seed_database

app = Flask(__name__, static_folder='.', static_url_path='')
app.config['SECRET_KEY'] = 'maison_bakri_haute_couture_private_key_2026'

# Configure SQLite Database in the local directory
db_dir = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(db_dir, 'bakri.db')
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

with app.app_context():
    db.create_all()
    seed_database()

# ==============================================================================
# STATIC ASSET ROUTING
# ==============================================================================
@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/login')
@app.route('/login.html')
def serve_login():
    return send_from_directory('.', 'login.html')

# ==============================================================================
# AUTHENTICATION & CLIENT PROFILE REST API
# ==============================================================================
@app.route('/api/auth/register', methods=['POST'])
def api_register():
    data = request.get_json() or {}
    clean_email = (data.get('email') or '').strip().lower()
    clean_name = (data.get('fullName') or '').strip()
    clean_password = (data.get('password') or '').strip()
    salutation = data.get('salutation', 'Monsieur')
    gender = data.get('gender', 'Prefer not to say')
    bio = (data.get('bio') or 'Maison BAKRI Connoisseur dedicated to quiet luxury.').strip()

    if not clean_name:
        return jsonify({'error': 'Please provide your full legal name.'}), 400
    if not clean_email or '@' not in clean_email:
        return jsonify({'error': 'Please provide a valid private email address.'}), 400
    if len(clean_password) < 6:
        return jsonify({'error': 'Secret key must contain at least 6 characters.'}), 400

    if User.query.filter_by(email=clean_email).first():
        return jsonify({'error': 'A client dossier is already registered under this email.'}), 409

    # Generate Monogram initials & random VIP Client ID
    parts = clean_name.split()
    initials = (parts[0][0] + parts[-1][0]).upper() if len(parts) > 1 else clean_name[:2].upper()
    client_id = f"MB-VIP-{random.randint(1000, 9999)}"

    user = User(
        client_id=client_id,
        salutation=salutation,
        full_name=clean_name,
        email=clean_email,
        gender=gender,
        bio=bio,
        tier='Bespoke Maison Connoisseur',
        member_since=str(datetime.utcnow().year),
        salon=data.get('salon', 'Paris Atelier — Rue du Faubourg Saint-Honoré'),
        concierge='Mme. Geneviève Laurent',
        orders_count=0,
        initials=initials
    )
    user.set_password(clean_password)
    db.session.add(user)
    db.session.commit()

    session['user_id'] = user.id
    return jsonify({'user': user.to_dict(), 'message': f'Bienvenue à la Maison BAKRI, {salutation} {clean_name}.'}), 201

@app.route('/api/auth/login', methods=['POST'])
def api_login():
    data = request.get_json() or {}
    clean_email = (data.get('email') or '').strip().lower()
    clean_password = (data.get('password') or '').strip()

    if not clean_email or not clean_password:
        return jsonify({'error': 'Please provide both your registered email and secret key.'}), 400

    user = User.query.filter_by(email=clean_email).first()
    if not user or not user.check_password(clean_password):
        return jsonify({'error': 'Invalid credentials. Please verify your connoisseur email and secret key.'}), 401

    session['user_id'] = user.id
    return jsonify({'user': user.to_dict(), 'message': f'Welcome back to the Maison, {user.salutation} {user.full_name}.'})

@app.route('/api/auth/logout', methods=['POST'])
def api_logout():
    session.pop('user_id', None)
    return jsonify({'success': True, 'message': 'You have safely exited the Private Client Salon.'})

@app.route('/api/auth/me', methods=['GET'])
def api_me():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'user': None})
    user = User.query.get(user_id)
    if not user:
        session.pop('user_id', None)
        return jsonify({'user': None})
    return jsonify({'user': user.to_dict()})

@app.route('/api/auth/profile', methods=['PUT'])
def api_update_profile():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'error': 'Authentication required.'}), 401

    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found.'}), 404

    data = request.get_json() or {}
    if 'fullName' in data and data['fullName'].strip():
        user.full_name = data['fullName'].strip()
        parts = user.full_name.split()
        user.initials = (parts[0][0] + parts[-1][0]).upper() if len(parts) > 1 else user.full_name[:2].upper()

    if 'salutation' in data:
        user.salutation = data['salutation']
    if 'gender' in data:
        user.gender = data['gender']
    if 'bio' in data:
        user.bio = data['bio'].strip()

    db.session.commit()
    return jsonify({'user': user.to_dict(), 'message': 'Bespoke dossier updated successfully.'})

# ==============================================================================
# CATALOG & PRODUCTS API
# ==============================================================================
@app.route('/api/products', methods=['GET'])
def api_products():
    category = request.args.get('category')
    search = request.args.get('search', '').strip().lower()

    query = Product.query
    if category and category != 'all':
        query = query.filter_by(category=category)

    products = query.all()
    results = []
    for p in products:
        p_dict = p.to_dict()
        if search:
            text = f"{p_dict['title']} {p_dict['fabric']} {p_dict['description']}".lower()
            if search not in text:
                continue
        results.append(p_dict)

    return jsonify({'products': results, 'total': len(results)})

@app.route('/api/products/<product_id>', methods=['GET'])
def api_product_detail(product_id):
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Garment not found in archival catalog.'}), 404
    return jsonify({'product': product.to_dict()})

# ==============================================================================
# ORDERS & COMMERCE API (MANDATORY LOGIN ENFORCED)
# ==============================================================================
@app.route('/api/orders', methods=['POST'])
def api_create_order():
    # STRICT AUTHENTICATION GATE
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({
            'error': 'Maison Privilège Required: Please sign in or request membership to commission your order.',
            'authRequired': True
        }), 401

    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'Client dossier not found.'}), 401

    data = request.get_json() or {}
    items = data.get('items', [])
    if not items:
        return jsonify({'error': 'Your shopping bag is empty.'}), 400

    shipping_address = (data.get('shippingAddress') or '').strip()
    shipping_city = (data.get('shippingCity') or '').strip()
    shipping_country = (data.get('shippingCountry') or '').strip()
    shipping_phone = (data.get('shippingPhone') or '').strip()

    if not shipping_address or not shipping_city or not shipping_country:
        return jsonify({'error': 'Please provide your full private delivery address.'}), 400

    subtotal_usd = float(data.get('subtotalUSD') or sum(item.get('priceUSD', 0) * item.get('quantity', 1) for item in items))
    order_number = f"MB-2026-{random.randint(1000, 9999)}"

    order = Order(
        order_number=order_number,
        user_id=user.id,
        client_name=f"{user.salutation} {user.full_name}",
        client_email=user.email,
        items_json=json.dumps(items),
        subtotal_usd=subtotal_usd,
        currency=data.get('currency', 'USD'),
        shipping_address=shipping_address,
        shipping_city=shipping_city,
        shipping_country=shipping_country,
        shipping_phone=shipping_phone,
        delivery_notes=data.get('deliveryNotes', 'White-glove private courier delivery.'),
        packaging_gift=data.get('packagingGift', True),
        gift_message=data.get('giftMessage', ''),
        payment_method=data.get('paymentMethod', 'Centurion / Black Card'),
        status='In Atelier Hand-Pressing'
    )

    user.orders_count += 1
    db.session.add(order)
    db.session.commit()

    return jsonify({
        'order': order.to_dict(),
        'orderNumber': order_number,
        'message': f'Your bespoke commission #{order_number} has been received by our Paris dispatch salon.',
        'user': user.to_dict()
    }), 201

@app.route('/api/orders', methods=['GET'])
def api_get_orders():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'error': 'Authentication required to view private commissions.'}), 401

    orders = Order.query.filter_by(user_id=user_id).order_by(Order.created_at.desc()).all()
    return jsonify({'orders': [o.to_dict() for o in orders], 'total': len(orders)})

# ==============================================================================
# ATELIER APPOINTMENTS & SALON CONSULTATIONS
# ==============================================================================
@app.route('/api/appointments', methods=['POST'])
def api_create_appointment():
    data = request.get_json() or {}
    name = (data.get('clientName') or '').strip()
    email = (data.get('clientEmail') or '').strip()
    salon = (data.get('salonLocation') or 'Paris Atelier').strip()
    date = (data.get('preferredDate') or '').strip()
    service = (data.get('serviceType') or 'Bespoke Haute Couture Fitting').strip()

    if not name or not email or not date:
        return jsonify({'error': 'Please provide your full name, email, and preferred salon date.'}), 400

    appt = Appointment(
        client_name=name,
        client_email=email,
        salon_location=salon,
        preferred_date=date,
        service_type=service
    )
    db.session.add(appt)
    db.session.commit()

    return jsonify({
        'appointment': appt.to_dict(),
        'message': f'VIP Atelier Consultation confirmed for {name} at our {salon} salon.'
    }), 201

# ==============================================================================
# NEWSLETTER SUBSCRIPTION
# ==============================================================================
@app.route('/api/newsletter', methods=['POST'])
def api_newsletter():
    data = request.get_json() or {}
    email = (data.get('email') or '').strip().lower()
    if not email or '@' not in email:
        return jsonify({'error': 'Please provide a valid email.'}), 400

    if not Newsletter.query.filter_by(email=email).first():
        sub = Newsletter(email=email)
        db.session.add(sub)
        db.session.commit()

    return jsonify({'message': f'Access granted. Seasonal lookbook dispatch scheduled for {email}.'})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"================================================================")
    print(f"  MAISON BAKRI | HAUTE COUTURE & LUXURY READY-TO-WEAR ENGINE")
    print(f"  Server online at: http://127.0.0.1:{port}")
    print(f"================================================================")
    app.run(host='127.0.0.1', port=port, debug=True)
