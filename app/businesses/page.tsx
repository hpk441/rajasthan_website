'use client';

import { useEffect, useState } from 'react';

type Business = {
  id: number;
  name: string;
  category: string;
  image: string;
  location: {
    lat: number;
    lon: number;
  };
};

export default function HomePage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lon: number } | null>(null);

  // Get user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (error) => {
        console.warn('Geolocation error:', error);
      }
    );
  }, []);

  // Fetch businesses from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/businesses');
        const data = await res.json();

        // Check if API response is an array
        if (Array.isArray(data)) {
          setBusinesses(data);
        } else {
          console.error('Invalid data format:', data);
          setBusinesses([]); // Fallback to empty list
        }
      } catch (error) {
        console.error('Failed to fetch businesses:', error);
        setBusinesses([]); // Fallback to empty list
      }
    };

    fetchData();
  }, []);

  return (
    <main className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Rajasthan Shops & Businesses</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {businesses.length === 0 ? (
          <p className="text-center col-span-full"> Businesses found...</p>
        ) : (
          businesses.map((business) => {
            const directionsUrl = userLocation
              ? `https://maps.openrouteservice.org/directions?n1=${userLocation.lat}&n2=${userLocation.lon}&n3=14&a=${userLocation.lat},${userLocation.lon},${business.location.lat},${business.location.lon}&b=0&c=0&k1=en-US&k2=km`
              : null;

            return (
              <div key={business.id} className="border rounded-lg shadow bg-white p-4">
                <img
                  src={business.image}
                  alt={business.name}
                  className="w-full h-44 object-cover rounded mb-3"
                />
                <h2 className="text-xl font-semibold">{business.name}</h2>
                <p className="text-sm text-gray-600">{business.category}</p>

                <a
                  href={`https://www.openstreetmap.org/?mlat=${business.location.lat}&mlon=${business.location.lon}`}
                  target="_blank"
                  className="text-blue-600 underline text-sm inline-block mt-2"
                >
                  View on Map
                </a>
                {directionsUrl && (
                  <a
                    href={directionsUrl}
                    target="_blank"
                    className="text-green-600 underline text-sm inline-block ml-4"
                  >
                    Get Directions
                  </a>
                )}
              </div>
            );
          })
        )}
      </div>
    </main>
  );
}
