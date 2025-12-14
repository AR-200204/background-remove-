from flask import Flask, render_template, request, send_file
from rembg import remove
from PIL import Image
import io
import os

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/remove-bg', methods=['POST'])
def remove_bg():
    if 'image' not in request.files:
        return 'No image uploaded', 400
    
    file = request.files['image']
    if file.filename == '':
        return 'No selected file', 400

    try:
        # Read file into BytesIO buffer to ensure PIL can properly load it
        file_bytes = io.BytesIO(file.read())
        input_image = Image.open(file_bytes)
        output_image = remove(input_image)
        
        img_io = io.BytesIO()
        output_image.save(img_io, 'PNG')
        img_io.seek(0)
        
        return send_file(img_io, mimetype='image/png')
    except Exception as e:
        import traceback
        traceback.print_exc()
        return str(e), 500

if __name__ == '__main__':
    print("Starting application...")
    print("Importing waitress...", flush=True)
    from waitress import serve
    
    # Get port from environment variable (for Render) or default to 8080
    port = int(os.environ.get('PORT', 8080))
    print(f"Server starting on http://0.0.0.0:{port}", flush=True)
    serve(app, host="0.0.0.0", port=port)
