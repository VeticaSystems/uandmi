
import { Button } from '@/components/ui/button';
import { Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold text-white mb-4">U&MI</div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cloud-based medspa management platform designed to foster collaborative experiences 
              between clinic staff and patients.
            </p>
            <div className="flex space-x-4 mt-6">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/10 p-2">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/10 p-2">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/10 p-2">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Integrations</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">API</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 U&MI. All rights reserved. Built for the modern medspa.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
