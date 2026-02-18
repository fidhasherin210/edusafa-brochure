import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
        const encodedText = encodeURIComponent(text);
        const phoneNumber = "918848034231";
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="contact" className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 font-heading">
                        Get in Touch
                    </h2>
                    <p className="mt-3 md:mt-4 text-base md:text-lg text-gray-500">
                        Ready to transform your institution? We are here to help.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6 md:space-y-8"
                    >
                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-blue-100 text-blue-600">
                                    <Phone className="h-5 w-5 md:h-6 md:w-6" />
                                </div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-base md:text-lg font-medium text-gray-900">Phone</h3>
                                <p className="mt-1 text-sm md:text-base text-gray-500">+91 8848034231</p>

                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-blue-100 text-blue-600">
                                    <Mail className="h-5 w-5 md:h-6 md:w-6" />
                                </div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-base md:text-lg font-medium text-gray-900">Email</h3>
                                <p className="mt-1 text-sm md:text-base text-gray-500">edusafahere@gmail.com</p>

                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-blue-100 text-blue-600">
                                    <MapPin className="h-5 w-5 md:h-6 md:w-6" />
                                </div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-base md:text-lg font-medium text-gray-900">Office</h3>
                                <p className="mt-1 text-sm md:text-base text-gray-500">
                                    Elettil vattoli<br />
                                    Calicut
                                </p>
                            </div>
                        </div>

                        <motion.a
                            href="https://wa.me/918848034231"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30 transition-all mt-4 md:mt-6 w-full sm:w-auto"
                        >
                            Chat on WhatsApp
                        </motion.a>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100"
                    >
                        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700"> Name </label>
                                <div className="mt-1">
                                    <input type="text" name="name" id="name" className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full text-sm md:text-base border-gray-300 rounded-md p-2.5 md:p-3" placeholder="Enter your name" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700"> Email </label>
                                <div className="mt-1">
                                    <input type="email" name="email" id="email" className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full text-sm md:text-base border-gray-300 rounded-md p-2.5 md:p-3" placeholder="Enter your email" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700"> Message </label>
                                <div className="mt-1">
                                    <textarea id="message" name="message" rows={4} className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full text-sm md:text-base border-gray-300 rounded-md p-2.5 md:p-3" placeholder="How can we help you?" />
                                </div>
                            </div>

                            <div>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    type="submit"
                                    className="w-full sm:w-auto flex justify-center py-2.5 px-6 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    Send Message <Send className="ml-2 h-4 w-4" />
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
