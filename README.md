# 🐎 Horse vs Zebra Classification

A Deep Learning project that classifies images of **Horses and Zebras** using Transfer Learning with EfficientNetB0 and TensorFlow/Keras.

The model uses a pre-trained EfficientNetB0 as a frozen feature extractor and a custom classification head to distinguish between two animal classes.

## 🎬 Demo

<!-- Add your GIF here -->
<!-- Recommended path: assets/demo.gif -->

![Project Demo](assets/demo.gif)

*Real-time demonstration of the web application.*

## ✨ Features

- Transfer Learning with EfficientNetB0.
- Custom Fully Connected Classification Head.
- Image Classification (Horse vs Zebra).
- Webcam-based Prediction.
- Web-based Image Classification.
- Model trained using TensorFlow and Keras.

## 🧠 Model Architecture

**Base Model:** EfficientNetB0 (Pre-trained on ImageNet)

The entire EfficientNetB0 backbone is frozen during training. Only the custom classification head is trained.

| Layer | Configuration |
|---|---|
| Base Model | EfficientNetB0 (Frozen) |
| Global Average Pooling | GlobalAveragePooling2D |
| Dropout | 0.5 |
| Fully Connected | Dense(64, ReLU) |
| Dropout | 0.5 |
| Output Layer | Dense(2, Softmax) |

**Learning Approach:** Transfer Learning – Feature Extraction

## 📊 Dataset

The dataset was obtained from Kaggle.

| Property | Value |
|---|---|
| Total Images | 2,667 |
| Original Image Size | 256 × 256 |
| Input Image Size | 224 × 224 |
| Number of Classes | 2 |
| Training Split | 80% |
| Validation Split | 10% |
| Testing Split | 10% |

**Classes:** Horse 🐎 | Zebra 🦓

## 📈 Model Performance

### Test Set Results

| Metric | Score |
|---|---:|
| Accuracy | 99% |
| Macro Precision | 99% |
| Macro Recall | 99% |
| Macro F1-Score | 99% |

### Classification Report

| Class | Precision | Recall | F1-Score | Support |
|---|---:|---:|---:|---:|
| Class 0 | 0.98 | 0.99 | 0.99 | 120 |
| Class 1 | 0.99 | 0.99 | 0.99 | 140 |
| **Macro Avg** | **0.99** | **0.99** | **0.99** | **260** |
| **Weighted Avg** | **0.99** | **0.99** | **0.99** | **260** |

### Validation Performance

| Metric | Best Result |
|---|---:|
| Validation Accuracy | 99.58% |
| Validation Loss | 0.0200 |

**Training Configuration:**
- Epochs: 7
- Input Shape: 224 × 224 × 3

## 📉 Confusion Matrix

The confusion matrix illustrates the classification performance of the model on the test dataset, showing correct and incorrect predictions for each class.

![Confusion Matrix](assets/confusion_matrix.png)

## 📊 Training History

The following plots illustrate the changes in training and validation accuracy and loss over 7 epochs.

![Training History](assets/learning_curve.png)

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| Python 3.13.7 | Programming Language |
| TensorFlow / Keras | Deep Learning |
| EfficientNetB0 | Transfer Learning |
| OpenCV 5.0.0 | Computer Vision |
| NumPy | Numerical Operations |
| Ubuntu Linux | Development Environment |

## 🚀 Installation & Usage

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_DIRECTORY
```

### 2. Create a Virtual Environment

```bash
python -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install tensorflow opencv-python numpy
```

### 4. Run the Project

Use the appropriate script for your application:

```bash
python Video_classifire.py
```

For the web application, run its corresponding entry-point script.

*Note: Update the commands above according to your actual project file names.*

## 📁 Project Structure

```text
Horse-vs-Zebra/
│
├── dataset/
│   ├── train/
│   ├── validation/
│   └── test/
│
├── models/
│   └── model.keras
│
├── assets/
│   ├── demo.gif
│   ├── horse_prediction.png
│   └── zebra_prediction.png
│
├── predict.py
├── webcam.py
├── app.py
├── requirements.txt
└── README.md
```

*Adjust the structure to match your actual repository.*

## 👨‍💻 Author

**Erfan Jenab**

Machine Learning & Deep Learning Developer

---

⭐ If you find this project interesting, consider giving it a star!
