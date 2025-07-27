import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Calendar, Users, Clock, Check } from "lucide-react";
import { featuredPackages } from "@/lib/data";
import { kenyanPackages } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

export default function PackagesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/travel-package.jpg"
            alt="Travel packages"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className=" relative h-full flex flex-col justify-center items-center px-4 md:px-10 py-12 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold  mb-4">
            Travel Packages
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            Expertly curated travel experiences for every type of adventurer
          </p>
        </div>
      </section>

      {/* Kenyan Packages */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 md:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              Kenya Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Discover the beauty of Kenya through our expertly crafted travel
              packages — from thrilling safaris to cultural encounters, each
              journey promises memorable Kenyan experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {kenyanPackages.map((pkg, index) => (
              <Link
                href={`/packages/${pkg.slug}`}
                key={index}
                className="block"
              >
                <Card
                  key={index}
                  className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow p-0"
                >
                  <div className="relative h-64 w-full">
                    <Image
                      src={pkg.image || "/placeholder.svg"}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />
                    {pkg.discount && (
                      <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-medium">
                        {pkg.discount}% OFF
                      </div>
                    )}
                    {pkg.tag && (
                      <div className="absolute top-2 left-2 bg-teal-600 text-white px-2 py-1 rounded text-xs font-medium">
                        {pkg.tag}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl">{pkg.name}</h3>
                    </div>
                    <div className="flex items-center text-gray-500 mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{pkg.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="h-4 w-4 mr-1 text-teal-600" />
                        {pkg.duration}
                      </div>
                    </div>
                    <ul className="mb-4 space-y-1">
                      {pkg.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start text-sm">
                          <Check className="h-4 w-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-end">
                      <Button className="bg-teal-600 hover:bg-teal-700 cursor-pointer">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 md:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              Tanzania Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Embark on a journey through Tanzania&apos;s iconic landscapes —
              from the Serengeti plains to Mount Kilimanjaro and Zanzibar&apos;s
              beaches — with packages designed for unforgettable adventures and
              authentic local encounters.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredPackages.map((pkg, index) => (
              <Link
                href={`/packages/${pkg.slug}`}
                key={index}
                className="block"
              >
                <Card
                  key={index}
                  className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow p-0"
                >
                  <div className="relative h-64 w-full">
                    <Image
                      src={pkg.image || "/placeholder.svg"}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />
                    {pkg.discount && (
                      <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-medium">
                        {pkg.discount}% OFF
                      </div>
                    )}
                    {pkg.tag && (
                      <div className="absolute top-2 left-2 bg-teal-600 text-white px-2 py-1 rounded text-xs font-medium">
                        {pkg.tag}
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-xl">{pkg.name}</h3>
                    </div>
                    <div className="flex items-center text-gray-500 mb-4">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{pkg.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <Calendar className="h-4 w-4 mr-1 text-teal-600" />
                        {pkg.duration}
                      </div>
                    </div>
                    <ul className="mb-4 space-y-1">
                      {pkg.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start text-sm">
                          <Check className="h-4 w-4 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex justify-between items-end">
                      <Button className="bg-teal-600 hover:bg-teal-700 cursor-pointer">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// const testimonials = [
//   {
//     name: "James Wilson",
//     package: "Greek Islands Explorer",
//     avatar: "/user2.jpg",
//     rating: 5,
//     comment:
//       "The Greek Islands package exceeded all our expectations. The private sunset cruise in Santorini was absolutely magical and something we'll remember forever.",
//   },
//   {
//     name: "Aiko Tanaka",
//     package: "Japan Cultural Journey",
//     avatar: "/user1.jpg",
//     rating: 5,
//     comment:
//       "As someone of Japanese heritage, I was impressed by the authenticity of the cultural experiences. The ryokan stay was a highlight and our guide was exceptional.",
//   },
//   {
//     name: "Carlos Mendez",
//     package: "Costa Rica Adventure",
//     avatar: "/user3.jpg",
//     rating: 4,
//     comment:
//       "Great adventure package with the perfect mix of activities and relaxation. Zip-lining through the cloud forest was incredible! Only giving 4 stars because one of the hotels wasn't as nice as expected.",
//   },
// ];

// <section className="py-16 bg-teal-50">
//   <div className="px-4 md:px-10">
//     <div className="flex flex-col items-center text-center mb-12">
//       <h2 className="text-3xl font-bold text-gray-900 mb-4">
//         What Our Travelers Say
//       </h2>
//       <p className="text-xl text-gray-600 max-w-3xl">
//         Real experiences from travelers who booked our packages
//       </p>
//     </div>

//     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//       {testimonials.map((testimonial, index) => (
//         <Card key={index} className="bg-white">
//           <CardContent className="p-6">
//             <div className="flex items-center mb-4">
//               <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
//                 <Image
//                   src={testimonial.avatar || "/placeholder.svg"}
//                   alt={testimonial.name}
//                   fill
//                   className="object-cover"
//                 />
//               </div>
//               <div>
//                 <h4 className="font-bold">{testimonial.name}</h4>
//                 <p className="text-sm text-gray-500">
//                   {testimonial.package}
//                 </p>
//               </div>
//             </div>
//             <div className="flex mb-4">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className={`h-4 w-4 ${
//                     i < testimonial.rating
//                       ? "text-yellow-500 fill-yellow-500"
//                       : "text-gray-300"
//                   }`}
//                 />
//               ))}
//             </div>
//             <p className="text-gray-600 italic">
//               &quot;{testimonial.comment}&quot;
//             </p>
//           </CardContent>
//         </Card>
//       ))}
//     </div>
//   </div>
// </section>

{
  /* CTA */
}

//  <section className="py-16 bg-gradient-to-r from-teal-600 to-cyan-700 text-white">
//         <div className="px-4 md:px-10">
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-3xl font-bold mb-4">
//               Ready to Book Your Dream Vacation?
//             </h2>
//             <p className="text-xl mb-8 text-white/90">
//               Our travel experts are ready to help you plan the perfect trip
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Button
//                 size="lg"
//                 className="bg-white text-teal-600 hover:bg-white/90 text-base cursor-pointer"
//               >
//                 Browse All Packages
//               </Button>
//               <Button
//                 size="lg"
//                 className="bg-white text-teal-600 hover:bg-white/90 text-base cursor-pointer"
//               >
//                 Contact a Travel Expert
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
