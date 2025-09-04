"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Event {
  id: string;
  title: string;
  description: string;
  address: string;
  image: string;
  date: string;
  time: string;
  mapUrl: string;
}

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/events");
        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        setError("Failed to load events.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Upcoming Events in Rajasthan</h1>

      {loading && <p className="text-center text-gray-500">Loading events...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col h-full">
            <img
              src={event.image}
              alt={event.title}
              className="h-56 w-full object-cover rounded-t-xl"
            />
            <CardContent className="flex flex-col justify-between flex-grow p-4">
              <div>
                <h2 className="text-lg font-semibold">{event.title}</h2>
                <p className="text-sm text-gray-600">{event.description}</p>
                <p className="text-sm text-gray-500">{event.address}</p>
                <p className="text-sm text-gray-500">
                  {event.date} at {event.time}
                </p>
              </div>
              <a
                href={event.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full"
              >
                <Button className="w-full">View on Google</Button>
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
