# Deployment Guide

## 🚀 Deployment Options

### Option 1: Heroku (Recommended for Beginners)

#### Prerequisites
- Heroku account (free tier available)
- Git installed
- Heroku CLI installed

#### Steps

1. **Create Heroku app**
   ```bash
   heroku create your-app-name
   ```

2. **Add MongoDB (MongoDB Atlas)**
   - Go to MongoDB Atlas and create a cluster
   - Get connection string
   - Set environment variable:
   ```bash
   heroku config:set MONGODB_URI="your-connection-string"
   ```

3. **Set other environment variables**
   ```bash
   heroku config:set JWT_SECRET="your-secret-key"
   heroku config:set NODE_ENV="production"
   heroku config:set CORS_ORIGIN="your-frontend-url"
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Seed database** (first time only)
   ```bash
   heroku run npm run seed
   ```

---

### Option 2: Railway

1. **Connect GitHub repository**
2. **Create new service from GitHub**
3. **Add MongoDB plugin**
4. **Set environment variables**
5. **Deploy**

---

### Option 3: AWS (EC2)

#### Instance Setup
1. Create EC2 instance (Ubuntu 20.04 LTS)
2. Connect via SSH
3. Install Node.js and MongoDB

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MongoDB (or use MongoDB Atlas)
sudo apt-get install -y mongodb

# Clone repository
git clone your-repo-url
cd server
npm install
```

4. **Set environment variables**
```bash
export MONGODB_URI="mongodb://localhost:27017/shop"
export JWT_SECRET="your-secret-key"
export NODE_ENV="production"
```

5. **Start server with PM2**
```bash
npm install -g pm2
pm2 start server.js --name "shop-api"
pm2 save
pm2 startup
```

---

### Option 4: Docker + Any Host

#### Create Dockerfile

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

#### Create docker-compose.yml

```yaml
version: '3.8'

services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongodb:27017/shop
      - JWT_SECRET=${JWT_SECRET}
      - NODE_ENV=production
    depends_on:
      - mongodb

  mongodb:
    image: mongo:5
    volumes:
      - mongo_data:/data/db
    ports:
      - "27017:27017"

volumes:
  mongo_data:
```

#### Deploy

```bash
docker-compose up -d
```

---

## 📋 Pre-Deployment Checklist

- [ ] Update `JWT_SECRET` to strong random value
- [ ] Set `NODE_ENV=production`
- [ ] Use MongoDB Atlas or managed MongoDB
- [ ] Set `CORS_ORIGIN` to frontend URL
- [ ] Enable HTTPS/SSL
- [ ] Set up environment variables securely
- [ ] Test all endpoints before deploying
- [ ] Set up logging/monitoring
- [ ] Create database backup strategy

---

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` file
   - Use `.env.example` template
   - Rotate `JWT_SECRET` periodically

2. **Database Security**
   - Use strong database passwords
   - Enable authentication
   - Restrict IP whitelist on MongoDB Atlas
   - Regular backups

3. **API Security**
   - HTTPS only
   - Rate limiting
   - Request validation
   - CORS configured properly

4. **Monitoring**
   - Set up error logging (Sentry)
   - Monitor performance
   - Alert on failures
   - Log all API requests

---

## 📊 Monitoring & Maintenance

### Error Tracking (Sentry)

```bash
npm install @sentry/node
```

```javascript
// In server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: process.env.SENTRY_DSN });
app.use(Sentry.Handlers.errorHandler());
```

### Performance Monitoring

Use tools like:
- DataDog
- New Relic
- PM2 Plus
- CloudWatch (if AWS)

### Database Backup

```bash
# Backup MongoDB
mongodump --uri "mongodb://..." --out backup/

# Restore MongoDB
mongorestore --uri "mongodb://..." backup/
```

---

## 🚨 Troubleshooting

### Server Won't Start
- Check Node.js version: `node --version`
- Check MongoDB connection
- Verify environment variables
- Check logs: `pm2 logs`

### High Memory Usage
- Check for memory leaks
- Restart application: `pm2 restart shop-api`
- Monitor with: `pm2 monit`

### Database Connection Issues
- Verify MongoDB URI
- Check network/firewall
- Test connection: `mongo <connection-string>`

### CORS Errors
- Check `CORS_ORIGIN` in .env
- Must match exact frontend URL (include protocol)
- For multiple origins, use: `CORS_ORIGIN=http://localhost:3000,https://yourdomain.com`

---

## 📈 Scaling

As traffic grows:

1. **Database**
   - Add indexes
   - Set up replication
   - Use sharding for large datasets

2. **API Server**
   - Use load balancer (nginx)
   - Horizontal scaling
   - Cache with Redis

3. **CDN**
   - For static assets
   - CloudFlare or AWS CloudFront

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Heroku
        run: |
          git push https://heroku:${{ secrets.HEROKU_API_KEY }}@git.heroku.com/your-app.git main
```

---

## 📞 Support

For deployment issues, check:
- Heroku Logs: `heroku logs --tail`
- PM2 Logs: `pm2 logs`
- System Logs: `journalctl -xe`

---

Happy Deploying! 🎉
