import { NextResponse } from 'next/server';

export async function GET() {
  const overpassUrl = 'https://overpass-api.de/api/interpreter';

  // Bounding box for Jaipur, Rajasthan
  const query = `
    [out:json][timeout:25];
    (
      node["shop"](26.8500,75.7000,26.9500,75.9000);
      way["shop"](26.8500,75.7000,26.9500,75.9000);
      relation["shop"](26.8500,75.7000,26.9500,75.9000);
    );
    out center;
  `;

  try {
    const response = await fetch(overpassUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'RajasthanShopsApp/1.0'
      },
      body: `data=${encodeURIComponent(query)}`
    });

    const raw = await response.text();
    const data = JSON.parse(raw);

    if (!data.elements || data.elements.length === 0) {
      return NextResponse.json([], { status: 200 });
    }

   
    const imageList = [
      "/business-images/a.jpg",
      "/business-images/b.avif",
      "/business-images/c.jpg",
      "/business-images/d.jpg",
      "/business-images/e.jpg",
      "/business-images/f.avif",
      "/business-images/g.jpg",
      "/business-images/h.jpg",
      "/business-images/j.jpg",
      "/business-images/l.avif"
    ];

    // Jaipur center point for directions
    const startLat = 26.9124;
    const startLon = 75.7873;

    const businesses = data.elements
      .filter(el => el.tags?.name)
      .slice(0, 5)
      .map((el, i) => {
        const lat = el.lat || el.center?.lat;
        const lon = el.lon || el.center?.lon;

        const address = el.tags['addr:street'] || el.tags['addr:city']
          ? `${el.tags['addr:street'] || ''} ${el.tags['addr:city'] || 'Jaipur'}`
          : `Lat: ${lat.toFixed(4)}, Lon: ${lon.toFixed(4)}`;

        return {
          id: el.id,
          name: el.tags.name,
          category: el.tags.shop || 'General',
          address: address.trim(),
          location: { lat, lon },
          image: imageList[i % imageList.length],
          directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${startLat},${startLon}&destination=${lat},${lon}`
        };
      });

    return NextResponse.json(businesses, { status: 200 });
  } catch (err) {
    console.error('Fetch error:', err);
    return NextResponse.json({ error: err.message || 'Unknown error' }, { status: 500 });
  }
}
