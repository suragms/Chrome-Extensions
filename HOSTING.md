# Hosting Guide - AI Productivity Toolkit

This guide covers deploying your backend server and publishing your Chrome Extension.

---

## Part 1: Backend Deployment (Node.js Server)

### Option A: Deploy to Render (Recommended - Free Tier Available)

#### Step 1: Prepare Your Code
1. Create a `.gitignore` file in the `server/` directory:
   ```
   node_modules/
   .env
   ```

2. Ensure your `package.json` has a start script:
   ```json
   "scripts": {
     "start": "node index.js"
   }
   ```

#### Step 2: Push to GitHub
1. Initialize Git in your project root:
   ```bash
   cd d:\surag_projects\custom-app4
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a new repository on GitHub (https://github.com/new)

3. Push your code:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

#### Step 3: Deploy to Render
1. Go to https://render.com and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `ai-productivity-backend`
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

5. Add Environment Variables:
   - Click **"Environment"** tab
   - Add: `GROQ_API_KEY` = `your_groq_api_key`
   - Add: `PORT` = `3000` (optional, Render sets this automatically)

6. Click **"Create Web Service"**

7. Wait for deployment (5-10 minutes)

8. Copy your service URL (e.g., `https://ai-productivity-backend.onrender.com`)

---

### Option B: Deploy to Railway

1. Go to https://railway.app and sign up
2. Click **"New Project"** → **"Deploy from GitHub repo"**
3. Select your repository
4. Configure:
   - **Root Directory**: `server`
   - Add environment variable: `GROQ_API_KEY`
5. Railway will auto-detect Node.js and deploy
6. Copy your public URL

---

### Option C: Deploy to Vercel (Serverless)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. In the `server/` directory, create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "index.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "index.js"
       }
     ],
     "env": {
       "GROQ_API_KEY": "@groq_api_key"
     }
   }
   ```

3. Deploy:
   ```bash
   cd server
   vercel
   ```

4. Add secret:
   ```bash
   vercel secrets add groq_api_key your_actual_key_here
   ```

5. Deploy to production:
   ```bash
   vercel --prod
   ```

---

## Part 2: Update Extension to Use Hosted Backend

### Update API Endpoints

1. Open `chrome-extension/popup.js`

2. Replace `http://localhost:3000` with your deployed URL:
   ```javascript
   // Line 35 (Email endpoint)
   const response = await fetch('https://YOUR_BACKEND_URL.onrender.com/api/email', {
   
   // Line 100 (LinkedIn endpoint)
   const response = await fetch('https://YOUR_BACKEND_URL.onrender.com/api/linkedin', {
   ```

3. Save the file

---

## Part 3: Publish Chrome Extension

### Prepare for Publishing

#### Step 1: Create Icons
You need proper icons (not placeholders). Use these sizes:
- 16x16 pixels
- 48x48 pixels
- 128x128 pixels

