// app/api/events/route.ts

export async function GET() {
  const events = [
    {
      id: '1',
      title: 'Jaipur Literature Festival',
      description: 'World-renowned festival celebrating literature, art, and culture.',
      address: 'Diggi Palace, Jaipur',
      image: '/images/aa.avif',
      date: '2025-09-05',
      time: '10:00 AM',
    },
    {
      id: '2',
      title: 'Pushkar Camel Fair',
      description: 'A colorful cultural and trading fair with music, dance, and camel races.',
      address: 'Pushkar Ground, Ajmer',
      image: '/images/bb.jpg',
      date: '2025-09-08',
      time: '8:00 AM',
    },
    {
      id: '3',
      title: 'Desert Festival Jaisalmer',
      description: 'Experience folk music, camel rides, and desert traditions.',
      address: 'Sam Sand Dunes, Jaisalmer',
      image: '/images/cc.jpg',
      date: '2025-09-12',
      time: '5:00 PM',
    },
    {
      id: '4',
      title: 'Udaipur World Music Festival',
      description: 'A mix of global music performances on the banks of Lake Pichola.',
      address: 'Fateh Sagar Lake, Udaipur',
      image: '/images/dd.webp',
      date: '2025-09-15',
      time: '6:00 PM',
    },
    {
      id: '5',
      title: 'Kite Festival Jaipur',
      description: 'Witness the skies fill with colorful kites during this grand celebration.',
      address: 'Jal Mahal Ground, Jaipur',
      image: '/images/ee.jpg',
      date: '2025-09-18',
      time: '9:00 AM',
    },
    {
      id: '6',
      title: 'Ranthambore Photography Workshop',
      description: 'A wildlife photography workshop inside the famous Ranthambore National Park.',
      address: 'Ranthambore National Park, Sawai Madhopur',
      image: '/images/ff.jpg',
      date: '2025-09-20',
      time: '6:30 AM',
    },
  ];

  // Add Google Search links for each event
  const eventsWithLinks = events.map((event) => ({
    ...event,
    mapUrl: `https://www.google.com/search?q=${encodeURIComponent(`${event.title} ${event.address}`)}`,
  }));

  return Response.json({ events: eventsWithLinks });
}
