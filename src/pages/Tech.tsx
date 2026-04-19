import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cpu, Zap, Code2, Layers, ShieldCheck, Globe, Terminal } from "lucide-react";
import techAi from "@/assets/tech-ai.png";
import techDashboard from "@/assets/tech-dashboard.png";

const techVideo = "/videos/tech-video.mp4";

const TechBracket = () => (
  <>
    <div className="tech-bracket tech-bracket-tl" />
    <div className="tech-bracket tech-bracket-tr" />
    <div className="tech-bracket tech-bracket-bl" />
    <div className="tech-bracket tech-bracket-br" />
  </>
);

const features = [
  {
    icon: Cpu,
    title: "AI-Driven Editing",
    description: "Our proprietary LLM-powered editor provides real-time technical validation and stylistic suggestions while retaining your unique voice.",
    img: techAi
  },
  {
    icon: Zap,
    title: "Edge Publishing",
    description: "Content is distributed instantly across 150+ edge nodes globally, ensuring sub-100ms load times for readers everywhere.",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
  },
  {
    icon: Code2,
    title: "Developer First",
    description: "Fully documented REST API, Webhooks, and React component library for seamless integration with your existing stack.",
    img: techDashboard
  },
  {
    icon: Layers,
    title: "Modern Stack",
    description: "Built on React, Vite, and HSL-driven design tokens for high-performance and absolute visual consistency.",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: ShieldCheck,
    title: "Inherent Security",
    description: "Advanced sandboxing for code embeds and secure authentication protocols to protect your intellectual property.",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Globe,
    title: "SEO Optimized",
    description: "Automatic generation of metadata, schema markup, and sitemaps to ensure your technical content reaches its audience.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
  },
];

const TechPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar />
      
      {/* Background Tech Grid */}
      <div className="fixed inset-0 tech-grid pointer-events-none z-0" />

      <main className="relative z-10 pt-32 pb-20">
        {/* Floating Code Snippets */}
        <div className="absolute top-40 left-[10%] opacity-10 pointer-events-none select-none font-mono text-xs hidden xl:block animate-float">
          <pre>{`const engine = new LuminaCore({
  ai: 'enabled',
  edge: true,
  render: 'instant'
});`}</pre>
        </div>
        <div className="absolute top-96 right-[15%] opacity-10 pointer-events-none select-none font-mono text-xs hidden xl:block animate-float" style={{ animationDelay: '1s' }}>
          <pre>{`{
  "status": "200",
  "data": "Insight published",
  "latency": "42ms"
}`}</pre>
        </div>

        {/* Hero Section */}
        <section className="container-tight mb-24 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold tracking-widest uppercase mb-6">
                <Terminal className="h-3 w-3" /> System Architecture
              </div>
              <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-tight hover-glitch transition-all cursor-default">
                The engine behind <span className="text-gradient-accent">modern publishing</span>
              </h1>
              <p className="mt-8 text-xl text-muted-foreground leading-relaxed max-w-xl">
                At Twelve Lords, we've rebuilt the publishing pipeline from the ground up for the technical age. Discover the tools and infrastructure that power premium tech content.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative p-2"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden border border-border shadow-accent shadow-card aspect-video lg:aspect-square group">
                <TechBracket />
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                >
                  <source src={techVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8">
                   <div className="glass px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-white/10">
                      <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                      Core Engine Running
                   </div>
                </div>
              </div>
              {/* Decorative pulse ring */}
              <div className="absolute inset-0 rounded-[3rem] border border-accent/20 animate-pulse-glow" style={{ margin: '-10px' }} />
            </motion.div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="container-tight grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group h-full"
            >
              <div className="glass h-full p-8 rounded-3xl border border-white/5 hover:border-accent/40 shadow-glass transition-all duration-500 flex flex-col overflow-hidden">
                <TechBracket />
                
                {f.img && (
                  <div className="relative mb-6 rounded-2xl overflow-hidden aspect-video border border-white/5 shadow-inner">
                    <img src={f.img} alt={f.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  </div>
                )}
                
                <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-accent/10 transition-all duration-500 group-hover:rotate-6">
                  <f.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed flex-grow">{f.description}</p>
                
                {/* Decorative scanning line animation */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-accent opacity-0 group-hover:opacity-40 -translate-y-full group-hover:translate-y-[400px] transition-all duration-[2s] ease-in-out pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </section>

        {/* Developer CTA */}
        <section className="container-tight relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 rounded-[3.5rem] bg-secondary/30 border border-white/5 relative overflow-hidden text-center backdrop-blur-md"
          >
            <TechBracket />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-radial opacity-10 pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent/20 blur-[120px] rounded-full" />
            
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6">Build with <span className="text-gradient-accent">Lumina</span></h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
              Standard API documentation just didn't cut it. We've built an interactive playground where you can test our edge publishing capabilities in real-time.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
               <button className="relative px-10 py-4 font-bold border-2 border-accent text-accent rounded-full hover:bg-accent hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(var(--accent-rgb),0.2)]">
                  API Documentation
               </button>
               <button className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-lg">
                  Join Beta Program
               </button>
            </div>
            
            <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-12 opacity-40 grayscale group-hover:grayscale-0 transition-all">
               {['Next.js', 'Vite', 'Node.js', 'Rust', 'WebAssembly'].map(tech => (
                 <span key={tech} className="font-mono text-sm font-bold tracking-tighter uppercase">{tech}</span>
               ))}
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TechPage;
