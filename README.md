<img width="1897" height="866" alt="Screenshot 2026-12-11 121843" src="https://github.com/user-attachments/assets/d77faef0-610a-403d-8048-92b1053944d4" /># 🏡 Bangalore Home Price Prediction

A machine-learning web app that estimates the price of a home in Bangalore based on area, BHK, bathrooms and location.

## Screenshot
![Bangalore Home Price Prediction App](![Uploading Screenshot 2026-12-11 121843.png…])

## Features
- Instant price estimate (in Lakhs INR)
- Linear Regression model trained on the Bengaluru House Price dataset (~13,000 listings)
- Flask API with a modern, responsive HTML/CSS/jQuery front end

## Tech Stack
HTML, CSS, JavaScript, jQuery · Python, Flask · pandas, NumPy, scikit-learn

## Project Structure
```
├── app.html / app.css / app.js   # Front end
├── server.py                     # Flask API
├── util.py                       # Model loading and prediction
├── artifacts/                    # Trained model + columns.json
├── screenshots/                  # App screenshot
├── prediction.ipynb              # Data cleaning and model training
└── Bengaluru_House_Data.csv      # Dataset
```

## Run Locally
```bash
pip install flask numpy pandas scikit-learn
python server.py
```
Then open `app.html` in your browser.

## API
- `GET /get_location_names` returns the list of locations
- `POST /predict_home_price` takes `total_sqft`, `bhk`, `bath` and `location`, and returns `estimated_price`

## Model
Linear Regression was the best performer, with a cross-validation score of about 0.82 and a test R² of about 0.85. It was chosen over Lasso and Decision Tree using GridSearchCV.

## Note
Estimates are indicative and based on historical listing data.
