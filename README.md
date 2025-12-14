# AI Background Remover 🎨

A modern, web-based background removal tool powered by AI. Upload any image and instantly remove the background with high quality results.

![Demo](https://img.shields.io/badge/Status-Live-success)
![Python](https://img.shields.io/badge/Python-3.11-blue)
![Flask](https://img.shields.io/badge/Flask-3.1.0-green)

## Features

✨ **AI-Powered** - Uses U2NET model for high-quality background removal  
🎨 **Modern UI** - Beautiful glassmorphism design with dark theme  
📱 **Responsive** - Works on desktop and mobile devices  
⚡ **Fast** - Process images in seconds  
🖼️ **HD Download** - Get full-resolution transparent PNGs  

## Tech Stack

- **Backend**: Python, Flask, rembg, Pillow
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **AI Model**: U2NET for background segmentation

## Local Development

### Prerequisites
- Python 3.11 or higher
- pip package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd remove-background
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the server:
```bash
python app.py
```

4. Open your browser and visit:
```
http://127.0.0.1:8080
```

**Note**: The first time you process an image, the AI model (~176MB) will be downloaded automatically. This takes a few minutes but only happens once.

## Deployment to Render

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `background-remover` (or your preferred name)
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`
   - **Instance Type**: `Free`
5. Click **"Create Web Service"**

Your app will be live at: `https://your-app-name.onrender.com`

### Environment Variables (Optional)

You can add these in Render dashboard if needed:
- `PORT` - Render sets this automatically
- Any custom configuration

## Usage

1. **Upload**: Drag & drop an image or click "Browse Files"
2. **Process**: Wait a few seconds while the AI removes the background
3. **Download**: Click "Download HD Image" to get your transparent PNG

## Performance Notes

- **Free Tier**: Render's free tier spins down after 15 minutes of inactivity
- **First Request**: Takes ~30 seconds to wake up after spin-down
- **Model Loading**: First image processing takes longer due to model download

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [rembg](https://github.com/danielgatis/rembg) - Background removal library
- [U2NET](https://github.com/xuebinqin/U-2-Net) - Deep learning model
- Flask - Web framework
