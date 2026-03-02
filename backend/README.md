# StyleStock PRO Backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB URI and JWT secret

4. Seed sample data:
```bash
npm run seed
```

This will create:
- 8 Products with full details (images, sizes, colors, SKUs)
- 6 Trends with AI confidence scores
- 4 Warehouses with inventory
- 200 Orders across 12 months

5. Start server:
```bash
npm run dev
```

## Admin Access

To access the admin dashboard, you need to manually set a user's role to 'admin' in MongoDB:

```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## API Endpoints

### Analytics (Admin Only)
- GET `/api/analytics/dashboard-summary` - Overall metrics
- GET `/api/analytics/region-demand` - Region-wise demand data
- GET `/api/analytics/seasonal-trend` - Seasonal trends
- GET `/api/analytics/top-products` - Top selling products
- GET `/api/analytics/warehouse-overview` - Warehouse inventory
- GET `/api/analytics/warehouse-suggestions` - Reallocation suggestions
