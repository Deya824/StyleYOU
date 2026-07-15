import { Truck, ShieldCheck, Award, RotateCcw } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: <Truck className="size-6 text-rose-500" />,
      title: "Complimentary Shipping",
      description: "Enjoy free premium delivery on all orders over one hundred dollars.",
    },
    {
      icon: <Award className="size-6 text-rose-500" />,
      title: "Boutique Quality",
      description: "Every item is crafted from hand-selected, premium fabrics.",
    },
    {
      icon: <RotateCcw className="size-6 text-rose-500" />,
      title: "Effortless Returns",
      description: "Not entirely perfect? Enjoy our simple fourteen-day return window.",
    },
    {
      icon: <ShieldCheck className="size-6 text-rose-500" />,
      title: "Secure Checkout",
      description: "Your personal details are safe with our fully encrypted payments.",
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-stone-200">
      <div className="container mx-auto px-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center p-4">
            <div className="mb-4 p-3 bg-[#FDF6F0] rounded-full">
              {feature.icon}
            </div>
            <h3 className="font-serif text-lg font-semibold text-stone-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}