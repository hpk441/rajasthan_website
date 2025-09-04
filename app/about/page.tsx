import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "@/components/breadcrumb"
import { MapPin, Users, Target, Award, Heart, Lightbulb } from "lucide-react"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Rajasthan Connect - your comprehensive local platform connecting businesses, tourism, real estate, and community.",
}

export default function AboutPage() {
  const stats = [
    { label: "Local Businesses", value: "500+", icon: MapPin },
    { label: "Happy Users", value: "10,000+", icon: Users },
    { label: "Tourist Attractions", value: "50+", icon: Target },
    { label: "Years of Service", value: "3+", icon: Award },
  ]

  const values = [
    {
      title: "Community First",
      description:
        "We believe in strengthening local communities by connecting people with businesses and services they need.",
      icon: Heart,
    },
    {
      title: "Innovation",
      description:
        "We continuously innovate to provide the best digital platform for local discovery and engagement.",
      icon: Lightbulb,
    },
    {
      title: "Trust & Quality",
      description:
        "We maintain high standards and build trust through verified listings and authentic reviews.",
      icon: Award,
    },
  ]

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300&text=Rajesh+Kumar",
      description: "Passionate about connecting local communities and promoting Mohali's growth.",
    },
    {
      name: "Priya Sharma",
      role: "Head of Operations",
      image: "/placeholder.svg?height=300&width=300&text=Priya+Sharma",
      description: "Ensures smooth operations and maintains quality standards across the platform.",
    },
    {
      name: "Amit Singh",
      role: "Technology Lead",
      image: "/placeholder.svg?height=300&width=300&text=Amit+Singh",
      description: "Leads our technical team in building innovative solutions for local businesses.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "About Us" }]} />

      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">About Rajasthan</h1>
        <p className="text-muted-foreground mb-4">
          Rajasthan, located in the northwestern part of India, is a state known for its rich cultural heritage, historical significance, and breathtaking landscapes. It is home to the vast Thar Desert, ancient forts, and royal palaces that echo the grandeur of the Rajput rulers who once ruled the region. The state's vibrant culture is reflected in its folk music, dances like Ghoomar and Kalbelia, and its world-renowned cuisine, featuring dishes like dal baati churma and laal maas. Rajasthan's cities, such as Jaipur (the Pink City), Udaipur (the City of Lakes), and Jodhpur (the Blue City), are famous for their stunning architecture, including iconic landmarks like the Amber Fort, City Palace, and Mehrangarh Fort. The state is also known for its colorful festivals, especially Diwali, Holi, and the Pushkar Camel Fair, where the local traditions and arts come to life. Whether it's the charm of the desert, the beauty of its palaces, or the warmth of its people, Rajasthan offers a unique blend of history, culture, and hospitality.
        </p>
    
      </div>

      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Rajasthan Culture</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
             Rajasthan’s culture is a blend of rich traditions, art forms, and vibrant festivals, deeply rooted in its royal history and desert lifestyle.

Folk Music & Dance:

Ghoomar (a traditional dance)

Kalbelia dance (performed by the Kalbelia tribe)

Morchang (a traditional instrument) and Sarangi (string instrument) are commonly used in folk music.

Cuisine:

Dal Baati Churma

Gatte ki Sabzi

Laal Maas

Rich spices and ingredients like bajra and ker sangri reflect the desert's influence.

Craftsmanship:

Miniature Paintings (depicting royal courts, battle scenes, and nature)

Blue Pottery

Block Printing and Embroidery

Festivals:

Diwali, Holi, Teej, Gangaur, and the Pushkar Camel Fair

Major celebrations with music, dance, and processions.

Languages:

Rajasthani, Hindi, and various dialects like Marwari and Mewari are spoken across the state.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Tourist Attractions of Rajasthan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
               Rajasthan is a treasure trove of stunning palaces, forts, and deserts, with cities that offer a glimpse into its majestic past.

Jaipur (Pink City):

Amber Fort: A magnificent hilltop fort with stunning architecture.

Hawa Mahal: The "Palace of Winds", an iconic pink building.

City Palace: A royal residence with museums and courtyards.

Udaipur (City of Lakes):

Lake Palace: A beautiful palace on Lake Pichola.

City Palace: A complex of 11 palaces with stunning courtyards and views.

Jodhpur (Blue City):

Mehrangarh Fort: A colossal fort offering panoramic views of the city.

Clock Tower and Sardar Market: Bustling markets with local crafts and food.

Jaisalmer (Golden City):

Jaisalmer Fort: A living fort with shops, temples, and homes.

Sam Sand Dunes: Experience camel rides and desert adventures.

Bikaner:

Junagarh Fort: One of the most well-preserved forts in Rajasthan.

Karni Mata Temple: Famous for its temple dedicated to rats.

Ranthambore National Park:

Famous for tiger safaris and abundant wildlife.

Mount Abu:

Rajasthan’s only hill station, known for the Dilwara Temples and the scenic Nakki Lake.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">History of rajesathan</CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-muted-foreground mb-4">
              Rajasthan has a rich and layered history that dates back to ancient times, shaped by various dynasties, cultures, and battles. Here's a concise overview of Rajasthan's history:

Ancient Period

Prehistoric Times: Rajasthan has been inhabited since the Stone Age, with evidence of early human settlements found in places like Bhimbetka Caves (though these are more famous in Madhya Pradesh, they have similar findings). The Indus Valley Civilization also extended into parts of Rajasthan, particularly in areas like Kalibangan.

Maurya and Gupta Empires: Rajasthan was part of the Maurya Empire (around 322-185 BCE) under Ashoka the Great, who spread Buddhism across the region. After the decline of the Mauryas, the region came under control of the Gupta Empire (around 320-550 CE), which was a time of cultural and artistic growth.

Medieval Period

Rajput Kingdoms: By the 6th century CE, the Rajputs, a warrior class, emerged as the dominant rulers in Rajasthan. The Rajputs were known for their valor and chivalry. Over the centuries, several Rajput clans ruled over the various princely states of Rajasthan, such as the Mewars, Marwars, and Jadons.

The Rise of Mewar and Marwar: The Kingdom of Mewar (centered around Udaipur) was one of the most powerful Rajput kingdoms. Rana Sanga of Mewar fought numerous battles against invaders. Later, Maharana Pratap became a legendary figure in Mewar for his resistance against the Mughal emperor Akbar during the Battle of Haldighati in 1576. Similarly, Marwar (Jodhpur) was ruled by the Rathore dynasty.

Delhi Sultanate and Mughal Influence: Rajasthan was frequently invaded by the Delhi Sultanate and later by the Mughals in the 12th and 16th centuries. Though the Rajputs initially resisted, they eventually formed alliances with the Mughals, particularly under Emperor Akbar. Many Rajput rulers married Mughal princesses, and their relationship with the Mughal Empire was a mix of cooperation and resistance.

Rajasthan under Mughal Rule

During Akbar’s reign (1556–1605), Rajasthan was incorporated into the Mughal Empire, but many Rajput rulers, like Maharana Udai Singh (of Mewar) and Maharaja Man Singh (of Amber), became important Mughal allies. The Mughal influence on architecture, culture, and administration can still be seen in Rajasthan’s monuments and cities, such as Jaipur and Udaipur.

However, after Akbar’s death, the region saw a series of revolts against Mughal rule. Maharana Pratap's resistance is particularly famous. The Rajputs fought fiercely but gradually began losing power due to internal divisions and external invasions.

Post-Mughal Period

After the decline of the Mughal Empire in the 18th century, Rajasthan became a fragmented region. The Marathas and the British East India Company began to play a larger role in the region. The Marathas sought to expand their influence over Rajasthan, while the British took advantage of the disunity among Rajput states.

British Raj: By the early 19th century, the region was divided into several princely states, each ruled by Rajput maharajas and kings. These states were given some autonomy under the British Raj, but they were also forced into alliances with the British. Rajasthan’s princely states remained semi-independent until Indian independence in 1947.

Modern Period

Indian Independence: After India gained independence in 1947, the princely states were integrated into the newly-formed Republic of India. Rajasthan, as we know it today, was created on November 1, 1956, after the merging of several princely states (like Mewar, Marwar, Jodhpur, Bikaner, and Jaipur) into one state.

Development and Growth: Since independence, Rajasthan has undergone significant modernization. Its cities, like Jaipur, Udaipur, and Jodhpur, have become popular tourist destinations. Agriculture, mining (especially in areas like Jodhpur and Udaipur), and industries like textiles have helped the state grow economically.

Key Events in Rajasthan's History:

Battle of Haldighati (1576): A defining moment in the Rajput resistance against Mughal expansion, where Maharana Pratap fought Emperor Akbar’s forces.

Mewar’s Resistance: The kingdom of Mewar, under various rulers like Maharana Udai Singh, became famous for its resistance to Mughal dominance.

Rajput Marriages with Mughals: Marriages between Mughal emperors and Rajput princesses brought political alliances and cultural exchange.

Integration into India: The princely states of Rajasthan were integrated into the Indian Union after independence in 1947.

Rajasthan’s history is a tapestry of bravery, struggle, and cultural richness. It’s a region where kings, warriors, and poets have left an indelible mark on the history of India. </p>
          </CardContent>
        </Card>
      </section>

      <section className="bg-primary/5 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Have questions about our platform? Want to partner with us? We'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Contact Us
          </a>
          <a
            href="/businesses"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
          >
            List Your Business
          </a>
        </div>
      </section>
    </div>
  )
}
