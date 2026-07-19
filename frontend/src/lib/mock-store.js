const placeholderImage =
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80';

export const storefront = {
  brand: {
    name: 'Velora',
    tagline: 'Elegant dresses for every moment worth remembering.',
    supportLine: '+880 1700 000 123',
    bkashNumber: '01700-000123',
    whatsapp: 'https://wa.me/8801700000123',
  },
  features: [
    { title: 'Quality Fabric', description: 'Carefully selected materials that drape beautifully and last.', icon: 'sparkles' },
    { title: 'Fast Delivery', description: 'Swift dispatch with clear order tracking and delivery updates.', icon: 'truck' },
    { title: 'Easy Returns', description: 'A straightforward exchange process that keeps customers confident.', icon: 'refresh' },
    { title: 'Secure Shopping', description: 'Safe checkout flows and duplicate payment safeguards.', icon: 'shield' },
  ],
  categories: [
    'Party Wear',
    'Casual',
    'Traditional',
    'Formal',
    'Bridal',
    'Mens Wear',
    'Seasonal Offers',
  ],
};

export const products = [
  {
    id: 'rose-garden-maxi',
    title: 'Rose Garden Maxi Dress',
    category: 'Party Wear',
    price: 8200,
    discountPrice: 6800,
    stock: 18,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blush', 'Ivory', 'Wine'],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'An elegant floral maxi dress with a fluid silhouette, tailored for evening gatherings and celebration dinners.',
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
  },
  {
    id: 'midnight-satin-slip',
    title: 'Midnight Satin Slip Dress',
    category: 'Formal',
    price: 9100,
    discountPrice: null,
    stock: 10,
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'Navy', 'Emerald'],
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A polished satin dress with a soft sheen and a graceful fall for formal events and dinner parties.',
    inStock: true,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
  {
    id: 'heritage-embroidered-kurti',
    title: 'Heritage Embroidered Kurti Set',
    category: 'Traditional',
    price: 5400,
    discountPrice: 4700,
    stock: 25,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Maroon', 'Olive', 'Cream'],
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'An embroidered kurti set crafted for festivals, family occasions, and everyday elegance.',
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
  },
  {
    id: 'breezy-linen-shirt-dress',
    title: 'Breezy Linen Shirt Dress',
    category: 'Casual',
    price: 4300,
    discountPrice: null,
    stock: 30,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sand', 'Sky', 'Olive'],
    images: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A lightweight shirt dress with clean tailoring for daily wear, travel, and casual office looks.',
    inStock: true,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
  {
    id: 'moonlit-bridal-gown',
    title: 'Moonlit Bridal Gown',
    category: 'Bridal',
    price: 16800,
    discountPrice: 14900,
    stock: 6,
    sizes: ['S', 'M', 'L'],
    colors: ['Ivory', 'Pearl'],
    images: [
      'https://images.unsplash.com/photo-1594552072238-1f19f20be539?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A romantic bridal gown with soft layers, designed for modern ceremonies and reception portraits.',
    inStock: true,
    featured: true,
    bestSeller: false,
    newArrival: false,
  },
  {
    id: 'summer-bloom-midi',
    title: 'Summer Bloom Midi Dress',
    category: 'Seasonal Offers',
    price: 3900,
    discountPrice: 3200,
    stock: 0,
    sizes: ['S', 'M', 'L'],
    colors: ['Coral', 'Blue', 'Lavender'],
    images: [
      'https://images.unsplash.com/photo-1506947411487-a56738267384?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A seasonal midi dress with a cheerful print for daytime outings and weekend plans.',
    inStock: false,
    featured: false,
    bestSeller: true,
    newArrival: true,
  },
  {
    id: 'pearl-pleated-wrap',
    title: 'Pearl Pleated Wrap Dress',
    category: 'Formal',
    price: 7600,
    discountPrice: null,
    stock: 14,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pearl', 'Silver', 'Rose'],
    images: [
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A polished wrap dress with pleated details and an adjustable fit for elegant occasions.',
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: true,
  },
  {
    id: 'orchid-silk-anarkali',
    title: 'Orchid Silk Anarkali',
    category: 'Traditional',
    price: 9800,
    discountPrice: 8600,
    stock: 9,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Orchid', 'Plum', 'Gold'],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A luxurious silk anarkali with a ceremonial feel for weddings, eid, and festive nights.',
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
  },
  {
    id: 'regal-ivory-sherwani',
    title: 'Regal Ivory Sherwani',
    category: 'Mens Wear',
    price: 12400,
    discountPrice: 11200,
    stock: 12,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Ivory', 'Champagne', 'Sand'],
    images: [
      'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A refined sherwani set with an ivory finish for weddings, receptions, and special family events.',
    inStock: true,
    featured: true,
    bestSeller: false,
    newArrival: true,
  },
  {
    id: 'linen-kurta-set',
    title: 'Linen Kurta Set',
    category: 'Mens Wear',
    price: 5900,
    discountPrice: null,
    stock: 20,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Stone', 'Off White', 'Olive'],
    images: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=80',
    ],
    description:
      'A breathable kurta set for festive gatherings, Friday prayers, and elevated everyday wear.',
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: true,
  },
];

export const productReviews = {
  'rose-garden-maxi': [
    {
      id: 'r-1',
      name: 'Nusrat Jahan',
      date: '2026-06-18',
      rating: 5,
      comment: 'Beautiful fabric and the fit was exactly as expected.',
    },
    {
      id: 'r-2',
      name: 'Ayesha Rahman',
      date: '2026-05-07',
      rating: 5,
      comment: 'The dress looked premium in person and arrived quickly.',
    },
  ],
  'midnight-satin-slip': [
    {
      id: 'r-3',
      name: 'Mim Akter',
      date: '2026-06-29',
      rating: 5,
      comment: 'The satin finish is gorgeous and perfect for evening events.',
    },
    {
      id: 'r-4',
      name: 'Sadia Ahmed',
      date: '2026-05-22',
      rating: 4,
      comment: 'Stylish and elegant with a very flattering cut.',
    },
  ],
  'heritage-embroidered-kurti': [
    {
      id: 'r-5',
      name: 'Tahmina Sultana',
      date: '2026-04-15',
      rating: 5,
      comment: 'Perfect for family gatherings and the embroidery stands out beautifully.',
    },
  ],
  'breezy-linen-shirt-dress': [
    {
      id: 'r-6',
      name: 'Farzana Khan',
      date: '2026-06-05',
      rating: 4,
      comment: 'Lightweight, breathable, and great for daily wear.',
    },
  ],
};

export const orders = [
  {
    id: 'ord-1001',
    userId: 'user-1',
    createdAt: '2026-07-12T10:22:00Z',
    paymentMethod: 'bKash',
    transactionId: 'BK-551200',
    amount: 14750,
    status: 'Processing',
    items: [
      { productId: 'rose-garden-maxi', title: 'Rose Garden Maxi Dress', quantity: 1, size: 'M', color: 'Blush', price: 6800 },
      { productId: 'pearl-pleated-wrap', title: 'Pearl Pleated Wrap Dress', quantity: 1, size: 'S', color: 'Pearl', price: 7600 },
    ],
    customer: {
      name: 'Amina Rahman',
      phone: '+880 1700 111 222',
      address: 'House 21, Road 7, Dhanmondi, Dhaka',
    },
  },
  {
    id: 'ord-1002',
    userId: 'user-1',
    createdAt: '2026-06-28T14:30:00Z',
    paymentMethod: 'WhatsApp',
    transactionId: null,
    amount: 8600,
    status: 'Delivered',
    items: [
      { productId: 'orchid-silk-anarkali', title: 'Orchid Silk Anarkali', quantity: 1, size: 'L', color: 'Gold', price: 8600 },
    ],
    customer: {
      name: 'Amina Rahman',
      phone: '+880 1700 111 222',
      address: 'House 21, Road 7, Dhanmondi, Dhaka',
    },
  },
  {
    id: 'ord-1003',
    userId: 'user-2',
    createdAt: '2026-07-01T09:05:00Z',
    paymentMethod: 'WhatsApp',
    transactionId: null,
    amount: 4700,
    status: 'Shipped',
    items: [
      { productId: 'heritage-embroidered-kurti', title: 'Heritage Embroidered Kurti Set', quantity: 1, size: 'XL', color: 'Maroon', price: 4700 },
    ],
    customer: {
      name: 'Nadia Islam',
      phone: '+880 1711 222 333',
      address: 'Uttara, Dhaka',
    },
  },
];

export const users = [
  {
    id: 'user-1',
    name: 'Amina Rahman',
    email: 'amina@velora.shop',
    role: 'Registered User',
    phone: '+880 1700 111 222',
    address: 'House 21, Road 7, Dhanmondi, Dhaka',
  },
  {
    id: 'user-2',
    name: 'Nadia Islam',
    email: 'nadia@velora.shop',
    role: 'Registered User',
    phone: '+880 1711 222 333',
    address: 'Uttara, Dhaka',
  },
  {
    id: 'admin-1',
    name: 'Shop Admin',
    email: 'admin@velora.shop',
    role: 'Admin',
    phone: '+880 1800 333 444',
    address: 'Velora HQ, Dhaka',
  },
];

export const featuredReviews = [
  {
    id: 'fr-1',
    name: 'Amina Rahman',
    rating: 5,
    comment: 'Every order feels premium. The product photography matches reality well.',
    date: '2026-07-10',
  },
  {
    id: 'fr-2',
    name: 'Nadia Islam',
    rating: 5,
    comment: 'The size guide and product details made it easy to order confidently.',
    date: '2026-07-08',
  },
  {
    id: 'fr-3',
    name: 'Mim Akter',
    rating: 4,
    comment: 'Fast delivery and beautiful packaging. I will order again.',
    date: '2026-07-03',
  },
  {
    id: 'fr-4',
    name: 'Tahmina Sultana',
    rating: 5,
    comment: 'The fabrics and finish feel expensive without being overly flashy.',
    date: '2026-06-30',
  },
];

export function formatCurrency(value) {
  return `BDT ${Number(value).toLocaleString('en-US')}`;
}

export function getFeaturedProducts() {
  return products.filter((product) => product.inStock).slice(0, 12);
}

export function searchProducts({ search = '', category = '', page = 1, limit = 9 } = {}) {
  const term = search.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesSearch =
      !term ||
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    const matchesCategory = !category || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  return {
    items: filtered.slice(start, start + limit),
    total,
    totalPages,
  };
}

export function getProductById(id) {
  return products.find((product) => product.id === id) || null;
}

export function getProductReviews(id) {
  return productReviews[id] || featuredReviews.slice(0, 4);
}

export function getDashboardSummary() {
  const totalRevenue = orders
    .filter((order) => ['Processing', 'Shipped', 'Delivered'].includes(order.status))
    .reduce((sum, order) => sum + order.amount, 0);

  return {
    totalRevenue,
    totalProducts: products.length,
    totalOrders: orders.length,
    totalUsers: users.length,
  };
}

export function getMonthlySales() {
  return [
    { month: 'Aug', revenue: 54000 },
    { month: 'Sep', revenue: 62000 },
    { month: 'Oct', revenue: 58000 },
    { month: 'Nov', revenue: 70000 },
    { month: 'Dec', revenue: 86000 },
    { month: 'Jan', revenue: 74000 },
    { month: 'Feb', revenue: 68000 },
    { month: 'Mar', revenue: 73000 },
    { month: 'Apr', revenue: 81000 },
    { month: 'May', revenue: 92000 },
    { month: 'Jun', revenue: 97000 },
    { month: 'Jul', revenue: 104000 },
  ];
}

export function getOrderById(id) {
  return orders.find((order) => order.id === id) || null;
}

export function getTrackSteps(status) {
  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const currentIndex = steps.indexOf(status);
  return steps.map((step, index) => ({
    step,
    completed: index <= currentIndex,
    active: index === currentIndex,
  }));
}

export function isDuplicateTransactionId(trxId) {
  if (!trxId) {
    return false;
  }

  return orders.some((order) => order.transactionId === trxId);
}

export function createOrderId() {
  return `ord-${Math.floor(Date.now() / 1000)}`;
}

export function buildWhatsAppMessage(orderSummary) {
  const lines = [
    'Hello Velora, I would like to confirm this order:',
    `Items: ${orderSummary.items.map((item) => `${item.title} x${item.quantity}`).join(', ')}`,
    `Amount: ${formatCurrency(orderSummary.amount)}`,
    `Payment: ${orderSummary.paymentMethod}`,
  ];

  return encodeURIComponent(lines.join('\n'));
}

export function getFavorites() {
  return products.filter((product) => product.bestSeller || product.featured).slice(0, 4);
}

export function getDashboardOrders() {
  return orders;
}

export function getAdminUsers() {
  return users;
}

export function getAdminProducts() {
  return products;
}

export { placeholderImage };
