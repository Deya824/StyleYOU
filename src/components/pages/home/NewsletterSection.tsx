import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  return (
    <section className="py-20 bg-[#F7E7CE] text-stone-900">
      <div className="container mx-auto px-6 max-w-2xl text-center space-y-6">
        <h2 className="font-serif text-4xl font-medium tracking-tight"> Join the StyleYOU Society</h2>
        <p className="text-stone-700 max-w-md mx-auto">
          Subscribe to gain priority access regarding private gallery events, seasonal catalogs, and unique edition releases.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <Input 
            type="email" 
            placeholder="Enter your email address" 
            className="rounded-full border-stone-400 bg-white text-stone-900 focus-visible:ring-rose-500 placeholder:text-stone-400"
          />
          <Button className="rounded-full bg-stone-950 hover:bg-stone-800 text-white px-8 font-medium shrink-0">
            Subscribe
          </Button>
        </div>
      </div>
    </section>
  );
}