import { Link } from "wouter"
import { Dumbbell, Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="text-3xl font-display font-bold tracking-widest text-foreground">
                Iron<span className="text-primary">Pulse</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At IronPulse Fitness, we believe transformation begins the moment you decide to push beyond your limits. Join us and unleash your true potential.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-display tracking-wider mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Programs</Link></li>
              <li><Link href="/trainers" className="text-muted-foreground hover:text-primary transition-colors">Trainers</Link></li>
              <li><Link href="/membership" className="text-muted-foreground hover:text-primary transition-colors">Membership</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-display tracking-wider mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary">
              Programs
            </h3>
            <ul className="space-y-3">
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Strength Training</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Weight Loss</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">HIIT Workouts</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Personal Training</Link></li>
              <li><Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Group Classes</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-display tracking-wider mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>1250 Iron Way<br/>Downtown Fitness District</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>(555) 867-5309</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@ironpulsefitness.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            &copy; {new Date().getFullYear()} IronPulse Fitness. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
