import { Award, Package, ShieldCheck, Truck } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <main className="container py-16 mx-auto">
      {/* Hero */}
      <section className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
          About StyleYOU
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Timeless Elegance For The Modern Woman
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground">
          StyleYOU is a curated fashion boutique dedicated to helping you dress
          like you rule. From everyday essentials to statement pieces for
          special occasions, every item in our collection is chosen for
          quality, fit, and timeless style.
        </p>
      </section>

      {/* Stats */}
      <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-4xl font-bold">500+</h2>
            <p className="mt-2 text-muted-foreground">Exclusive Silhouettes</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-4xl font-bold">10K+</h2>
            <p className="mt-2 text-muted-foreground">Wardrobes Transformed</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-4xl font-bold">99%</h2>
            <p className="mt-2 text-muted-foreground">Satisfaction Rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-8 text-center">
            <h2 className="text-4xl font-bold">12</h2>
            <p className="mt-2 text-muted-foreground">Global Flagship Points</p>
          </CardContent>
        </Card>
      </section>

      {/* Mission */}
      <section className="mt-20 grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Our Mission</h2>

          <p className="mt-6 text-muted-foreground leading-8">
            Our mission is to make discovering quality fashion simple, joyful,
            and personal. We hand-select every piece in our collection for its
            craftsmanship, comfort, and enduring style — so you can build a
            wardrobe you love wearing, not one you outgrow each season.
          </p>

          <p className="mt-4 text-muted-foreground leading-8">
            We believe great style shouldn&apos;t come at the cost of quality,
            comfort, or the planet — which is why we partner with mills and
            makers who share that same commitment.
          </p>
        </div>

        <div className="grid gap-6">
          <Card>
            <CardContent className="flex items-start gap-4 py-6">
              <Truck className="mt-1 h-8 w-8 text-primary" />

              <div>
                <h3 className="font-semibold">Complimentary Shipping</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Enjoy free premium delivery on all orders over $100.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 py-6">
              <ShieldCheck className="mt-1 h-8 w-8 text-primary" />

              <div>
                <h3 className="font-semibold">Secure Checkout</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Your personal details and payments are protected with fully
                  encrypted checkout.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 py-6">
              <Package className="mt-1 h-8 w-8 text-primary" />

              <div>
                <h3 className="font-semibold">Boutique Quality</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Every item is crafted from hand-selected, premium fabrics
                  sourced from ethical mills.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-start gap-4 py-6">
              <Award className="mt-1 h-8 w-8 text-primary" />

              <div>
                <h3 className="font-semibold">Effortless Returns</h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  Not entirely perfect? Enjoy our simple 14-day return window,
                  no questions asked.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Closing */}
      <section className="mt-24 rounded-2xl bg-muted p-10 text-center">
        <h2 className="text-3xl font-bold">Thank You for Choosing StyleYOU</h2>

        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          We&apos;re committed to curating quality fashion, delivering
          exceptional service, and creating a shopping experience as elegant
          as the pieces we sell. Your trust inspires us to keep improving
          every day.
        </p>
      </section>
    </main>
  );
}
