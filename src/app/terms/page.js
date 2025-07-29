import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Users, Globe, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function TermsPage() {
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
            Terms and Conditions
          </h1>
        </div>
      </section>

      {/* Our Story */}
     <section className="py-16 bg-white">
  <div className="px-4 md:px-10 max-w-5xl mx-auto">
    <div className="grid md:grid-cols-1 gap-12 items-start">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center md:text-left">
          Verve Luxe Scenic Adventures Terms and Conditions.
        </h2>

        <div className="space-y-8 text-gray-700 text-base leading-relaxed">
          {[
            {
              title: "PRICES",
              content:
                "These includes expenses as outlined in the itineraries, brochures or website.",
            },
            {
              title: "TRANSPORTATION",
              content:
                "Transportation, Transfers, Excursions and tours shall be by one safari vehicle which include 4 wheel tour van, safari and saloon cars. On special request, we can organize for 4x4 Cruiser or Mercedes tourist truck but the cost is slightly higher.",
            },
            {
              title: "BOOKINGS",
              content:
                "A deposit of 50% of the cost of safari shall be required for any booking not later than 30 days before the date of the safari.",
            },
            {
              title: "PAYMENTS",
              content:
                "All safaris must be fully paid for before the commencement of the safari.",
            },
            {
              title: "SAFARI ORIENTATION",
              content:
                "Unless the safari is private, clients will share facilities with others. Clients are therefore advised to be good-natured and enjoy being with others. Be prepared to encounter customs and habits, which may be different from your own and forms part of the adventure.",
            },
            {
              title: "CHANGES OF ITINERARIES",
              content:
                "The sequence of itineraries is normally adhered to but the company reserves the right to make alterations occasioned by weather, road works, high season congestion or any other unforeseen circumstances.",
            },
            {
              title: "CANCELLATION",
              content:
                "In case a booking is cancelled, the following cancellation policies shall apply: No show - 100%, 1–7 days - 75%, 7–14 days - 50%, Above 14 days - 25%. The specific hotels and airline cancellation prices will also apply.",
            },
            {
              title: "LIABILITY",
              content:
                "The company liability to passengers carried in the vehicles for transfers, excursions and tours are governed by the law of Kenya and all claims are subject to the courts of Kenya. While every care is taken, the company shall not be held liable for loss or damage to personal belongings and clients are advised to arrange relevant travel insurance unless advised as included.",
            },
            {
              title: "SUB CONTRACT",
              content:
                "The company reserves the right to subcontract any part of the full safari and in the event of such subcontract, all the above terms shall apply.",
            },
            {
              title: "VISAS",
              content:
                "Visas are at the discretion of the immigration office(s) and Verve Luxe Scenic Adventures Ltd does not have control over them. Visa fees are not refundable even when it is not processed on time. Verve Luxe Scenic Adventures Ltd is not liable for visa delays or any implications arising from this delay.",
            },
            {
              title: "FLIGHTS",
              content:
                "Clients to cross-check flight timings and names of the flight including their names at the time of booking and rectify any errors before tickets are issued. Any changes after, the cost is borne by the client. Verve Luxe Scenic Adventures Ltd is not liable for errors arising from this and subsequent costs.",
            },
          ].map((item, i) => (
            <div key={i}>
              <h5 className="text-2xl font-bold text-gray-900 mb-2">
                {item.title}
              </h5>
              <p>{item.content}</p>
            </div>
          ))}
        </div>
      </div>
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
