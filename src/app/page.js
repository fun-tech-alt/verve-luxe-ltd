import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Star, Users } from "lucide-react";
import { destinations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import { MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/hero-bg.jpg"
            alt="Tropical beach destination"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className=" relative h-full flex flex-col justify-center items-center text-center px-4 md:px-6 py-12 space-y-6 text-white">
          <div className="space-y-4 max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold ">
              Discover the World&apos;s Most Amazing Places
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              Find and book your perfect getaway with our curated selection of
              stunning destinations
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/packages">
              <Button
                size="lg"
                className="bg-white text-base cursor-pointer text-teal-600 hover:bg-white/90 group"
              >
                Explore Packages
                <ArrowRight className="group-hover:translate-x-1 transition-all ease-in-out duration-200 h-4 w-4" />
              </Button>
            </Link>

            <Link href="/destinations">
              <Button
                size="lg"
                variant="outline"
                className="bg-teal-600 border-none text-base cursor-pointer"
              >
                Savannah Magic
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 md:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              Hot Deals
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Explore our handpicked selection of stunning locations around the
              globe
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <Card
                key={index}
                className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow p-0"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="flex items-center text-white/90">
                          <MapPin className="h-4 w-4 mr-1" />
                          <h3 className="font-bold text-2xl text-white">
                            {destination.location}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      {Array.isArray(destination.description) &&
                      destination.description.length > 0 ? (
                        <ul className="mb-4 space-y-1">
                          {destination.description.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start text-sm text-gray-700"
                            >
                              <div className="text-teal-600">•</div> {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-gray-500">
                          No exclusions listed
                        </p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="text-gray-500 text-sm">
                        {destination.duration}
                      </p>
                      <p className="font-bold text-teal-600">
                        {destination.price}
                        <span className="text-sm font-normal text-gray-500">
                          {" "}
                          per person
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Link
                      href="https://wa.me/254743311700"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="outline"
                        className="flex items-center gap-2 border-green-600 text-green-600 hover:bg-green-50"
                      >
                        <MessageCircle className="h-5 w-5" />
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className=" px-4 md:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              We&apos;re dedicated to making your travel dreams come true with
              exceptional service and unforgettable experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-gray-50"
              >
                <div className="h-12 w-12 rounded-full bg-teal-100 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-teal-50">
        <div className=" px-4 md:px-10">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              What Our Travelers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Hear from our satisfied customers about their amazing travel
              experiences
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.destination}
                      </p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 italic">
                    &quot;{testimonial.comment}&quot;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      {/* <section className="relative overflow-hidden py-20 bg-gradient-to-br from-teal-700 to-cyan-800 text-white">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/30 via-transparent to-transparent"></div>

        <div className="px-4 md:px-10 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-extrabold mb-4 ">
              Get Travel Inspiration & Exclusive Offers
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Subscribe to our newsletter for insider tips, new destinations,
              and unbeatable deals.
            </p>

            <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="w-full h-11 bg-white text-gray-900 placeholder:text-gray-500"
              />
              <Button
                type="submit"
                className="w-full sm:w-auto text-base bg-white text-teal-700 hover:bg-white/90 cursor-pointer h-full"
              >
                <Mail className="w-5 h-5" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section> */}
    </div>
  );
}

const features = [
  {
    title: "Handpicked Destinations",
    description:
      "Our travel experts personally select and vet each destination to ensure exceptional quality and experiences.",
    icon: Star,
  },
  {
    title: "Best Price Guarantee",
    description:
      "We promise the best rates and will match any lower price you find for the same trip elsewhere.",
    icon: function Icon({ className }) {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    },
  },
  {
    title: "24/7 Customer Support",
    description:
      "Our dedicated support team is available around the clock to assist you before, during, and after your trip.",
    icon: function Icon({ className = "" }) {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    },
  },
];

const testimonials = [
  {
    name: " Mark",
    destination: "Diani Beach, Kenya",
    avatar: "",
    rating: 5,
    comment:
      "Our trip to Diani was absolutely magical! The accommodations were perfect, and the itinerary allowed us to experience everything we wanted. Will definitely book with them again!",
  },
  {
    name: "Rose",
    destination: "Amboseli, Kenya",
    avatar: "",
    rating: 5,
    comment:
      "The attention to detail was impressive. Our guide was knowledgeable and friendly, making our experience unforgettable. Highly recommend their services!",
  },
  {
    name: "Peter",
    destination: "Manyara, Tz",
    avatar: "",
    rating: 4,
    comment:
      "Beautiful accommodations and excellent service throughout our stay in Tanzania.",
  },
];
