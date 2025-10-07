const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  // Clear existing data first
  await prisma.yellowBookEntry.deleteMany();
  
  const entries = [
    {
      name: "Blue Sky Restaurant",
      category: "Mongolian Cuisine",
      rating: 4.5,
      reviewCount: 127,
      priceRange: "₮₮",
      address: "Ulaanbaatar, Peace Avenue 15",
      phone: "+976 11 123456",
      image: "/images/blue-sky.jpg",
      tags: JSON.stringify(["Traditional", "Family-friendly", "Outdoor seating"]),
      distance: "0.5 км",
      description: "Authentic Mongolian cuisine in the heart of the city"
    },
    {
      name: "Modern Coffee House",
      category: "Coffee & Tea",
      rating: 4.2,
      reviewCount: 89,
      priceRange: "₮",
      address: "Ulaanbaatar, Seoul Street 12",
      phone: "+976 11 234567",
      image: "/images/coffee-house.jpg",
      tags: JSON.stringify(["WiFi", "Study-friendly", "Pastries"]),
      distance: "1.2 км",
      description: "Cozy coffee shop perfect for work and meetings"
    },
    {
      name: "Khan's Grill",
      category: "BBQ",
      rating: 4.7,
      reviewCount: 203,
      priceRange: "₮₮₮",
      address: "Ulaanbaatar, Chinggis Avenue 8",
      phone: "+976 11 345678",
      image: "/images/khans-grill.jpg",
      tags: JSON.stringify(["Premium", "Date night", "Live music"]),
      distance: "2.1 км",
      description: "Premium BBQ experience with live entertainment"
    },
    {
      name: "Nomad Bakery",
      category: "Bakery",
      rating: 4.3,
      reviewCount: 156,
      priceRange: "₮",
      address: "Ulaanbaatar, Liberty Square 3",
      phone: "+976 11 456789",
      image: "/images/nomad-bakery.jpg",
      tags: JSON.stringify(["Fresh bread", "Breakfast", "Takeaway"]),
      distance: "0.8 км",
      description: "Fresh baked goods and traditional pastries"
    },
    {
      name: "Sunset Lounge",
      category: "Bar & Lounge",
      rating: 4.4,
      reviewCount: 92,
      priceRange: "₮₮",
      address: "Ulaanbaatar, Sky Tower 25F",
      phone: "+976 11 567890",
      image: "/images/sunset-lounge.jpg",
      tags: JSON.stringify(["Rooftop", "Cocktails", "City view"]),
      distance: "3.2 км",
      description: "Rooftop lounge with stunning city views"
    }
  ];

  for (const entry of entries) {
    await prisma.yellowBookEntry.create({
      data: entry
    });
  }

  console.log('Database seeded with 5 yellow book entries');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
