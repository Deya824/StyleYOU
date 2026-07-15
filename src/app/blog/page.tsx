import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
};

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "5 Wardrobe Staples Every Woman Needs This Season",
    excerpt:
      "From the perfect midi dress to a tailored blazer, these are the pieces that quietly do the most work in any closet — versatile, timeless, and easy to style five different ways.",
    date: "July 2, 2026",
    readTime: "4 min read",
    category: "Style Guide",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
  },
  {
    id: "2",
    title: "How to Style One Dress for Three Completely Different Occasions",
    excerpt:
      "A great dress shouldn't sit in your closet waiting for 'the right event.' Here's how to take a single silhouette from a daytime brunch to a formal evening out with just a few swaps.",
    date: "June 24, 2026",
    readTime: "5 min read",
    category: "Styling Tips",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446",
  },
  {
    id: "3",
    title: "Caring for Delicate Fabrics: A Simple Guide to Making Your Pieces Last",
    excerpt:
      "Satin, linen, and fine knitwear all deserve a little extra care. These simple washing and storage habits will keep your favorite pieces looking new for years, not just months.",
    date: "June 15, 2026",
    readTime: "3 min read",
    category: "Care Guide",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f",
  },
  {
    id: "4",
    title: "Building a Capsule Wardrobe Without Sacrificing Personality",
    excerpt:
      "Minimal doesn't have to mean boring. Here's how to choose a tight, intentional collection of pieces that still feels distinctly and unmistakably you.",
    date: "June 5, 2026",
    readTime: "6 min read",
    category: "Wardrobe Planning",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
  },
];

export default function BlogPage() {
  return (
    <main className="container py-16 mx-auto px-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">
          The StyleYOU Journal
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Style Notes & Stories
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Styling tips, fabric care guides, and everything in between — from
          our team to your closet.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="group overflow-hidden rounded-xl border bg-background transition-all hover:shadow-lg"
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="space-y-3 p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-primary">
                {post.category}
              </span>

              <h2 className="text-xl font-semibold leading-snug">
                {post.title}
              </h2>

              <p className="text-sm text-muted-foreground line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-muted-foreground">
          Looking for something specific?{" "}
          <Link href="/contact" className="text-primary underline underline-offset-4">
            Get in touch with our styling team
          </Link>
          .
        </p>
      </div>
    </main>
  );
}