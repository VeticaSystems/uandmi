
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Users, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-black">
      {/* Hero Image Section */}
      <div className="w-full h-screen">
        <img 
          src="/lovable-uploads/d2e01401-02b8-4792-bd4f-9b7901c84a0f.png"
          alt="U&MI Workspace"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </section>
  );
};

export default Hero;
