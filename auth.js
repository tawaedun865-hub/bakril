/**
 * MAISON BAKRI — LUXURY AUTHENTICATION & PRIVATE CLIENT SALON ENGINE
 * Dual-Mode: Connects to Python/Flask REST API with instant fallback to LocalStorage
 */

const MaisonAuth = (() => {
  const SESSION_KEY = 'bakri_client_session';
  const USERS_KEY = 'bakri_registered_clients';

  // Default Prestige Connoisseur profile for testing & demonstration
  const DEMO_CLIENT = {
    id: 'MB-VIP-8821',
    salutation: 'Lord',
    fullName: 'Alistair Sterling',
    email: 'alistair@bakri-salon.com',
    password: 'MaisonBakri2026!',
    gender: 'Male',
    bio: 'Patron of haute couture and connoisseur of Italian silk tailoring and Savile Row heritage.',
    tier: 'Haute Connoisseur & Atelier Patron',
    memberSince: '2024',
    salon: 'Paris Atelier — Rue du Faubourg Saint-Honoré',
    concierge: 'Mme. Geneviève Laurent',
    interests: ['Haute Couture', 'Tailored Menswear', 'Italian Silk & Cashmere'],
    ordersCount: 2,
    initials: 'AS'
  };

  const SAMPLE_ORDERS = [
    {
      orderNumber: 'MB-2026-8942',
      items: [
        {
          id: 'bakri-01',
          title: 'The Obsidian Silk Tuxedo',
          size: '48 IT / 38 US',
          quantity: 1,
          priceUSD: 3850,
          image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop'
        }
      ],
      subtotalUSD: 3850,
      currency: 'USD',
      shippingAddress: '14 Place Vendôme, Suite 402, Paris, France',
      paymentMethod: 'Centurion / Black Card',
      status: 'In Atelier Hand-Pressing',
      createdAt: 'September 18, 2026'
    },
    {
      orderNumber: 'MB-2026-7731',
      items: [
        {
          id: 'bakri-06',
          title: 'The Sovereign Calfskin Weekender & Bag',
          size: 'One Size (48cm x 28cm x 24cm)',
          quantity: 1,
          priceUSD: 2850,
          image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop'
        }
      ],
      subtotalUSD: 2850,
      currency: 'USD',
      shippingAddress: '14 Place Vendôme, Suite 402, Paris, France',
      paymentMethod: 'Direct Swiss Wire Transfer',
      status: 'Dispatched White-Glove',
      createdAt: 'August 24, 2026'
    }
  ];

  // Initialize fallback storage
  const initStorage = () => {
    try {
      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      const demoIdx = users.findIndex(u => u.email.toLowerCase() === DEMO_CLIENT.email.toLowerCase());
      if (demoIdx === -1) {
        users.push(DEMO_CLIENT);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
      } else if (!users[demoIdx].gender || !users[demoIdx].bio) {
        users[demoIdx] = { ...DEMO_CLIENT, ...users[demoIdx] };
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
      }

      // Ensure demo orders exist in fallback storage
      const demoOrdersKey = `bakri_orders_${DEMO_CLIENT.email.toLowerCase()}`;
      if (!localStorage.getItem(demoOrdersKey)) {
        localStorage.setItem(demoOrdersKey, JSON.stringify(SAMPLE_ORDERS));
      }

      // Check current session
      const session = localStorage.getItem(SESSION_KEY);
      if (session) {
        const parsed = JSON.parse(session);
        if (!parsed.gender || !parsed.bio) {
          parsed.gender = parsed.gender || 'Male';
          parsed.bio = parsed.bio || 'Patron of haute couture and connoisseur of Italian silk tailoring and Savile Row heritage.';
          localStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
        }
      }
    } catch (e) {
      console.error('Storage initialization error:', e);
    }
  };

  initStorage();

  // Check if Flask Backend is answering
  const hasBackend = async () => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: { 'Accept': 'application/json' }
      });
      return res.status === 200 || res.status === 401;
    } catch {
      return false;
    }
  };

  // Get current active session
  const getCurrentUser = () => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      return null;
    }
  };

  // Helper to compute initials from full name
  const computeInitials = (name) => {
    if (!name) return 'BK';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Sign In logic (Dual-mode)
  const login = async (email, password) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanEmail || !cleanPass) {
      throw new Error('Please provide both your registered email and password.');
    }

    // Attempt backend first if available
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: cleanPass })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
        window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: data.user, action: 'login' } }));
        return data.user;
      } else if (res.status === 401 || res.status === 400) {
        const err = await res.json();
        throw new Error(err.error || 'Invalid connoisseur credentials.');
      }
    } catch (e) {
      if (e.message && !e.message.includes('fetch') && !e.message.includes('NetworkError')) {
        throw e;
      }
      // Network error or offline -> Fallback to localStorage
    }

    // LocalStorage fallback
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const match = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!match) {
      throw new Error('No private client dossier exists under this email.');
    }
    if (match.password !== cleanPass) {
      throw new Error('The password entered does not match our salon records.');
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(match));
    window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: match, action: 'login' } }));
    return match;
  };

  // Register New Connoisseur (Dual-mode)
  const register = async (userData) => {
    const cleanEmail = (userData.email || '').trim().toLowerCase();
    const cleanName = (userData.fullName || '').trim();
    const cleanPass = (userData.password || '').trim();

    if (!cleanName) throw new Error('Please enter your full legal name.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) throw new Error('Please enter a valid private email address.');
    if (!cleanPass || cleanPass.length < 6) throw new Error('Password must contain at least 6 characters.');

    // Attempt backend first
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          salutation: userData.salutation || 'Monsieur',
          fullName: cleanName,
          email: cleanEmail,
          password: cleanPass,
          gender: userData.gender || 'Prefer not to say',
          bio: userData.bio || 'Maison BAKRI Connoisseur dedicated to quiet luxury.',
          interests: userData.interests || ['Haute Couture']
        })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
        window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: data.user, action: 'register' } }));
        return data.user;
      } else {
        const err = await res.json();
        throw new Error(err.error || 'Registration failed.');
      }
    } catch (e) {
      if (e.message && !e.message.includes('fetch') && !e.message.includes('NetworkError')) {
        throw e;
      }
      // Network error or offline -> Fallback to localStorage
    }

    // LocalStorage fallback
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      throw new Error('An account with this email is already registered at Maison BAKRI.');
    }

    const initials = computeInitials(cleanName);
    const randomId = Math.floor(1000 + Math.random() * 9000);

    const newUser = {
      id: `MB-VIP-${randomId}`,
      salutation: userData.salutation || 'Monsieur',
      fullName: cleanName,
      email: cleanEmail,
      password: cleanPass,
      gender: userData.gender || 'Prefer not to say',
      bio: userData.bio || 'Maison BAKRI Connoisseur dedicated to quiet luxury and timeless haute couture.',
      tier: 'Bespoke Maison Connoisseur',
      memberSince: new Date().getFullYear().toString(),
      salon: userData.salon || 'Paris Atelier — Rue du Faubourg Saint-Honoré',
      concierge: 'Mme. Geneviève Laurent',
      interests: userData.interests || ['Haute Couture'],
      ordersCount: 0,
      initials: initials
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));

    window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: newUser, action: 'register' } }));
    return newUser;
  };

  // Update Profile (Dual-mode)
  const updateProfile = async (updatedData) => {
    const current = getCurrentUser();
    if (!current) throw new Error('No active client session found to update.');

    const cleanName = (updatedData.fullName !== undefined ? updatedData.fullName : current.fullName || '').trim();
    if (!cleanName) throw new Error('Legal name / Username cannot be empty.');
    const initials = computeInitials(cleanName);

    // Attempt backend first
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cleanName,
          salutation: updatedData.salutation !== undefined ? updatedData.salutation : current.salutation,
          gender: updatedData.gender !== undefined ? updatedData.gender : current.gender,
          bio: updatedData.bio !== undefined ? updatedData.bio : current.bio
        })
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
        window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: data.user, action: 'profile-updated' } }));
        return data.user;
      }
    } catch {
      // fallback
    }

    // LocalStorage fallback
    const updatedUser = {
      ...current,
      salutation: updatedData.salutation !== undefined ? updatedData.salutation : current.salutation,
      fullName: cleanName,
      gender: updatedData.gender !== undefined ? updatedData.gender : (current.gender || 'Prefer not to say'),
      bio: updatedData.bio !== undefined ? (updatedData.bio.trim() || 'Maison BAKRI Connoisseur.') : (current.bio || 'Maison BAKRI Connoisseur.'),
      initials: initials
    };

    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const userIdx = users.findIndex(u => u.email.toLowerCase() === current.email.toLowerCase());
    if (userIdx > -1) {
      users[userIdx] = { ...users[userIdx], ...updatedUser };
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

    window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: updatedUser, action: 'profile-updated' } }));
    return updatedUser;
  };

  // Sign Out (Dual-mode)
  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: null, action: 'logout' } }));
    return true;
  };

  // Get Client Orders (Dual-mode)
  const getOrders = async () => {
    const current = getCurrentUser();
    if (!current) return [];

    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        if (data.orders && data.orders.length > 0) {
          return data.orders;
        }
      }
    } catch {}

    // Fallback to local storage
    const ordersKey = `bakri_orders_${current.email.toLowerCase()}`;
    const localOrders = JSON.parse(localStorage.getItem(ordersKey) || '[]');
    if (localOrders.length === 0 && current.email.toLowerCase() === DEMO_CLIENT.email.toLowerCase()) {
      localStorage.setItem(ordersKey, JSON.stringify(SAMPLE_ORDERS));
      return SAMPLE_ORDERS;
    }
    return localOrders;
  };

  // Create Verified Order (Dual-mode, requires login)
  const createOrder = async (orderPayload) => {
    const current = getCurrentUser();
    if (!current) {
      throw new Error('Maison Privilège Required: Please sign in or request membership before placing an order.');
    }

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      if (res.ok) {
        const data = await res.json();
        // Update local session count
        current.ordersCount = (current.ordersCount || 0) + 1;
        localStorage.setItem(SESSION_KEY, JSON.stringify(current));
        window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: current, action: 'order-placed' } }));
        return data;
      } else {
        const err = await res.json();
        if (res.status === 401) {
          throw new Error(err.error || 'Authentication required.');
        }
      }
    } catch (e) {
      if (e.message && e.message.includes('Maison Privilège Required')) {
        throw e;
      }
    }

    // LocalStorage fallback
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `MB-2026-${randomCode}`;
    const newOrder = {
      orderNumber: orderNumber,
      items: orderPayload.items,
      subtotalUSD: orderPayload.subtotalUSD,
      currency: orderPayload.currency || 'USD',
      shippingAddress: `${orderPayload.shippingAddress}, ${orderPayload.shippingCity}, ${orderPayload.shippingCountry}`,
      shippingPhone: orderPayload.shippingPhone,
      deliveryNotes: orderPayload.deliveryNotes,
      packagingGift: orderPayload.packagingGift,
      giftMessage: orderPayload.giftMessage,
      paymentMethod: orderPayload.paymentMethod,
      status: 'In Atelier Hand-Pressing',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };

    const ordersKey = `bakri_orders_${current.email.toLowerCase()}`;
    const orders = JSON.parse(localStorage.getItem(ordersKey) || '[]');
    orders.unshift(newOrder);
    localStorage.setItem(ordersKey, JSON.stringify(orders));

    current.ordersCount = (current.ordersCount || 0) + 1;
    localStorage.setItem(SESSION_KEY, JSON.stringify(current));

    window.dispatchEvent(new CustomEvent('bakri-auth-changed', { detail: { user: current, action: 'order-placed' } }));
    return {
      order: newOrder,
      orderNumber: orderNumber,
      message: `Your bespoke commission #${orderNumber} has been received by our Paris dispatch salon.`
    };
  };

  // Password Strength Evaluator
  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, level: 'empty', label: 'Required' };
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) {
      return { score: 1, level: 'weak', label: 'Subtle (Consider uppercase or symbols)' };
    } else if (score <= 4) {
      return { score: 2, level: 'medium', label: 'Standard Luxury Security' };
    } else {
      return { score: 3, level: 'strong', label: 'Bespoke Grade (Vault Encryption)' };
    }
  };

  return {
    DEMO_CLIENT,
    getCurrentUser,
    hasBackend,
    login,
    register,
    updateProfile,
    logout,
    getOrders,
    createOrder,
    getPasswordStrength
  };
})();

// Attach to window
window.MaisonAuth = MaisonAuth;
