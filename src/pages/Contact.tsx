import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";

const ContactInfo = [
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@twelvelords.com",
    href: "mailto:hello@twelvelords.com",
  },
  {
    icon: MessageSquare,
    label: "Live Chat",
    value: "Start a conversation",
    href: "#",
  },
  {
    icon: MapPin,
    label: "Our Office",
    value: "123 Tech Avenue, SF",
    href: "#",
  },
];

const Contact = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <section className="container-tight">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column: Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">Contact Us</span>
              <h1 className="mt-4 font-display font-bold text-5xl md:text-6xl leading-tight">
                Let's start a <br /><span className="text-gradient-accent">conversation.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed">
                Have a question about our platform, a technical inquiry, or just want to say hi? We're here to help.
              </p>

              <div className="mt-12 space-y-8">
                {ContactInfo.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-center gap-6 group"
                  >
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{item.label}</p>
                      <p className="text-xl font-bold group-hover:text-accent transition-colors">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/10 shadow-glass relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 blur-[100px] -mr-32 -mt-32" />
              
              <form className="relative space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">First Name</label>
                    <input 
                      type="text" 
                      placeholder="Jane" 
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="jane@example.com" 
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us what's on your mind..." 
                    className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none"
                  />
                </div>

                <button className="w-full bg-accent text-accent-foreground rounded-xl py-4 font-bold shadow-accent-glow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                  Send Message <Send className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
