// app/api/tourism/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    {
      id: 1,
      name: "Amber Fort",
      description: "A majestic fort known for its artistic Hindu architecture and scenic views of Maota Lake.",
      image: "/tourism/rajasthan1.jpg",
      lat: 26.9855,
      lon: 75.8513,
      address: "Amer, Jaipur",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=26.9855,75.8513"
    },
    {
      id: 2,
      name: "Hawa Mahal",
      description: "Iconic five-story palace with intricate lattice windows, offering a glimpse of royal heritage.",
      image: "/tourism/rajasthan2.jpg",
      lat: 26.9239,
      lon: 75.8267,
      address: "Badi Choupad, Jaipur",
      category: "Cultural",
      mapUrl: "https://maps.google.com/?q=26.9239,75.8267"
    },
    {
      id: 3,
      name: "City Palace Udaipur",
      description: "A sprawling palace complex with museums, courtyards, and stunning views of Lake Pichola.",
      image: "/tourism/rajasthan3.jpg",
      lat: 24.5764,
      lon: 73.6834,
      address: "City Palace Complex, Udaipur",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=24.5764,73.6834"
    },
    {
      id: 4,
      name: "Jaisalmer Fort",
      description: "A UNESCO World Heritage Site known as 'Sonar Quila', famous for its golden sandstone walls.",
      image: "/tourism/rajasthan4.jpg",
      lat: 26.9124,
      lon: 70.9124,
      address: "Fort Road, Jaisalmer",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=26.9124,70.9124"
    },
    {
      id: 5,
      name: "Pushkar Lake",
      description: "A sacred lake surrounded by ghats and temples, popular for the annual Pushkar Camel Fair.",
      image: "/tourism/rajasthan5.jpg",
      lat: 26.4897,
      lon: 74.5511,
      address: "Pushkar, Ajmer District",
      category: "Religious",
      mapUrl: "https://maps.google.com/?q=26.4897,74.5511"
    },
    {
      id: 6,
      name: "Ranthambore National Park",
      description: "Famous tiger reserve offering wildlife safaris and picturesque ruins amidst dense forest.",
      image: "/tourism/rajasthan6.jpg",
      lat: 26.0173,
      lon: 76.5026,
      address: "Sawai Madhopur, Rajasthan",
      category: "Nature",
      mapUrl: "https://maps.google.com/?q=26.0173,76.5026"
    }
  ];

  return NextResponse.json(data);
}
