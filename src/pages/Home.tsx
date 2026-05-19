import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { ArrowRight, ScanLine, BarChart3, Target, Lightbulb, Activity, History, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const features = [
  {
    title: "Receipt Scanning",
    description: "Scan and automatically extract expense details from bills and receipts using smart OCR technology.",
    icon: ScanLine,
  },
  {
    title: "Smart Analytics",
    description: "Get intelligent financial analytics and visual insights based on spending behavior.",
    icon: BarChart3,
  },
  {
    title: "Budget Tracking",
    description: "Monitor monthly budgets and track spending limits in real time.",
    icon: Target,
  },
  {
    title: "Budget Insights",
    description: "Receive AI-powered recommendations to improve savings and reduce unnecessary expenses.",
    icon: Lightbulb,
  },
  {
    title: "Spending Patterns",
    description: "Analyze daily, weekly, and monthly spending habits with interactive charts.",
    icon: Activity,
  },
  {
    title: "Expense History",
    description: "Access and filter complete transaction and expense history with smart categorization.",
    icon: History,
  },
];

const testimonials = [
  {
    quote: "WalletWise has completely transformed how I manage my finances. The AI insights are incredibly accurate.",
    author: "Sarah Jenkins",
    role: "Freelancer",
  },
  {
    quote: "The cleanest, most intuitive finance app I've ever used. Dark mode is absolutely stunning.",
    author: "Michael Chen",
    role: "Software Engineer",
  },
  {
    quote: "Finally, a budgeting tool that doesn't feel like a spreadsheet. It's actually a joy to use.",
    author: "Emily Rodriguez",
    role: "Small Business Owner",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-4 relative overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] -z-10" />
          
          <div className="container mx-auto text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                ✨ The future of personal finance
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
                Master your money with <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                  intelligent insights
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                Track expenses, set budgets, and achieve your financial goals with WalletWise's beautiful and intuitive dashboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/#how-it-works">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base">
                    See How it Works
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to succeed</h2>
              <p className="text-muted-foreground">Powerful features designed to give you complete control over your financial life.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group p-8 rounded-3xl bg-background/60 backdrop-blur-xl border hover:border-primary/50 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <motion.div 
                    className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 relative"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <feature.icon className="h-7 w-7 text-primary relative z-10" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold mb-3 relative z-10 group-hover:text-primary transition-colors">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed relative z-10 group-hover:text-foreground/80 transition-colors">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dashboard Preview Section */}
        <section id="how-it-works" className="py-24 px-4 overflow-hidden">
          <div className="container mx-auto">
            <div className="bg-gradient-to-b from-primary/5 to-transparent rounded-3xl p-8 md:p-12 border relative">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">A dashboard that makes sense</h2>
                <p className="text-muted-foreground">No more spreadsheets. Just clear, actionable insights beautifully presented.</p>
              </div>
              <div className="relative mx-auto max-w-5xl rounded-xl border bg-background shadow-2xl overflow-hidden aspect-video">
                {/* A mockup placeholder representing the dashboard */}
                <div className="absolute inset-0 bg-muted/20 flex flex-col">
                  <div className="h-12 border-b flex items-center px-4 gap-2 bg-background">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex-1 p-6 grid grid-cols-4 gap-4 opacity-50">
                    <div className="col-span-4 flex gap-4 h-24">
                      {[1,2,3,4].map(i => <div key={i} className="flex-1 rounded-xl bg-primary/10 border" />)}
                    </div>
                    <div className="col-span-3 rounded-xl bg-card border h-64" />
                    <div className="col-span-1 rounded-xl bg-card border h-64" />
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Link to="/dashboard">
                    <Button size="lg" className="shadow-xl">
                      View Live Dashboard
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by thousands</h2>
              <p className="text-muted-foreground">Don't just take our word for it. Here's what our users have to say.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <Card key={i} className="bg-background border-none shadow-md">
                  <CardContent className="p-6">
                    <div className="flex text-amber-400 mb-4">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="text-lg font-medium mb-6">"{t.quote}"</p>
                    <div>
                      <p className="font-semibold">{t.author}</p>
                      <p className="text-sm text-muted-foreground">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to take control of your finances?</h2>
            <p className="text-xl text-muted-foreground mb-10">Join thousands of users who are already making smarter financial decisions.</p>
            <Link to="/register">
              <Button size="lg" className="h-14 px-10 text-lg rounded-full">
                Create Your Free Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;