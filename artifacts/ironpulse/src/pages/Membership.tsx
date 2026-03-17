import { Layout } from "@/components/layout/Layout"
import { PageHero } from "@/components/PageHero"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Check, X, HelpCircle } from "lucide-react"

const plans = [
  {
    name: "Basic",
    price: "29",
    description: "Perfect for the self-guided lifter.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Basic Equipment", included: true },
      { name: "Group Classes", included: false },
      { name: "Nutrition App", included: false },
      { name: "Personal Training", included: false },
    ],
    popular: false
  },
  {
    name: "Pro",
    price: "59",
    description: "The complete IronPulse experience.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Premium Equipment", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "Nutrition App", included: true },
      { name: "Personal Training", included: false },
    ],
    popular: true
  },
  {
    name: "Elite",
    price: "99",
    description: "Maximum results with expert guidance.",
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Locker Room Access", included: true },
      { name: "Premium Equipment", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "Nutrition App & Custom Macros", included: true },
      { name: "2 PT Sessions / Month", included: true },
    ],
    popular: false
  }
]

const faqs = [
  {
    q: "Are there any joining fees or hidden contracts?",
    a: "No hidden fees. We believe in transparency. We offer both month-to-month and 12-month contract options, clearly outlined before you sign."
  },
  {
    q: "Can I bring a guest?",
    a: "Pro and Elite members receive 2 free guest passes per month. Basic members can purchase day passes for guests at a discounted rate."
  },
  {
    q: "How do I cancel my membership?",
    a: "Month-to-month memberships can be canceled at any time with 30 days written notice. Contract memberships have specific terms outlined in your agreement."
  },
  {
    q: "What are your peak hours?",
    a: "Our gym is typically busiest between 6am-8am and 5pm-7pm on weekdays. The facility is large enough that you rarely have to wait for equipment even during peak hours."
  }
]

export default function Membership() {
  return (
    <Layout>
      <PageHero 
        title="Join The Pulse" 
        subtitle="Choose the plan that fits your goals. No excuses, just a commitment to yourself."
        imageUrl="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* PRICING */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
            {plans.map((plan, i) => (
              <motion.div 
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col p-8 rounded-2xl border ${plan.popular ? 'bg-card border-primary shadow-lg shadow-primary/10 scale-105 z-10' : 'bg-background border-border'} hover:border-primary/50 transition-colors`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-display font-bold uppercase tracking-wider mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-2xl font-bold text-muted-foreground">$</span>
                    <span className="text-6xl font-display font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8 flex-grow">
                  {plan.features.map(feature => (
                    <div key={feature.name} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-primary shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-muted shrink-0" />
                      )}
                      <span className={feature.included ? "text-foreground" : "text-muted-foreground"}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                >
                  Select Plan
                </Button>
              </motion.div>
            ))}
          </div>

          {/* FAQ */}
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <HelpCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-4xl font-display font-bold uppercase tracking-wider">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border p-6 rounded-xl hover:border-primary/30 transition-colors"
                >
                  <h4 className="text-xl font-bold text-foreground mb-3">{faq.q}</h4>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </Layout>
  )
}
