import Image from "next/image";
import Link from "next/link";
import { MapPin, Star, Filter, Search } from "lucide-react";
import { allDestinations } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageCircle } from "lucide-react";


export default function DestinationsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/destinations-bg.webp"
            alt="World destinations"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative h-full flex flex-col justify-center items-center px-4 md:px-10 py-12 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold  mb-4">
            Explore Our Local Destinations
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            Discover amazing places around Kenya and start planning your
            next adventure
          </p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allDestinations.map((destination, index) => (
              <Card
                key={index}
                className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow p-0"
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={destination.image || "/placeholder.svg"}
              
                    alt={destination.name || "destination name"}
                    fill
                    className="object-cover"
                  />

                  {destination.popular && (
                    <div className="absolute top-2 left-2 bg-teal-600 text-white px-2 py-1 rounded text-xs font-medium">
                      Popular
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="flex items-center text-gray-500">
                        <MapPin className="h-4 w-4 mr-1" />
                        <h3 className="font-bold text-black text-lg">
                          {destination.location}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <ul className="text-sm text-gray-600 mb-4 space-y-1">
                    {destination.description.map((point, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-teal-600 mr-2 mt-0.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500 text-sm">
                        {destination.duration}
                      </p>
                        <span className="text-sm font-normal text-gray-500">
                        </span>
                      <p className="font-bold text-teal-600">
                       KSH.{destination.price}{" "}
                        <span className="text-sm font-normal text-gray-500">
                          per person
                        </span>
                      </p>
                    </div>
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

      {/* CTA */}
      <section className="py-16 bg-teal-50">
        <div className="px-4 md:px-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold  text-gray-900 mb-4">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our travel experts can create a custom itinerary tailored to your
              preferences and budget.Call us for more information.
            </p>
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-teal-600 cursor-pointer text-base hover:bg-teal-700"
              >
                Request Custom Itinerary
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
