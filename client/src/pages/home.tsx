import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shirt, Sparkles, Home, Footprints, Clock, Leaf, Truck, Tag, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/clean_folded_laundry_stack_with_soft_lighting.png";

export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const services = [
    {
      icon: Shirt,
      title: "Laundry Services",
      description: "Expert washing, drying, and folding for everyday clothes. Perfectly crisp, every time.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Sparkles,
      title: "Dry Cleaning",
      description: "Specialized care for suits, silks, and delicate fabrics that require professional attention.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Home,
      title: "Household Care",
      description: "Revitalize your home with deep cleaning for curtains, duvets, carpets, and upholstery.",
      color: "bg-teal-50 text-teal-600"
    },
    {
      icon: Footprints,
      title: "Shoe & Leather",
      description: "Restoration and premium care to bring the shine back to your favorite shoes and bags.",
      color: "bg-amber-50 text-amber-600"
    }
  ];

  const features = [
    {
      icon: Truck,
      title: "Doorstep Collection",
      description: "Schedule a pickup and we'll be there. No carrying heavy bags."
    },
    {
      icon: Clock,
      title: "Express Delivery",
      description: "Get your fresh clothes back in as little as 24 hours."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "We use biodegradable solvents that are safe for your skin and the planet."
    },
    {
      icon: Tag,
      title: "Transparent Pricing",
      description: "Quality service at competitive rates with no hidden fees."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/20">
      <Navbar />
      
      {/* Hero Section - Elegant & Centered */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax-feel */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Pristine Laundry" 
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/30" /> {/* Darken slightly for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium tracking-wide">
              PREMIUM CARE FOR YOUR WARDROBE
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-8 text-white leading-[1.1] tracking-tight text-balance shadow-sm">
              Impeccably Clean.<br/>Effortlessly Delivered.
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-white/90 font-light max-w-2xl mx-auto leading-relaxed">
              We combine artisan care with modern convenience to keep your clothes looking their absolute best.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <Link href="/booking">
                <Button size="lg" className="h-14 px-10 rounded-full text-lg shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 transition-all hover:scale-105">
                  Schedule Pickup
                </Button>
              </Link>
              <Link href="#services">
                <Button size="lg" variant="outline" className="h-14 px-10 rounded-full text-lg bg-white/10 backdrop-blur-md text-white border-white/40 hover:bg-white hover:text-primary transition-all">
                  Explore Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section - Clean Grid */}
      <section id="services" className="py-32 bg-background relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-primary">Curated Services</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                From your daily essentials to your most dry-clean-only garments, we treat every item with individual attention and expert care.
              </p>
            </div>
            <Link href="/booking">
              <Button variant="ghost" className="group text-primary text-lg">
                View full price list <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="group h-full p-8 rounded-[2rem] bg-secondary/30 hover:bg-white border border-transparent hover:border-border/50 transition-all duration-300 hover:shadow-elegant-hover">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${service.color} bg-white shadow-sm`}>
                    <service.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Organized Layout */}
      <section id="why-us" className="py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 order-2 lg:order-1">
               <div className="relative">
                 <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-[2.5rem] rotate-3 blur-xl" />
                 <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-white">
                    {/* Abstract/Clean Visual Representation */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                       <div className="text-center p-8">
                          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/5 mb-6 text-primary">
                             <Sparkles className="w-12 h-12" />
                          </div>
                          <h4 className="text-2xl font-bold text-primary mb-2">Pristine Promise</h4>
                          <p className="text-muted-foreground">100% Satisfaction Guaranteed</p>
                       </div>
                    </div>
                    
                    {/* Stats Card Overlay */}
                    <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-xl border border-white/50 shadow-lg">
                       <div className="flex justify-between items-center">
                          <div>
                             <div className="text-3xl font-bold text-primary">24h</div>
                             <div className="text-sm text-muted-foreground font-medium">Turnaround Time</div>
                          </div>
                          <div className="h-10 w-px bg-border/60" />
                          <div>
                             <div className="text-3xl font-bold text-primary">5k+</div>
                             <div className="text-sm text-muted-foreground font-medium">Garments Cleaned</div>
                          </div>
                       </div>
                    </div>
                 </div>
               </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <span className="text-accent font-bold tracking-wider text-sm uppercase mb-2 block">The Pristine Difference</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 text-primary leading-tight">
                Why we are the preferred choice for fabric care.
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="mt-1 w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center shadow-sm shrink-0">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-2 text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 pt-8 border-t border-border/60">
                <div className="flex flex-wrap gap-6 items-center">
                   <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> Insured Service
                   </div>
                   <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> Hygiene Certified
                   </div>
                   <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-green-500" /> Expert Staff
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section - Elegant Timeline */}
      <section id="process" className="py-32 bg-primary relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">How It Works</h2>
            <p className="text-white/80 text-xl max-w-2xl mx-auto font-light">
              Experience the seamless journey from messy to pristine in four simple steps.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Timeline Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-white/20 -translate-y-1/2" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { title: "Book Online", desc: "Select your service & time", step: "1" },
                { title: "We Collect", desc: "Pickup from your doorstep", step: "2" },
                { title: "Expert Care", desc: "Professional cleaning", step: "3" },
                { title: "Delivered", desc: "Fresh & folded return", step: "4" }
              ].map((step, i) => (
                <div key={i} className="relative group">
                  <div className="flex flex-col items-center text-center relative z-10">
                    <div className="w-16 h-16 rounded-full bg-primary border-4 border-white/20 text-white font-heading font-bold text-2xl flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 group-hover:bg-white group-hover:text-primary transition-all duration-300">
                      {step.step}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-20 text-center">
             <Link href="/booking">
                <Button className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full font-bold shadow-lg">
                   Start Your Order
                </Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Minimal CTA */}
      <section className="py-32 bg-background text-center">
        <div className="container mx-auto px-4">
           <div className="max-w-3xl mx-auto bg-secondary/30 rounded-[3rem] p-12 md:p-16 border border-border/50">
              <h2 className="text-4xl font-heading font-bold mb-6 text-primary">Ready to reclaim your free time?</h2>
              <p className="text-xl text-muted-foreground mb-10 font-light">
                Join thousands of satisfied customers who trust Pristine Laundry with their wardrobe.
              </p>
              <Link href="/booking">
                <Button size="lg" className="text-lg px-12 py-6 rounded-full shadow-xl shadow-primary/20">
                  Book Now - Get 10% Off
                </Button>
              </Link>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
