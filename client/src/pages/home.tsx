import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shirt, Sparkles, Home, Footprints, Clock, Leaf, Truck, Tag } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/clean_folded_laundry_stack_with_soft_lighting.png";

export default function HomePage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const services = [
    {
      icon: Shirt,
      title: "Laundry Services",
      description: "Wash & Fold, Premium Ironing, Stain Removal, and Delicate Fabric Care."
    },
    {
      icon: Sparkles,
      title: "Dry Cleaning",
      description: "Professional care for suits, blazers, wedding wear, and leather items."
    },
    {
      icon: Home,
      title: "Household Items",
      description: "Deep cleaning for curtains, carpets, sofas, blankets, and duvets."
    },
    {
      icon: Footprints,
      title: "Shoe & Leather",
      description: "Restoration, polishing, and cleaning for shoes, bags, and accessories."
    }
  ];

  const features = [
    {
      icon: Truck,
      title: "Free Pickup & Delivery",
      description: "Schedule at your convenience. We come to your doorstep."
    },
    {
      icon: Clock,
      title: "Express Service",
      description: "Same-day or next-day delivery options for urgent needs."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Biodegradable solvents and energy-efficient processes."
    },
    {
      icon: Tag,
      title: "Affordable Pricing",
      description: "Competitive rates without compromising on quality."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Pristine Laundry" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={fadeIn}
            className="max-w-2xl text-white"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 leading-tight">
              Professional Care for Your Clothes
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light">
              Premium laundry, dry cleaning, and home services delivered to your doorstep.
            </p>
            <div className="flex gap-4">
              <Link href="/booking">
                <Button size="lg" className="text-lg px-8 py-6 shadow-xl bg-accent hover:bg-accent/90 text-white border-none">
                  Book a Pickup
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white hover:text-primary">
                View Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-primary">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We offer a comprehensive range of cleaning services designed to make your life easier and keep your fabrics looking their best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group bg-card">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                      <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-heading font-bold mb-6 text-primary">Why Choose Us?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We combine expert care with modern convenience to provide the best laundry experience possible.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-bold text-lg">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 absolute -inset-4 -z-10 rotate-3" />
              <div className="aspect-square rounded-2xl bg-muted overflow-hidden shadow-2xl relative">
                 {/* Placeholder for feature image, utilizing a nice composed layout of services or happy customer */}
                 <div className="absolute inset-0 bg-primary/5 flex items-center justify-center text-primary/20">
                    <Sparkles className="h-32 w-32" />
                 </div>
                 <div className="absolute bottom-0 left-0 right-0 p-8 bg-white/90 backdrop-blur">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="flex -space-x-2">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                            ))}
                        </div>
                        <div className="font-bold text-primary">2k+ Happy Customers</div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold mb-4 text-white">How It Works</h2>
            <p className="text-white/80 text-lg">Simple, convenient, and hassle-free.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-white/20 -z-10" />
            
            {[
              { title: "Book Online", desc: "Select services & schedule pickup", step: "01" },
              { title: "We Collect", desc: "Our team picks up from your door", step: "02" },
              { title: "We Clean", desc: "Expert cleaning & premium care", step: "03" },
              { title: "We Deliver", desc: "Fresh clothes back to you", step: "04" }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-white text-primary font-heading font-bold text-3xl flex items-center justify-center mb-6 shadow-xl relative z-10">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-white/80">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-heading font-bold mb-6 text-primary">Ready for Fresh Clothes?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Experience the best laundry service in town. Schedule your first pickup today and get 10% off.
          </p>
          <Link href="/booking">
            <Button size="lg" className="text-lg px-12 py-6 shadow-xl">
              Book Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
