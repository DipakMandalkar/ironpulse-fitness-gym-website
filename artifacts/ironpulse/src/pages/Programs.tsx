import { Layout } from "@/components/layout/Layout"
import { PageHero } from "@/components/PageHero"
import { Button } from "@/components/ui/button"
import { Link } from "wouter"
import { motion } from "framer-motion"
import { Dumbbell, Flame, HeartPulse, Target, Users, Apple, Clock, BarChart } from "lucide-react"

const programs = [
  {
    id: 1,
    title: "Strength & Power",
    description: "Build raw strength, perfect your form, and push heavy weights. This program focuses on compound movements like squats, deadlifts, and bench presses to maximize muscle recruitment and central nervous system adaptation.",
    icon: Dumbbell,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    duration: "12 Weeks",
    intensity: "High",
    level: "Intermediate - Advanced"
  },
  {
    id: 2,
    title: "Hyper-Shred Weight Loss",
    description: "A combination of high-volume lifting and intense cardiovascular circuits designed to keep your heart rate up and maximize caloric burn long after your workout is finished.",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop",
    duration: "8 Weeks",
    intensity: "Extreme",
    level: "All Levels"
  },
  {
    id: 3,
    title: "HIIT Conditioning",
    description: "High-Intensity Interval Training that alternates between intense bursts of activity and fixed periods of less-intense active recovery. Perfect for those with limited time who want maximum cardiovascular benefits.",
    icon: HeartPulse,
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1000&auto=format&fit=crop",
    duration: "Ongoing",
    intensity: "High",
    level: "All Levels"
  },
  {
    id: 4,
    title: "Elite Personal Training",
    description: "Work one-on-one with our certified expert coaches. We'll design a program tailored specifically to your body mechanics, goals, and lifestyle. Includes form correction and progress tracking.",
    icon: Target,
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop",
    duration: "Custom",
    intensity: "Custom",
    level: "All Levels"
  },
  {
    id: 5,
    title: "Group Classes",
    description: "Feed off the energy of the pack. From Spin and Yoga to Bootcamps and Boxing, our group classes offer variety to keep your routine fresh and your motivation high.",
    icon: Users,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop",
    duration: "45-60 Mins",
    intensity: "Varies",
    level: "All Levels"
  },
  {
    id: 6,
    title: "Nutrition Coaching",
    description: "You can't out-train a bad diet. Our nutrition experts will help you build sustainable eating habits, calculate macros, and fuel your body for optimal performance and recovery.",
    icon: Apple,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000&auto=format&fit=crop",
    duration: "Ongoing",
    intensity: "Low",
    level: "All Levels"
  }
]

export default function Programs() {
  return (
    <Layout>
      <PageHero 
        title="Training Programs" 
        subtitle="Scientifically designed to break plateaus and build the ultimate physique."
        imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
              >
                {/* Image side */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-2xl z-0 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                  <div className="relative z-10 aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-xl">
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
                    <div className="absolute bottom-6 left-6 bg-card/90 backdrop-blur p-3 rounded-full border border-border">
                      <program.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>

                {/* Content side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold tracking-wider mb-4 uppercase">{program.title}</h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-6 border-y border-border">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Duration</p>
                        <p className="font-semibold text-foreground">{program.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <BarChart className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Intensity</p>
                        <p className="font-semibold text-foreground">{program.intensity}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 col-span-2">
                      <Users className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Perfect For</p>
                        <p className="font-semibold text-foreground">{program.level}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link href="/membership">
                      <Button size="lg" className="w-full sm:w-auto">Start This Program</Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card border-t border-border text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-wider mb-6">Not sure where to start?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
            Book a free consultation with one of our expert trainers to discuss your goals and find the perfect program for your body type.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              Book Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  )
}
