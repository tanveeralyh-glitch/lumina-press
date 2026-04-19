import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Users, Target, Rocket, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To empower every tech enthusiast to share their unique insights and build a global knowledge base.",
  },
  {
    icon: Rocket,
    title: "Innovation",
    text: "We believe in pushing the boundaries of how tech content is consumed and shared worldwide.",
  },
  {
    icon: Users,
    title: "Community",
    text: "Creating a space where writers and readers connect, collaborate, and grow together.",
  },
  {
    icon: Heart,
    title: "Quality",
    text: "Prioritizing depth, clarity, and technical accuracy in every piece of content we host.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="container-tight mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="mt-4 font-display font-extrabold text-5xl md:text-7xl leading-tight">
              We're building the future of <span className="text-gradient-accent">Tech Publishing</span>
            </h1>
            <p className="mt-8 text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Lumina Press (Twelve Lords) began with a simple idea: that great technical knowledge should be as beautiful to read as it is brilliant to understand.
            </p>
          </motion.div>
        </section>

        {/* Mission/Values Grid */}
        <section className="container-tight grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-accent/30 transition-colors group"
            >
              <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-colors">
                <v.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">{v.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{v.text}</p>
            </motion.div>
          ))}
        </section>

        {/* Story Section */}
        <section className="mt-32 bg-secondary/30 py-24">
          <div className="container-tight grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold mb-6">Born from Curiosity</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 2024, Twelve Lords was created by a group of engineers and designers who felt that traditional technical blogs lacked the "soul" of premium publications.
              </p>
              <p className="text-lg text-muted-foreground">
                We've built a platform that treats code snippets like art and tutorials like stories. Today, we're proud to host thousands of writers who share our vision for a more insightful and aesthetic tech web.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-3xl overflow-hidden glass border-8 border-white/5"
            >
               <div className="absolute inset-0 bg-gradient-accent opacity-20" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-9xl opacity-10 font-bold">12L</span>
               </div>
               <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team" 
                className="w-full h-full object-cover mix-blend-overlay grayscale hover:grayscale-0 transition-all duration-700"
               />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
