import { Link } from "wouter"
import { motion } from "framer-motion"
import { Layout } from "@/components/layout/Layout"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, Activity, Zap, Users, Trophy, Target, 
  Dumbbell, Timer, Star, CheckCircle2
} from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
}

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* landing page hero scenic mountain landscape - replacing with gym */}
          {/* gym heavy lifting intense dark */}
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym background" 
            className="w-full h-full object-cover object-center scale-105 animate-[pulse_20s_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-background/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
        </div>

        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Unleash Your Potential</span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold leading-[0.9] mb-6 drop-shadow-xl text-foreground">
                Train <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Hard.</span><br/>
                Transform <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Strong.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
                Join IronPulse Fitness and unlock your full potential. State-of-the-art equipment, elite trainers, and a community that pushes you to be your best.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/membership">
                  <Button size="lg" className="w-full sm:w-auto text-lg h-14 group">
                    Join Now
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/programs">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 bg-background/50 backdrop-blur-sm border-white/20 text-white hover:bg-white hover:text-black">
                    View Programs
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT / STATS SECTION */}
      <section className="py-20 relative bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
                More Than Just A Gym. <br/><span className="text-primary">It's A Lifestyle.</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                At IronPulse Fitness, we believe transformation begins the moment you decide to push beyond your limits. Our state-of-the-art facility and expert trainers are dedicated to helping you achieve your strongest self. No excuses, just results.
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-border">
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-1">500+</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">Active Members</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-1">15+</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">Expert Trainers</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-1">50+</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">Weekly Classes</p>
                </div>
                <div>
                  <h4 className="text-4xl font-display font-bold text-primary mb-1">10 Yrs</h4>
                  <p className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">Of Excellence</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              {...fadeInUp}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-border"
            >
              {/* gym equipment workout floor */}
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Floor" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-card/90 backdrop-blur-sm border border-border p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-bold text-foreground">Award Winning Facility</h5>
                    <p className="text-sm text-muted-foreground">Voted best gym in the city 2023</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div {...fadeInUp}>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-4 uppercase tracking-wider">
                Elite <span className="text-primary">Programs</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Whether you're a beginner or an elite athlete, we have a program designed to push your boundaries and deliver measurable results.
              </p>
            </motion.div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Dumbbell, title: "Strength Training", desc: "Build raw power, increase muscle mass, and perfect your lifting technique." },
              { icon: Activity, title: "Weight Loss", desc: "High-calorie burning routines designed to shed fat and build lean muscle." },
              { icon: Zap, title: "HIIT Workouts", desc: "High intensity intervals for maximum cardiovascular conditioning and results." },
              { icon: Target, title: "Personal Training", desc: "1-on-1 personalized coaching tailored exactly to your unique goals." }
            ].map((program, i) => (
              <motion.div 
                key={i} 
                variants={fadeInUp}
                className="bg-background rounded-2xl p-8 border border-border hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors"></div>
                <program.icon className="w-12 h-12 text-primary mb-6" />
                <h3 className="text-2xl font-display font-bold tracking-wide mb-3">{program.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">{program.desc}</p>
                <Link href="/programs" className="inline-flex items-center text-sm font-bold text-foreground hover:text-primary transition-colors uppercase tracking-wider">
                  Learn More <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TRANSFORMATION STORIES */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div {...fadeInUp} className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-2 uppercase tracking-wider">
                Real Results. <br/><span className="text-primary">Real People.</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Don't just take our word for it. See the incredible transformations from members of our community.
              </p>
            </div>
            <Link href="/membership">
              <Button variant="outline" className="shrink-0">Start Your Story</Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "James K.", quote: "Lost 40 lbs in 6 months. IronPulse completely changed my life and how I view fitness.", tag: "Weight Loss" },
              { name: "Maria T.", quote: "Went from skinny to strong. Best decision I ever made. The trainers here actually care.", tag: "Strength" },
              { name: "Chris B.", quote: "The facility is world-class. I PR'd every week since I joined the strength program.", tag: "Powerlifting" }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card p-8 rounded-2xl border border-border shadow-lg relative"
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-lg italic text-foreground mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <span className="text-xs font-semibold px-3 py-1 bg-secondary rounded-full text-secondary-foreground">
                    {testimonial.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN NOW CTA */}
      <section className="py-24 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-background/90"></div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-widest drop-shadow-lg">
              Ready to Transform?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
              Join thousands of members who have already changed their lives. Your first step towards greatness starts here.
            </p>
            <Link href="/membership">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 h-16 px-10 text-xl shadow-2xl hover:-translate-y-1 transition-all">
                Start Your Journey Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
