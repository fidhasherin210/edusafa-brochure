import { Github, Linkedin, Twitter, Facebook } from 'lucide-react';
import edusafaLogo from '../assets/Edusafa.png';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-16 pb-8 border-t border-gray-800 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

            <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">

                {/* Brand & Tagline */}
                <div className="space-y-2 flex flex-col items-center">
                    <img src={edusafaLogo} alt="EduSafa Logo" className="h-48 md:h-56 w-auto object-contain" />
                    <p className="text-gray-400 text-lg md:text-xl font-light italic max-w-xl mx-auto leading-relaxed">
                        "Empowering the future of Madrasa education with technology."
                    </p>
                </div>

                {/* Divider */}
                <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full opacity-70"></div>

                {/* Contact Minimal */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 text-gray-300 font-medium">
                    <a href="tel:+918848034231" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                        <span>📞 +91 8848034231</span>
                    </a>
                    <a href="mailto:edusafahere@gmail.com" className="hover:text-blue-400 transition-colors flex items-center gap-2">
                        <span>✉️ edusafahere@gmail.com</span>
                    </a>
                    <span className="flex items-center gap-2">
                        <span>📍 Calicut, Kerala</span>
                    </span>
                </div>

                {/* Footer Bottom */}
                <div className="pt-12 mt-12 border-t border-gray-800/50">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} EduSafa. All rights reserved.
                    </p>
                    <p className="text-gray-600 text-xs mt-2">
                        Designed & Developed by{" "}
                        <a
                            href="https://aionespark.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500/80 hover:text-blue-400 font-medium transition-colors"
                        >
                            Aione Spark TechHive LLP
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
