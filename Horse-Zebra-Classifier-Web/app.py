from pathlib import Path

import numpy as np
from flask import Flask, jsonify, render_template, request
from PIL import Image, UnidentifiedImageError
import tensorflow as tf

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "zebra_horse_model_classifier.keras"
IMAGE_SIZE = (224, 224)
CLASS_NAMES = ["Horse", "Zebra"]

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model not found: {MODEL_PATH}\n"
        "Place your model.keras file beside app.py."
    )

# Load the model once when the Flask application starts.
model = tf.keras.models.load_model(MODEL_PATH, compile=False)


def preprocess_image(file_storage):
    """Prepare an uploaded image exactly as during training: RGB, 224x224, 0..255."""
    image = Image.open(file_storage).convert("RGB")
    image = image.resize(IMAGE_SIZE, Image.Resampling.BILINEAR)

    image_array = np.asarray(image, dtype=np.float32)
    image_array = np.expand_dims(image_array, axis=0)  # (1, 224, 224, 3)
    return image_array


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/predict")
def predict():
    uploaded_file = request.files.get("image")

    if uploaded_file is None or uploaded_file.filename == "":
        return jsonify({"error": "Please choose an image first."}), 400

    try:
        input_array = preprocess_image(uploaded_file)
        predictions = model.predict(input_array, verbose=0)
        probabilities = np.asarray(predictions).reshape(-1)

        if probabilities.size != 2:
            app.logger.error("Expected 2 model outputs, got shape %s", np.shape(predictions))
            return jsonify({"error": "The model must return exactly 2 class scores."}), 500

        # The model's class order is: 0 = horse, 1 = zebra.
        horse_probability = float(probabilities[0])
        zebra_probability = float(probabilities[1])

        # Guard against unexpected non-finite model output.
        if not np.all(np.isfinite([horse_probability, zebra_probability])):
            return jsonify({"error": "The model returned invalid prediction values."}), 500

        predicted_index = int(np.argmax(probabilities))

        return jsonify({
            "prediction": CLASS_NAMES[predicted_index],
            "horse": round(horse_probability * 100, 2),
            "zebra": round(zebra_probability * 100, 2),
        })

    except (UnidentifiedImageError, OSError, ValueError):
        return jsonify({"error": "The uploaded file is not a valid supported image."}), 400
    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({"error": "Prediction failed. Check the server terminal for details."}), 500


@app.errorhandler(413)
def file_too_large(_error):
    return jsonify({"error": "Image is too large. Maximum file size is 10 MB."}), 413


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
