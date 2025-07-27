import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Contact Form Section */}
      <section className="py-16 bg-white">
        <div className="px-4 md:px-10">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h1 className="text-3xl font-bold  text-gray-900 mb-4">
                Contact Us
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Have questions or ready to plan your next adventure? Our travel
                experts are here to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center mr-4">
                    <Phone className="h-5 w-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <p className="text-gray-600">
                      +254 743 311 700 (+254 705 648 261)
                    </p>
                    <p className="text-gray-600">+254 701 667 570</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center mr-4">
                    <Mail className="h-5 w-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <p className="text-gray-600">
                      deals@verveluxescenicadventures.com
                    </p>
                    <p className="text-gray-600">
                      {/* support@wanderlusttravel.com */}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="space-y-6 mt-26">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center mr-4">
                      <MapPin className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Main Office</h3>
                      <p className="text-gray-600">Nairobi, Kenya.</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center mr-4">
                    <Clock className="h-5 w-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Business Hours</h3>
                    <p className="text-gray-600">Weekdays: Open 24/7</p>
                    <p className="text-gray-600">weekends: Open 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="px-4 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find quick answers to common questions
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="font-bold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Sample data

const faqs = [
  {
    question: "How do I book a trip?",
    answer:
      "You can book a trip by visiting our website, go through our exclusive travel catalogue and packages then contact our travel experts directly by phone or email for personalized assistance . We are open 24/7 .",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, bank transfers, and in some locations, we offer payment plans.",
  },
  {
    question: "Can I customize my travel package?",
    answer:
      "We specialize in creating custom itineraries tailored to your preferences, budget, and schedule. Contact our team to start planning your personalized journey.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Our cancellation policy varies depending on the destination and package. Generally, cancellations made 60+ days before departure receive a full refund minus a small administrative fee. Please refer to the specific terms for your booking or contact us for details.",
  },
  {
    question: "Do you offer travel insurance?",
    answer:
      "Yes, we offer comprehensive travel insurance options to protect your trip investment. We strongly recommend purchasing travel insurance for all international trips.",
  },
];
