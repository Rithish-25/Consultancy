const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables without showing the dotenv log line
dotenv.config({ quiet: true });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('mongo db connected successfully');
    } catch (err) {
        console.error('MongoDB Connection Error:', err.message);
        process.exit(1);
    }
};

connectDB();

const Product = require('./models/Product');

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/payments', require('./routes/payments'));

// Dynamic XML sitemap endpoint (includes live products from MongoDB)
app.get('/sitemap.xml', async (req, res) => {
    try {
        const siteUrl = (process.env.SITE_URL || 'https://canonball-fashions.onrender.com').replace(/\/$/, '');
        const staticRoutes = [
            { path: '/', changefreq: 'weekly', priority: '1.0' },
            { path: '/collections', changefreq: 'daily', priority: '0.9' },
            { path: '/collections?category=Men', changefreq: 'daily', priority: '0.8' },
            { path: '/collections?category=Women', changefreq: 'daily', priority: '0.8' },
            { path: '/collections?category=Kids', changefreq: 'daily', priority: '0.8' },
            { path: '/about', changefreq: 'monthly', priority: '0.7' },
        ];
        const products = await Product.find({}, '_id createdAt').lean();
        const escapeXml = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

        const urls = [
            ...staticRoutes.map(
                (r) => `  <url>\n    <loc>${escapeXml(siteUrl + r.path)}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
            ),
            ...products.map(
                (p) =>
                    `  <url>\n    <loc>${escapeXml(`${siteUrl}/collections/${p._id}`)}</loc>\n    ${
                        p.createdAt ? `<lastmod>${new Date(p.createdAt).toISOString().split('T')[0]}</lastmod>\n    ` : ''
                    }<changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
            ),
        ];

        res.header('Content-Type', 'application/xml');
        res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`);
    } catch (err) {
        console.error('Sitemap generation error:', err.message);
        res.status(500).send('Unable to generate sitemap');
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));