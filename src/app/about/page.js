import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Users, Globe, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] bg-gradient-to-r from-teal-500 to-cyan-600">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/travel-team-bg.avif"
            alt="Team of travel experts"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative h-full flex flex-col justify-center items-center px-4 md:px-10 py-12 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold  mb-4">
            About Verve Luxe Scenic Adventures
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            We&apos;re passionate about creating unforgettable travel
            experiences for our clients
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="px-4 md:px-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600">
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  The Company
                </h5>
                <p>
                  Verve Luxe Scenic Adventures Limited is an-established Tours
                  and Safari Company with a wide experience in handling inbound
                  and outbound holidays not only for domestic tourists but also
                  international tourists from all over the world. We specialize
                  in all destinations all over the World.
                </p>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  Ownership
                </h5>
                <p>A hundred percent owned by Kenyans (100% Kenyan)</p>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  Client Mission
                </h5>
                <p>
                  We are driven by passion in offering the highest quality,
                  safest and best value trips and holidays across the globe. At
                  Verve Luxe Scenic Adventures, we want our clients to
                  experience the pleasure of finding and pursuing a passion
                  through a Tour Agent. It is our goal that clients return from
                  our Holiday trips having found a new passion or solidified an
                  existing one, having made lasting friendships, having
                  experienced a deep sense of achievement as a result of
                  reaching new heights in their favorite Vacations, and having
                  acquired a new understanding about booking with a Tour
                  Operator as a result of the unique experiences that our
                  Holidays provide.
                </p>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  Social Mission
                </h5>
                <p>
                  We seek to maximize the positive impact of our trips on the
                  local communities we visit and eliminate potential negative
                  effects. In addition to involving local people in our trips,
                  we try to meet this goal by creating itineraries that allow
                  clients to experience the local culture through food,
                  festivals, activities and cultural sites. Please feel free to
                  donate to them if you identify any needs they might have you
                  may contact us on how to go about it.
                </p>
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">
                  Environmental Mission
                </h5>
                <p>
                  In our humble way, we ask that you come join us on a journey
                  to discover the subtle treasures of Kenya, Uganda, Tanzania
                  and Rwanda. In doing so, it will awaken you to all the rich
                  historical, cultural and natural resources that they offer. To
                  minimize our impact on the environment, we follow the
                  principles of a non-profit organization that is dedicated to
                  promoting and inspiring responsible tourism recreation.
                </p>
              </div>
              {/* <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-4xl font-bold text-teal-600">15+</p>
                  <p className="text-gray-600">Years of Experience</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-4xl font-bold text-teal-600">100+</p>
                  <p className="text-gray-600">Destinations</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-4xl font-bold text-teal-600">50k+</p>
                  <p className="text-gray-600">Happy Travelers</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-4xl font-bold text-teal-600">12</p>
                  <p className="text-gray-600">Global Offices</p>
                </div>
              </div> */}
            </div>
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
  <Image
    src="/verve-luxe-logo.png"
    alt="Our team in action"
    fill
    className="object-cover"
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    priority
  />
</div>

          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-50">
        <div className="px-4 md:px-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Let us help you plan the trip of a lifetime. Our travel experts
              are ready to create your perfect itinerary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-teal-600 hover:bg-teal-700 text-base cursor-pointer"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/packages">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-teal-600 text-teal-600 hover:bg-teal-50 cursor-pointer text-base"
                >
                  Explore Packages
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Sample data
const values = [
    {
    title: "Our Motto",
    description:
      "It’s time to take a break, relax, and learn about leisure…at Verve Luxe Scenic  we say “Adventure awaits you!”",
  },
  {
    title: "Our Vision",
    description:
      "To become the most preferred Tour Operator in the region and our clients’ best friend by always providing the best possible product, with the highest quality of services, and demonstrating faithfully our commitment towards social and environmental responsibility.",
  },
  {
    title: "Our Values",
    description:
      "Our customers and partners are extensions to our families and we ensure their comfort, safety and happiness. Our employees are provided with a safe and pleasant working environment in which they can grow professionally and are valued for their contributions.",
  },
  {
    title: "Key Principles",
    description:
      "Plan ahead and prepare. Travel and camp on durable surfaces. Dispose of waste properly. Leave what you find. Minimize camp fire impacts. Respect wildlife. Be considerate of other visitors",
  },

];
