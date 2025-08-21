import { notFound } from "next/navigation";
import { allPackages } from "@/lib/data";
import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export async function generateStaticParams() {
  return allPackages.map((pkg) => ({ slug: pkg.slug }));
}

export default async function PackageDetails({ params }) {
  const pkg = allPackages.find((p) => p.slug === params.slug);

  if (!pkg) return notFound();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{pkg.name}</h1>
      <div className="relative w-full h-[400px] mb-6">
        <Image
          src={pkg.image}
          alt={pkg.name}
          fill
          className="object-cover rounded"
        />
      </div>
      <div className="flex gap-4 flex-wrap text-gray-600 text-sm mb-4">
        <span className="flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          {pkg.location}
        </span>
        <span className="flex items-center">
          <Calendar className="h-4 w-4 mr-1" />
          {pkg.duration}
        </span>
      </div>
      {pkg.details?.length > 0 && (
        <ul className="mb-6 space-y-2">
          {pkg.details.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-gray-700">• {item}</span>
            </li>
          ))}
        </ul>
      )}
      <h1 className="text-large font-bold mb-4">Includes:</h1>
      {pkg.includes?.length > 0 && (
        <ul className="mb-6 space-y-2">
          {pkg.includes.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-gray-700">• {item}</span>
            </li>
          ))}
        </ul>
      )}{" "}
      <h1 className="text-large font-bold mb-4">Ecludes:</h1>
      {pkg.excludes?.length > 0 && (
        <ul className="mb-6 space-y-2">
          {pkg.excludes.map((item, i) => (
            <li key={i} className="flex items-start">
              <span className="text-gray-700">• {item}</span>
            </li>
          ))}
        </ul>
      )}
      <div className="text-xl font-bold text-teal-600 mb-4">
        from ${" "}
        {typeof pkg.price === "number"
          ? pkg.price.toLocaleString()
          : "Call for more information"}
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
  );
}
