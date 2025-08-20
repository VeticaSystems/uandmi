
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Users, Smartphone, BarChart3, Shield, Zap } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Intuitive appointment management with real-time availability and automated reminders.",
      color: "text-purple-400"
    },
    {
      icon: Users,
      title: "Collaborative Platform", 
      description: "Seamless communication between clinic staff and patients through our U&MI interface.",
      color: "text-blue-400"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Access your dashboard anywhere, anytime from any device with our responsive platform.",
      color: "text-green-400"
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Comprehensive reporting and analytics to optimize your clinic's performance.",
      color: "text-orange-400"
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description: "Enterprise-grade security ensuring your patient data is always protected.",
      color: "text-red-400"
    },
    {
      icon: Zap,
      title: "Click & Care",
      description: "Industry-tailored workflows and deep integrations for seamless operations.",
      color: "text-yellow-400"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Built by Industry Professionals,
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              For Industry Professionals
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            U&MI streamlines administrative tasks and enhances client engagement with 
            our comprehensive suite of management tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 group">
              <CardContent className="p-8">
                <feature.icon className={`w-12 h-12 ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`} />
                <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
