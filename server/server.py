from flask import Flask, request, jsonify
import util

app = Flask(__name__)

# Load model/columns at import time so it works with both
# `python server.py` and `flask run`.
util.load_saved_artifacts()


@app.after_request
def add_cors_headers(response):
    # Allow the browser to call this API from app.html (file:// or another port)
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    return response


@app.route('/')
def home():
    return "House Price Prediction Server is Running!"


@app.route('/get_location_names')
def get_location_names():
    return jsonify({'locations': util.get_location_names()})


@app.route('/predict_home_price', methods=['POST', 'OPTIONS'])
def predict_home_price():
    if request.method == 'OPTIONS':
        return jsonify({})

    data = request.form
    location = data['location']
    total_sqft = float(data['total_sqft'])
    bath = int(data['bath'])
    bhk = int(data['bhk'])

    return jsonify({
        'estimated_price': float(util.get_estimated_price(location, total_sqft, bhk, bath))
    })


if __name__ == "__main__":
    print("Starting Python Flask Server For House Price Prediction...")
    app.run()
