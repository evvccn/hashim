import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Landmark, Book, MapPin, Users, Clock, Globe } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const cities = [
    {
      icon: Landmark,
      title: "Baghdad",
      description:
        "The City of Peace, capital of Iraq and center of the Islamic Golden Age with rich architectural heritage",
      founded: "Founded 762 AD",
      significance: "Political & Cultural Hub",
    },
    {
      icon: MapPin,
      title: "Basra",
      description: "Pearl of the Gulf, a major port city with centuries of maritime trade and literary tradition",
      founded: "Founded 636 AD",
      significance: "Trading Port",
    },
    {
      icon: Globe,
      title: "Babylon",
      description: "One of the world's greatest ancient cities, home of Nebuchadnezzar II and the Hanging Gardens",
      founded: "Founded 1894 BC",
      significance: "Ancient Wonder",
    },
    {
      icon: Book,
      title: "Nineveh",
      description:
        "Ancient Assyrian capital with the famous Library of Ashurbanipal containing thousands of cuneiform tablets",
      founded: "Settled ~3000 BC",
      significance: "Ancient Knowledge Center",
    },
    {
      icon: Users,
      title: "Ur",
      description: "Birthplace of Abraham, one of the earliest Sumerian city-states with the Great Ziggurat",
      founded: "Settled ~3800 BC",
      significance: "Cradle of Civilization",
    },
    {
      icon: Clock,
      title: "Karbala",
      description:
        "Sacred pilgrimage site and spiritual center of Shia Islam with deep historical and religious significance",
      founded: "7th Century AD",
      significance: "Spiritual Heart",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-amber-50">
      <Navigation />

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/ancient-iraq-mesopotamian-architecture-babylon-pal.jpg"
            alt="Ancient Iraqi architecture"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50/40 via-stone-50/80 to-stone-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-400 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 animate-fade-in-up">
            <Globe className="w-3 h-3 sm:w-4 sm:h-4 text-amber-700" />
            <span className="text-amber-800 text-xs sm:text-sm font-semibold">Explore Millennia of History</span>
          </div>

          <p className="text-amber-700 font-semibold text-lg sm:text-xl mb-2 sm:mb-3 animate-fade-in-up">Hashim Ali</p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-amber-950 mb-4 sm:mb-6 text-balance animate-fade-in-up [animation-delay:100ms] px-2">
            Discover the <span className="text-amber-700">Legacy</span> of Iraq
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-amber-900/70 mb-6 sm:mb-8 max-w-3xl mx-auto text-balance animate-fade-in-up [animation-delay:200ms] px-4">
            Journey through ancient civilizations, magnificent cities, and the birthplace of some of humanity's greatest
            achievements
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:300ms] px-4">
            <Button
              asChild
              size="lg"
              className="bg-amber-700 hover:bg-amber-800 text-white text-base sm:text-lg px-6 sm:px-8 shadow-lg shadow-amber-700/30 hover:shadow-amber-700/50 transition-all hover:scale-105 w-full sm:w-auto"
            >
              <Link href="#cities">Explore Cities</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-amber-700 text-amber-700 hover:bg-amber-50 text-base sm:text-lg px-6 sm:px-8 bg-white hover:border-amber-800 transition-all w-full sm:w-auto"
            >
              <Link href="#timeline">View Timeline</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-amber-100 border-y border-amber-200">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Landmark className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700" />
                <div className="text-3xl sm:text-4xl font-bold text-amber-950">5,000+</div>
              </div>
              <p className="text-sm sm:text-base text-amber-900">Years of History</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700" />
                <div className="text-3xl sm:text-4xl font-bold text-amber-950">15+</div>
              </div>
              <p className="text-sm sm:text-base text-amber-900">Historic Cities</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Book className="w-5 h-5 sm:w-6 sm:h-6 text-amber-700" />
                <div className="text-3xl sm:text-4xl font-bold text-amber-950">UNESCO</div>
              </div>
              <p className="text-sm sm:text-base text-amber-900">World Heritage Sites</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="cities"
        className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-stone-50 to-amber-50 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-200/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-amber-700 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Historic Places
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-950 mt-2 mb-3 sm:mb-4 px-4">
              Ancient Cities of Iraq
            </h2>
            <p className="text-amber-900/70 text-base sm:text-lg px-4">
              Explore the magnificent cities that shaped human civilization
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {cities.map((city, index) => (
              <Card
                key={index}
                className="bg-white/70 backdrop-blur border-amber-200 hover:border-amber-700 transition-all duration-300 hover:shadow-lg hover:shadow-amber-700/10 hover:-translate-y-1 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-amber-100 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-amber-200 transition-colors">
                    <city.icon className="w-7 h-7 sm:w-8 sm:h-8 text-amber-700" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-amber-950 mb-2">{city.title}</h3>
                  <p className="text-sm sm:text-base text-amber-900/70 mb-4">{city.description}</p>
                  <div className="space-y-2 text-xs sm:text-sm">
                    <p className="text-amber-700 font-medium">{city.founded}</p>
                    <p className="text-amber-800 font-semibold">{city.significance}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-stone-100">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-amber-700 font-semibold text-xs sm:text-sm uppercase tracking-wider">Gallery</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-950 mt-2 mb-3 sm:mb-4 px-4">
              Iraqi Heritage
            </h2>
            <p className="text-amber-900/70 text-base sm:text-lg px-4">Witness the splendor of ancient civilizations</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-6 sm:mb-8">
            <div className="relative aspect-square sm:col-span-2 sm:row-span-2 rounded-xl overflow-hidden group">
              <Image
                src="/ancient-mesopotamia-babylon-palace.jpg"
                alt="Ancient Babylon"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
                <span className="text-amber-400 font-semibold text-xs sm:text-sm mb-1 sm:mb-2">ANCIENT WONDER</span>
                <p className="text-white font-bold text-xl sm:text-2xl mb-1 sm:mb-2">Babylon's Glory</p>
                <p className="text-amber-100 text-xs sm:text-sm">Cradle of Mesopotamian civilization</p>
              </div>
            </div>

            <div className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src="/baghdad-city-skyline-islamic-architecture.jpg"
                alt="Baghdad"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-3 sm:p-4">
                  <span className="text-amber-400 text-xs font-semibold">CAPITAL CITY</span>
                  <p className="text-white font-semibold text-sm sm:text-base">Baghdad</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-square rounded-xl overflow-hidden group">
              <Image
                src="/nineveh-assyrian-library-artifacts.jpg"
                alt="Nineveh"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-3 sm:p-4">
                  <span className="text-amber-400 text-xs font-semibold">KNOWLEDGE CENTER</span>
                  <p className="text-white font-semibold text-sm sm:text-base">Nineveh</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-square sm:col-span-2 rounded-xl overflow-hidden group">
              <Image
                src="/ur-ziggurat-sumerian-ancient-city.jpg"
                alt="Ur Ziggurat"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="p-4 sm:p-6">
                  <span className="text-amber-400 text-xs font-semibold">BIRTHPLACE</span>
                  <p className="text-white font-bold text-lg sm:text-xl">Great Ziggurat of Ur</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center px-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-amber-700 text-amber-700 hover:bg-amber-50 bg-white hover:border-amber-800 transition-all w-full sm:w-auto"
            >
              <Link href="#contact">Learn More About Iraq</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/iraq-desert-landscape-sunset-ancient-ruins.jpg"
            alt="Iraqi landscape"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/90 to-amber-900/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 text-balance">
            Embark on a Journey Through <span className="text-amber-300">5,000 Years</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-amber-50 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            Experience the wonders of Mesopotamia and discover the cities that invented writing, mathematics, and law
          </p>
          <Button
            asChild
            size="lg"
            className="bg-amber-700 hover:bg-amber-800 text-white text-lg sm:text-xl px-8 sm:px-12 py-5 sm:py-6 shadow-2xl shadow-amber-700/40 hover:shadow-amber-700/60 transition-all hover:scale-105 w-full sm:w-auto mx-4"
          >
            <Link href="#cities">Explore the Cities</Link>
          </Button>
        </div>
      </section>

      <footer className="bg-stone-900 border-t border-amber-900/30 py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl sm:text-2xl font-bold text-amber-300 mb-3 sm:mb-4">Discover Iraq</h3>
              <p className="text-sm sm:text-base text-amber-100/70 leading-relaxed">
                Explore the ancient civilizations and historic cities that shaped human history and culture.
              </p>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold text-amber-300 mb-3 sm:mb-4">Navigation</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="#cities"
                    className="text-sm sm:text-base text-amber-100/70 hover:text-amber-300 transition-colors"
                  >
                    Historic Cities
                  </Link>
                </li>
                <li>
                  <Link
                    href="#culture"
                    className="text-sm sm:text-base text-amber-100/70 hover:text-amber-300 transition-colors"
                  >
                    Culture & Heritage
                  </Link>
                </li>
                <li>
                  <Link
                    href="#timeline"
                    className="text-sm sm:text-base text-amber-100/70 hover:text-amber-300 transition-colors"
                  >
                    Timeline
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base sm:text-lg font-semibold text-amber-300 mb-3 sm:mb-4">Featured Cities</h4>
              <div className="space-y-2 text-sm sm:text-base text-amber-100/70">
                <p>Baghdad - Capital of Iraq</p>
                <p>Babylon - Ancient Wonder</p>
                <p>Nineveh - Knowledge Center</p>
                <p>Basra - Pearl of the Gulf</p>
              </div>
            </div>
          </div>

          <div className="border-t border-amber-900/30 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-amber-100/50">
            <p>&copy; {new Date().getFullYear()} Discover Iraq. Celebrating the Heritage of Mesopotamia.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
