import { cn } from "@/lib/utils";

interface BlogPost {
  id: string;
  title: string;
  date: string;
  image: string;
  slug: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Development in 2024",
    date: "Dec 28, 2023",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    slug: "future-web-dev-2024"
  },
  {
    id: "2",
    title: "Mastering React Server Components",
    date: "Dec 25, 2023",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    slug: "mastering-rsc"
  },
  {
    id: "3",
    title: "Building Scalable E-commerce Solutions",
    date: "Dec 20, 2023",
    image: "https://images.unsplash.com/photo-1556742031-c6961e8560b0?auto=format&fit=crop&q=80&w=800",
    slug: "scalable-ecommerce"
  }
];

export function BlogSection() {
  return (
    <section className="py-24 bg-theme-primary">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            Latest from our Blog
          </h2>
          <p className="text-theme-secondary max-w-2xl">
            Insights, tutorials, and updates from the team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl mb-4 bg-gray-100 dark:bg-gray-800">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <span className="text-sm text-theme-secondary">
                  {post.date}
                </span>
                <h3 className="text-xl font-semibold text-theme-primary group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
