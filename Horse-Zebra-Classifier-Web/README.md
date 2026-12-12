# EquiVision AI — Horse vs Zebra Classifier

A Flask web app for classifying an uploaded image as **Horse** or **Zebra** using your Keras model.

## Project structure

```text
Horse-Zebra-Classifier/
├── app.py
├── model.keras          # Add your trained model here
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Setup

1. Copy your `model.keras` file into this project folder, beside `app.py`.
2. Create and activate a virtual environment.
3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the server:

   ```bash
   python app.py
   ```

5. Open <http://127.0.0.1:5000> in your browser.

## Model assumptions

- Input: `(224, 224, 3)` RGB image
- Output: two softmax scores
- Class index `0`: Horse
- Class index `1`: Zebra
- Input pixel values remain in the `0..255` range. The app does **not** divide by 255.

The app loads the model once at startup. Do not upload `model.keras` through the website; place it in the project directory.

## Important preprocessing check

This implementation resizes images to 224×224 using Pillow's bilinear resampling and sends float32 RGB pixel values in the 0–255 range. If training used a different resize/interpolation method or additional preprocessing, reproduce that exact pipeline here for best consistency.
