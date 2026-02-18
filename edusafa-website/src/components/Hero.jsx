import logo from '../assets/Edusafa.png';
import ThreeBackground from './ThreeBackground';

const Hero = () => {
    return (
        <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-neutral-900 text-white px-4 sm:px-6">
            <div className="relative flex justify-center items-center z-10 w-full max-w-5xl mx-auto px-4">
                <img
                    src={logo}
                    alt="EduSafa Logo"
                    className="w-full max-w-lg md:max-w-3xl h-auto object-contain drop-shadow-2xl"
                />
            </div>

            {/* 3D Background Animation */}
            <ThreeBackground />

            {/* Background Decorative Elements */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-50 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-blue-500/20 rounded-full blur-3xl animate-blob mix-blend-multiply filter" />
                <div className="absolute top-1/3 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob animation-delay-2000 mix-blend-multiply filter" />
                <div className="absolute bottom-1/4 left-1/3 w-64 h-64 sm:w-80 sm:h-80 bg-pink-500/20 rounded-full blur-3xl animate-blob animation-delay-4000 mix-blend-multiply filter" />
            </div>

        </section>
    );
};

export default Hero;
