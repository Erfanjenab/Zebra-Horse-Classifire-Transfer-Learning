import cv2
import numpy as np
import time
import tensorflow as tf

model = tf.keras.models.load_model("zebra_horse_model_classifier.keras", compile=False)

classes = ["Horse", "Zebra"]

cap = cv2.VideoCapture(0)

# FPS variables
prev_time = time.time()
fps = 0

while cap.isOpened():

    ret, frame = cap.read()

    if not ret:
        break

    # Preprocessing
    image = cv2.resize(frame, (224, 224))
    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    image = np.array(image, dtype=np.float32)
    image = np.expand_dims(image, axis=0)

    # Prediction
    predictions = model.predict(image, verbose=0)[0]

    class_index = np.argmax(predictions)
    confidence = predictions[class_index] * 100

    label = f"{classes[class_index]}: {confidence:.2f}%"

    color = (0, 255, 0) if class_index == 1 else (255, 150, 0)

    cv2.putText(
        frame,
        label,
        (20, 40),
        cv2.FONT_HERSHEY_SIMPLEX,
        1,
        color,
        2
    )

    # Calculate FPS
    current_time = time.time()
    fps = 1 / (current_time - prev_time)
    prev_time = current_time

    # Display FPS
    cv2.putText(
        frame,
        f"FPS: {fps:.2f}",
        (20, 85),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (0, 255, 255),
        2
    )

    cv2.imshow("Horse vs Zebra Classifier", frame)

    if cv2.waitKey(1) & 0xFF == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()