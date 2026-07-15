"use client";

import { Star } from "lucide-react";

export const TestimonialSection = () => {
  const reviews = [
    {
      quote: "The fabric weight and stitching match luxury couture standard. My evening gown turned heads all night.",
      author: "Victoria Vance",
      location: "New York City",
    },
    {
      quote: "Finding high-quality linen items that actually hang right is rare. StyleYOU has completely resolved my seasonal shopping search.",
      author: "Helena Harlow",
      location: "London",
    },
    {
      quote: "Customer care guided my custom sizing metrics flawlessly. Exceptional shipping presentation.",
      author: "Seraphina Stone",
      location: "Paris",
    },
  ];

  return (
    <section className="py-20 bg-white border-b border-stone-200">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-stone-900 font-medium">The StyleYOU Society</h2>
          <p className="text-stone-600 mt-2">Read honest styling transformations directly from our clients.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((rev, index) => (
            <div key={index} className="border border-stone-200 p-8 rounded-2xl bg-[#FDF6F0]/30 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex gap-1 text-rose-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="size-4 fill-current" />)}
                </div>
                <p className="text-stone-700 leading-relaxed italic font-serif">
                  {rev.quote}
                </p>
              </div>
              <div className="mt-8 border-t border-stone-200 pt-4">
                <h4 className="font-semibold text-stone-900">{rev.author}</h4>
                <p className="text-xs text-stone-500 uppercase tracking-wider">{rev.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
