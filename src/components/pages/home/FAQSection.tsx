export function FAQSection() {
  const faqs = [
    {
      q: "How do I choose my exact correct apparel sizing configuration?",
      a: "Each individual design contains a customized size blueprint link visible directly in the details component. Follow the explicit bust, waist, and hip guidelines detailed inside.",
    },
    {
      q: "Are the textile selections environmentally verified and ethical?",
      a: "Yes, our production uses organic cotton variants, verified flax linens, and ethical weaving mills that match global premium environmental criteria.",
    },
    {
      q: "What is your processing window for domestic and international shipments?",
      a: "Orders leave the distribution facility within forty-eight business hours. Domestic options arrive within three standard business tracking days.",
    },
  ];

  return (
    <section className="py-20 bg-[#FDF6F0]/40 border-b border-stone-200">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-stone-900 font-medium">Customer Care Inquiries</h2>
          <p className="text-stone-600 mt-2">Quick responses regarding sizing profiles, delivery parameters, and handling rules.</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-stone-200 p-6 rounded-xl shadow-sm">
              <h3 className="font-serif text-lg font-medium text-stone-900 mb-2">
                {faq.q}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
