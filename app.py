from flask import Flask, render_template, request, jsonify
import pickle
import numpy as np

app = Flask(__name__)

# Load model safely
with open("model.pkl", "rb") as f:
    model = pickle.load(f)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json["features"]

    # Safety checks
    if len(data) != 11:
        return jsonify({"result": "Invalid input ❌"})

    data = np.array(data, dtype=float).reshape(1, -1)

    prediction = model.predict(data)[0]
    result = "Loan Approved ✅" if prediction == 1 else "Loan Rejected ❌"

    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)
