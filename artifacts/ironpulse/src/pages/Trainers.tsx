import { Layout } from "@/components/layout/Layout"
import { PageHero } from "@/components/PageHero"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Instagram, Twitter, Award, ChevronRight } from "lucide-react"

const trainers = [
  {
    id: 1,
    name: "Marcus Webb",
    specialty: "Strength & Powerlifting",
    bio: "Former competitive powerlifter with over 15 years of coaching experience. Marcus specializes in helping athletes break through plateaus and build elite-level raw strength safely.",
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?q=80&w=800&auto=format&fit=crop",
    certs: ["CSCS", "USAW L2"]
  },
  {
    id: 2,
    name: "Sofia Reyes",
    specialty: "HIIT & Cardio Conditioning",
    bio: "Sofia's high-energy classes are legendary. She combines her background in track athletics with modern functional fitness to create workouts that burn maximum fat and build incredible endurance.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop",
    certs: ["NASM-CPT", "CrossFit L1"]
  },
  {
    id: 3,
    name: "Derek Morgan",
    specialty: "Weight Loss & Nutrition",
    bio: "Derek focuses on the complete picture: training hard and eating right. His holistic approach has helped hundreds of clients sustainably lose weight and completely transform their body composition.",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
    certs: ["Precision Nutrition L2", "ACE-CPT"]
  },
  {
    id: 4,
    name: "Alex Turner",
    specialty: "Yoga & Mobility",
    bio: "Recovery is just as important as the workout. Alex specializes in active recovery, injury prevention, and building core stability through advanced yoga and mobility flows.",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
    certs: ["RYT 500", "FMS"]
  },
  {
    id: 5,
    name: "Jordan Lee",
    specialty: "Boxing & Striking",
    bio: "A former amateur Golden Gloves boxer, Jordan brings authentic striking technique to the gym floor. His sessions are a mix of intense conditioning and technical pad work.",
    image: "https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=800&auto=format&fit=crop",
    certs: ["USA Boxing Coach", "ISSA"]
  },
  {
    id: 6,
    name: "Sam Park",
    specialty: "Bodybuilding & Hypertrophy",
    bio: "If you want to pack on size and sculpt your physique, Sam is your coach. He applies science-backed hypertrophy protocols to help clients achieve their aesthetic goals.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
    certs: ["NSCA-CPT", "IFBB Pro"]
  }
]

export default function Trainers() {
  return (
    <Layout>
      <PageHero 
        title="Meet Our Experts" 
        subtitle="The architects behind your transformation."
        imageUrl="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl overflow-hidden border border-border group hover:border-primary/50 transition-colors flex flex-col h-full"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                  
                  {/* Social links overlaid on image */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <a href="#" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur text-foreground flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur text-foreground flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-3xl font-display font-bold uppercase tracking-wider text-foreground">{trainer.name}</h3>
                    <p className="text-primary font-semibold tracking-wide uppercase text-sm">{trainer.specialty}</p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <p className="text-muted-foreground mb-6 line-clamp-4 flex-grow">
                    {trainer.bio}
                  </p>
                  
                  <div className="mb-6 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-4 h-4 text-primary" />
                      <span className="text-xs uppercase tracking-wider font-bold text-foreground">Certifications</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trainer.certs.map(cert => (
                        <span key={cert} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded font-semibold">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full group/btn mt-auto" variant="outline">
                    Book Session <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}