**Quick way to create icons:**
1. Use Canva (https://canva.com) or Figma
2. Create a 128x128 design with your logo
3. Export as PNG
4. Resize to 48x48 and 16x16 using an image editor
5. Save them in `chrome-extension/icons/`

#### Step 2: Update manifest.json
Ensure all details are correct:
```json
{
  "name": "AI Productivity Toolkit",
  "version": "1.0.0",
  "description": "AI-powered Email Writer, LinkedIn Message Generator, WhatsApp Bulk Sender, and OCR",
  ...
}
```

#### Step 3: Create a Privacy Policy
Chrome Web Store requires a privacy policy. Create `PRIVACY_POLICY.md`:

```markdown
# Privacy Policy for AI Productivity Toolkit

**Last Updated**: February 12, 2026

## Data Collection
- We do NOT collect, store, or share any personal data
- All AI requests are processed through our secure backend
- No user data is logged or retained

## Permissions
- **activeTab**: To interact with the current webpage
- **storage**: To save user preferences locally
- **scripting**: To enable OCR functionality

## Third-Party Services
- We use Groq API for AI text generation
- No data is shared with third parties beyond API requests

## Contact
For questions: your-email@example.com
```

Host this on GitHub Pages or your website.

#### Step 4: Create Screenshots
Take 5 screenshots (1280x800 or 640x400):
1. Email Writer interface
2. LinkedIn Message Generator
3. WhatsApp Bulk Sender
4. OCR Feature
5. Generated result example

---

### Publish to Chrome Web Store

#### Step 1: Create Developer Account
1. Go to https://chrome.google.com/webstore/devconsole
2. Pay one-time $5 registration fee
3. Complete developer profile

#### Step 2: Package Extension
1. Open `chrome-extension` folder
2. Create a ZIP file containing:
   - `manifest.json`
   - `popup.html`
   - `popup.js`
   - `styles.css`
   - `background.js`
   - `content.js`
   - `icons/` folder
   - `assets/` folder

**Do NOT include:**
- `.env` files
- `node_modules/`
- Development files

#### Step 3: Submit Extension
1. Click **"New Item"** in Chrome Web Store Developer Dashboard
2. Upload your ZIP file
3. Fill in Store Listing:
   - **Product Name**: AI Productivity Toolkit
   - **Summary**: AI-powered productivity tools for professionals
   - **Description**: 
     ```
     Boost your productivity with AI-powered tools:
     
     ✍️ AI Email Writer - Generate professional emails instantly
     💼 LinkedIn Message Generator - Craft personalized connection requests
     📩 WhatsApp Bulk Sender - Send messages to multiple contacts
     📸 Screenshot to Text (OCR) - Extract text from images
     
     Features:
     - Fast AI generation powered by Groq
     - 10 free requests per day
     - Simple, intuitive interface
     - Secure and private
     
     Perfect for:
     - Sales professionals
     - Recruiters
     - Business owners
     - Anyone who wants to save time
     ```
   - **Category**: Productivity
   - **Language**: English

4. Upload Screenshots (5 images, 1280x800 each)

5. Upload Icon (128x128)

6. Add Privacy Policy URL

7. Set Pricing:
   - Free (with optional premium tier later)

8. Select Distribution:
   - **Public** (visible to everyone)
   - OR **Unlisted** (only people with link can install)

9. Click **"Submit for Review"**

#### Step 4: Review Process
- Google reviews in 1-3 business days
- They check for:
  - Malicious code
  - Privacy compliance
  - Accurate description
  - Proper permissions

---

## Part 4: Monetization (Optional)

### Add Premium Tier

#### Backend Changes
1. Add authentication system (JWT tokens)
2. Create user database (MongoDB/PostgreSQL)
3. Integrate payment gateway (Stripe)
4. Update rate limiting to check user tier

#### Extension Changes
1. Add login/signup UI
2. Store auth token in `chrome.storage`
3. Send token with API requests
4. Show upgrade prompts for free users

### Pricing Suggestions
- **Free**: 10 requests/day
- **Premium**: ₹199/month - Unlimited requests
- **Pro**: ₹499/month - Unlimited + Priority support + Advanced features

---

## Part 5: Post-Launch

### Monitor Your Backend
1. Set up monitoring (Render has built-in logs)
2. Track API usage
3. Monitor error rates

### Update Extension
1. Make changes locally
2. Increment version in `manifest.json`:
   ```json
   "version": "1.0.1"
   ```
3. Create new ZIP
4. Upload to Chrome Web Store
5. Submit for review

### Marketing
1. Share on:
   - Product Hunt
   - Reddit (r/SideProject, r/chrome_extensions)
   - Twitter/X
   - LinkedIn
2. Create a landing page
3. Write blog posts about use cases
4. Create demo videos

---

## Troubleshooting

### Backend Issues
- **Server not responding**: Check Render logs
- **CORS errors**: Ensure `cors()` is enabled in Express
- **Rate limit not working**: Check if IP is being captured correctly

### Extension Issues
- **API calls failing**: Check if backend URL is correct
- **Extension not loading**: Check manifest.json syntax
- **Permissions errors**: Ensure all required permissions are listed

---

## Security Checklist

- [ ] API keys stored in environment variables (not in code)
- [ ] `.env` file in `.gitignore`
- [ ] HTTPS enabled on backend
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] CORS configured properly
- [ ] No sensitive data in extension code

---

## Next Steps

1. ✅ Deploy backend to Render/Railway
2. ✅ Update extension with production URL
3. ✅ Create proper icons
4. ✅ Write privacy policy
5. ✅ Take screenshots
6. ✅ Submit to Chrome Web Store
7. ⏳ Wait for approval
8. 🚀 Launch and market!

---

## Support

For issues or questions:
- GitHub Issues: [Your Repo URL]
- Email: your-email@example.com
- Twitter: @yourhandle

Good luck with your launch! 🎉
