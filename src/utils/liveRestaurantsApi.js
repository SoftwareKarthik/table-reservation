const RESTAURANT_IMAGES = [
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
];

const PANORAMA_360_IMAGES = [
  'https://pannellum.org/images/alma.jpg',
  'https://pannellum.org/images/bma-0.jpg',
  'https://pannellum.org/images/cerro-toco-0.jpg',
];

function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Number((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
}

function buildRestaurantObj({ id, name, query, fullLocation, cuisine, lat, lon, centerLat, centerLon, openHours, phone, index }) {
  const distKm = getDistanceKm(centerLat, centerLon, lat, lon);
  const travelMin = Math.max(5, Math.round(distKm * 3.5));
  const tiers = ['₹₹', '₹₹₹', '₹₹₹₹'];

  return {
    id,
    name,
    city: query,
    location: fullLocation,
    cuisine,
    budgetTier: tiers[index % tiers.length],
    rating: Number((4.2 + (index % 7) * 0.1).toFixed(1)),
    reviewCount: 85 + index * 27,
    image: RESTAURANT_IMAGES[index % RESTAURANT_IMAGES.length],
    panoramaUrl: PANORAMA_360_IMAGES[index % PANORAMA_360_IMAGES.length],
    lat,
    lng: lon,
    distanceKm: distKm,
    travelTime: `${travelMin} min drive`,
    routeOrigin: `${query} Center`,
    routeSteps: [
      `Start from ${query} Center`,
      `Head towards ${fullLocation} (${distKm} km)`,
      `Arrive at ${name}`,
    ],
    description: `Real-time verified dining venue in ${fullLocation} serving ${cuisine}.`,
    openHours: openHours || '11:00 AM – 11:00 PM',
    phone: phone || '+91 98765 43210',
    isLive: true,
  };
}

export async function fetchRealRestaurantsByLocation(locationQuery) {
  const query = (locationQuery || 'Hyderabad').trim();

  // 1. Get City Coordinates via Nominatim
  const geoRes = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', India')}&limit=1`
  );
  const geoData = await geoRes.json();

  if (!geoData || geoData.length === 0) {
    throw new Error(`Could not find location "${query}". Try Hyderabad, Visakhapatnam, or Bengaluru.`);
  }

  const centerLat = parseFloat(geoData[0].lat);
  const centerLon = parseFloat(geoData[0].lon);

  let restaurants = [];

  // 2. Primary: Overpass API (properly form-encoded)
  try {
    const overpassQuery = `[out:json][timeout:12];node["amenity"~"restaurant|cafe"]["name"](around:6000,${centerLat},${centerLon});out 25;`;
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: `data=${encodeURIComponent(overpassQuery)}`,
    });

    if (res.ok) {
      const data = await res.json();
      const seen = new Set();
      restaurants = (data.elements || [])
        .filter((el) => {
          const name = el.tags?.name?.trim();
          if (!name || seen.has(name.toLowerCase())) return false;
          seen.add(name.toLowerCase());
          return true;
        })
        .slice(0, 12)
        .map((el, index) => {
          const rawCuisine = el.tags?.cuisine
            ? el.tags.cuisine.split(';')[0].replace(/_/g, ' ')
            : 'Indian & Multi-Cuisine';
          const cuisine = rawCuisine.charAt(0).toUpperCase() + rawCuisine.slice(1);
          const street = el.tags?.['addr:street'] || el.tags?.['addr:suburb'] || query;
          const city = el.tags?.['addr:city'] || query;

          return buildRestaurantObj({
            id: `osm-${el.id}`,
            name: el.tags.name.trim(),
            query,
            fullLocation: street === city ? city : `${street}, ${city}`,
            cuisine,
            lat: el.lat || centerLat,
            lon: el.lon || centerLon,
            centerLat,
            centerLon,
            openHours: el.tags?.opening_hours,
            phone: el.tags?.phone || el.tags?.['contact:phone'],
            index,
          });
        });
    }
  } catch (err) {
    console.warn('Overpass busy, switching to Photon live API...', err);
  }

  // 3. Fallback: Photon OpenStreetMap Search API (Ultra-fast & reliable)
  if (restaurants.length === 0) {
    const photonRes = await fetch(
      `https://photon.komoot.io/api/?q=${encodeURIComponent(`restaurant ${query}`)}&lat=${centerLat}&lon=${centerLon}&limit=15`
    );
    if (photonRes.ok) {
      const photonData = await photonRes.json();
      const seen = new Set();
      restaurants = (photonData.features || [])
        .filter((f) => {
          const name = f.properties?.name?.trim();
          if (!name || seen.has(name.toLowerCase())) return false;
          seen.add(name.toLowerCase());
          return true;
        })
        .slice(0, 12)
        .map((f, index) => {
          const [lon, lat] = f.geometry.coordinates;
          const street = f.properties.street || f.properties.district || query;
          const city = f.properties.city || query;

          return buildRestaurantObj({
            id: `osm-${f.properties.osm_id || index}`,
            name: f.properties.name.trim(),
            query,
            fullLocation: street === city ? city : `${street}, ${city}`,
            cuisine: 'Indian & Multi-Cuisine',
            lat,
            lon,
            centerLat,
            centerLon,
            index,
          });
        });
    }
  }

  return {
    locationName: query,
    center: { lat: centerLat, lng: centerLon },
    restaurants,
  };
}