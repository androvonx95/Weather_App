async function getCoordinates(place) {
  const apiKey = 'ed8e996b3eae41928fad6deabf1b9448'; // ← replace this with your real OpenCage API key
  const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(place)}&key=${apiKey}`;

  try {
    const response = await fetch(url);         // Fetch data from the API
    const data = await response.json();        // Convert the response to JSON

    if (data.results.length > 0) {
      const location = data.results[0];        // Get the first result (best match)
      const lat = location.geometry.lat;       // Get latitude
      const lng = location.geometry.lng;       // Get longitude
      const formatted = location.formatted;    // Get the full formatted address

    //   console.log(`Location found: ${formatted}`);
    //   console.log(`Latitude: ${lat}`);
    //   console.log(`Longitude: ${lng}`);

      return {
        found: true,
        lattitude: lat,
        longitude: lng
      }
    } else {
    //   console.log("No location found for that input.");
      return {
        found: false,
        lattitude: null,
        longitude: null
      }
    }
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}


// getCoordinates("Berlin, Germany");
// getCoordinates("Statue of Liberty");
// getCoordinates("asdfghjkl"); // <- This will trigger the "No location found" message
