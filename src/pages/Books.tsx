import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Book, ShoppingCart, ExternalLink, Star } from "lucide-react";

const books = [
  {
    title: "The Modern Architect",
    author: "Elena Rivers",
    description: "A deep dive into distributed systems and the future of cloud computing.",
    price: "$29.99",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Pixel Perfect",
    author: "Marcus Chen",
    description: "Mastering UI design principles for the high-end web applications.",
    price: "$24.50",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
  },
  {
    title: "Rust for Realists",
    author: "Sarah J. Miller",
    description: "A practical guide to building high-performance applications with Rust.",
    price: "$34.99",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&q=80&w=600",
  },
];

const Books = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <section className="container-tight mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Lumina Press Library</span>
            <h1 className="mt-4 font-display font-extrabold text-5xl md:text-6xl leading-tight">
              Premium Tech <span className="text-gradient-accent">Publications</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto">
              Expertly curated books written by the world's leading tech thinkers, published exclusively under Lumina Press.
            </p>
          </motion.div>
        </section>

        <section className="container-tight grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {books.map((book, i) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-card hover:shadow-card-hover transition-all duration-500">
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              <h3 className="text-2xl font-bold mb-1 group-hover:text-accent transition-colors">{book.title}</h3>
              <p className="text-sm text-accent font-medium mb-3 uppercase tracking-wider">{book.author}</p>
              <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">{book.description}</p>
              
              <div className="flex items-center justify-end">
                <button className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 hover:text-accent transition-colors group/btn">
                  View Details <ExternalLink className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </section>

        {/* Call to Action */}
      </main>

      <Footer />
    </div>
  );
};

export default Books;
