import os
import json
from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    client_id = db.Column(db.String(32), unique=True, nullable=False)
    salutation = db.Column(db.String(20), default='Monsieur')
    full_name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    gender = db.Column(db.String(30), default='Male')
    bio = db.Column(db.Text, default='Maison BAKRI Connoisseur dedicated to quiet luxury and timeless haute couture.')
    tier = db.Column(db.String(60), default='Bespoke Maison Connoisseur')
    member_since = db.Column(db.String(10), default='2026')
    salon = db.Column(db.String(120), default='Paris Atelier — Rue du Faubourg Saint-Honoré')
    concierge = db.Column(db.String(80), default='Mme. Geneviève Laurent')
    orders_count = db.Column(db.Integer, default=0)
    initials = db.Column(db.String(10), default='BK')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    orders = db.relationship('Order', backref='user', lazy=True)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            'id': self.client_id,
            'db_id': self.id,
            'salutation': self.salutation,
            'fullName': self.full_name,
            'email': self.email,
            'gender': self.gender,
            'bio': self.bio,
            'tier': self.tier,
            'memberSince': self.member_since,
            'salon': self.salon,
            'concierge': self.concierge,
            'ordersCount': self.orders_count,
            'initials': self.initials,
            'createdAt': self.created_at.isoformat() if self.created_at else None
        }

class Product(db.Model):
    __tablename__ = 'products'

    id = db.Column(db.String(50), primary_key=True)
    title = db.Column(db.String(160), nullable=False)
    category = db.Column(db.String(60), nullable=False)
    category_label = db.Column(db.String(80), nullable=False)
    price_usd = db.Column(db.Float, nullable=False)
    tag = db.Column(db.String(80), default='Atelier Commission')
    fabric = db.Column(db.String(160), nullable=False)
    image = db.Column(db.Text, nullable=False)
    hover_image = db.Column(db.Text, nullable=False)
    description = db.Column(db.Text, nullable=False)
    sizes_json = db.Column(db.Text, nullable=False)
    specs_json = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'category': self.category,
            'categoryLabel': self.category_label,
            'priceUSD': self.price_usd,
            'tag': self.tag,
            'fabric': self.fabric,
            'image': self.image,
            'hoverImage': self.hover_image,
            'description': self.description,
            'sizes': json.loads(self.sizes_json) if self.sizes_json else [],
            'specs': json.loads(self.specs_json) if self.specs_json else []
        }

class Order(db.Model):
    __tablename__ = 'orders'

    id = db.Column(db.Integer, primary_key=True)
    order_number = db.Column(db.String(32), unique=True, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    client_name = db.Column(db.String(120), nullable=False)
    client_email = db.Column(db.String(120), nullable=False)
    items_json = db.Column(db.Text, nullable=False)
    subtotal_usd = db.Column(db.Float, nullable=False)
    currency = db.Column(db.String(10), default='USD')
    shipping_address = db.Column(db.Text, nullable=False)
    shipping_city = db.Column(db.String(80), nullable=False)
    shipping_country = db.Column(db.String(80), nullable=False)
    shipping_phone = db.Column(db.String(40), nullable=True)
    delivery_notes = db.Column(db.Text, nullable=True)
    packaging_gift = db.Column(db.Boolean, default=True)
    gift_message = db.Column(db.Text, nullable=True)
    payment_method = db.Column(db.String(60), default='Centurion / Black Card')
    status = db.Column(db.String(60), default='In Atelier Hand-Pressing')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'orderNumber': self.order_number,
            'userId': self.user_id,
            'clientName': self.client_name,
            'clientEmail': self.client_email,
            'items': json.loads(self.items_json) if self.items_json else [],
            'subtotalUSD': self.subtotal_usd,
            'currency': self.currency,
            'shippingAddress': self.shipping_address,
            'shippingCity': self.shipping_city,
            'shippingCountry': self.shipping_country,
            'shippingPhone': self.shipping_phone,
            'deliveryNotes': self.delivery_notes,
            'packagingGift': self.packaging_gift,
            'giftMessage': self.gift_message,
            'paymentMethod': self.payment_method,
            'status': self.status,
            'createdAt': self.created_at.strftime('%B %d, %Y') if self.created_at else ''
        }

class Appointment(db.Model):
    __tablename__ = 'appointments'

    id = db.Column(db.Integer, primary_key=True)
    client_name = db.Column(db.String(120), nullable=False)
    client_email = db.Column(db.String(120), nullable=False)
    salon_location = db.Column(db.String(80), nullable=False)
    preferred_date = db.Column(db.String(40), nullable=False)
    service_type = db.Column(db.String(80), nullable=False)
    status = db.Column(db.String(40), default='Confirmed with Concierge')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'clientName': self.client_name,
            'clientEmail': self.client_email,
            'salonLocation': self.salon_location,
            'preferredDate': self.preferred_date,
            'serviceType': self.service_type,
            'status': self.status,
            'createdAt': self.created_at.isoformat() if self.created_at else ''
        }

class Newsletter(db.Model):
    __tablename__ = 'newsletter_subscribers'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
