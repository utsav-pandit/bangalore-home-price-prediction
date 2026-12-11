// Base URL of the Flask backend (server.py must be running).
// If you use nginx, change this to "/api".
var API_BASE = "http://127.0.0.1:5000";

function getRadioValue(name) {
  var checked = document.querySelector('input[name="' + name + '"]:checked');
  return checked ? parseInt(checked.value, 10) : -1; // -1 = invalid
}

function onClickedEstimatePrice() {
  console.log("Estimate price button clicked");
  var sqft = document.getElementById("uiSqft");
  var bhk = getRadioValue("uiBHK");
  var bathrooms = getRadioValue("uiBathrooms");
  var location = document.getElementById("uiLocations");
  var estPrice = document.getElementById("uiEstimatedPrice");

  if (!location.value) {
    estPrice.innerHTML = "<h2>Please choose a location</h2>";
    return;
  }
  if (isNaN(parseFloat(sqft.value))) {
    estPrice.innerHTML = "<h2>Enter a valid area</h2>";
    return;
  }

  $.post(API_BASE + "/predict_home_price", {
    total_sqft: parseFloat(sqft.value),
    bhk: bhk,
    bath: bathrooms,
    location: location.value
  })
    .done(function (data, status) {
      console.log(data.estimated_price, status);
      estPrice.innerHTML = "<h2>" + data.estimated_price.toString() + " Lakh</h2>";
    })
    .fail(function (xhr, status, err) {
      console.error("predict_home_price failed:", status, err);
      estPrice.innerHTML = "<h2>Server error</h2>";
    });
}

function onPageLoad() {
  console.log("document loaded");
  $.get(API_BASE + "/get_location_names")
    .done(function (data, status) {
      console.log("got response for get_location_names request");
      if (data && data.locations) {
        var $loc = $("#uiLocations");
        $loc.empty();
        // keep the placeholder option
        $loc.append(new Option("Choose a Location", "", true, true));
        $loc.find("option:first").prop("disabled", true);
        data.locations.forEach(function (name) {
          $loc.append(new Option(name, name));
        });
      }
    })
    .fail(function (xhr, status, err) {
      console.error("get_location_names failed:", status, err,
        "- is the Flask server running on " + API_BASE + " and is CORS enabled?");
    });
}

window.onload = onPageLoad;
