import { CheckCircle } from 'lucide-react';
import smartAttendanceImage from '../assets/smart-attendence.jpg';
import progressAnalyzingImage from '../assets/progress-analys.jpg';
import eventManagementImage from '../assets/events.jpg';
import parentDataBankImage from '../assets/parents.jpg';
import dashboardImage from '../assets/dashboard.jpg';
import feeManagementImage from '../assets/fees-management.jpg';
import dailyRoutineImage from '../assets/daily-routine.jpg';
import notificationImage from '../assets/notification-system.jpg';
const Features = () => {
    const features = [
        {
            title: "Smart Attendance System",
            description: "ക്ലാസ് എടുക്കുമ്പോൾ തന്നെ മൊബൈലിൽ വിദ്യാർത്ഥികളുടെയും അധ്യാപകരുടെയും ഹാജർ രേഖപ്പെടുത്താം. ഹാജരില്ലാത്ത വിദ്യാർത്ഥികളുടെ വിവരം രക്ഷിതാക്കൾക്ക് യാന്ത്രികമായി ലഭിക്കും.",
            points: [
                "വിദ്യാർത്ഥികളുടെയും അധ്യാപകരുടെയും ഹാജർ മൊബൈലിൽ രേഖപ്പെടുത്തൽ",
                "ഹാജരില്ലാത്ത വിദ്യാർത്ഥികളുടെ വിവരത്തിന് ഓട്ടോമാറ്റിക് അറിയിപ്പ്",
                "പ്രതിമാസ ഹാജർ റിപ്പോർട്ട് തയ്യാറാക്കൽ"
            ],
            image: smartAttendanceImage,
            alt: "Attendance System Dashboard"
        },
        {
            title: "Progress Analyzing System",
            description: "പരീക്ഷാ ഫലങ്ങൾ സംഗ്രഹിച്ച് ഓരോ കുട്ടിയുടെയും മാർക്കും ഗ്രേഡും ഡാഷ്ബോർഡിൽ കാണാം. ഓരോ വിഷയത്തിലുമുള്ള കുട്ടിയുടെ പ്രകടനം വിശകലനം ചെയ്ത് മെച്ചപ്പെടുത്തേണ്ട മേഖലകൾ കണ്ടെത്താം.",
            points: [
                "മാർക്കും ഗ്രേഡും ഡാഷ്ബോർഡിൽ",
                "വിഷയാടിസ്ഥാനത്തിലുള്ള വിശകലനം",
                "കഴിഞ്ഞ പരീക്ഷകളുമായുള്ള താരതമ്യം"
            ],
            image: progressAnalyzingImage,
            alt: "Analytics Dashboard"
        },
        {
            title: "Madrasa Event Management",
            description: "മദ്രസയിലെ പ്രധാന പരിപാടികൾ, അവധി ദിവസങ്ങൾ, സമയക്രമങ്ങളിലെ മാറ്റങ്ങൾ എന്നിവ ഉടനടി എല്ലാവരിലും എത്തിക്കാം.",
            points: [
                "കൃത്യമായ മദ്രസ കലണ്ടർ സംവിധാനം",
                "അവധി ദിവസങ്ങൾ അറിയിക്കാം",
                "സമയക്രമങ്ങളിലെ മാറ്റങ്ങൾ"
            ],
            image: eventManagementImage,
            alt: "School Event"
        },
        {
            title: "Fee Management",
            description: "ഓരോ വിദ്യാർത്ഥിയുടെയും ഫീസ് വിവരങ്ങൾ (അടച്ചത്, കുടിശ്ശിക) കൃത്യമായി സൂക്ഷിക്കാം. ഫീസ് അടച്ചതിനുള്ള റസീത് രക്ഷിതാക്കൾക്ക് തന്നെ ഡൗൺലോഡ് ചെയ്യാം.",
            points: [
                "ഫീസ് വിവരങ്ങൾ കൃത്യമായി സൂക്ഷിക്കാം",
                "ഫീസ് അടച്ചതിനുള്ള റസീത് ഡൗൺലോഡ് സൗകര്യം",
                "അടച്ചതും കുടിശ്ശികയും വ്യക്തമായി ട്രാക്ക് ചെയ്യൽ"
            ],
            image: feeManagementImage,
            alt: "Fee Management Dashboard"
        },
        {
            title: "Parents Data Bank",
            description: "രക്ഷിതാക്കളുടെ പേര്, ഫോൺ നമ്പർ, തൊഴിൽ, വിലാസം തുടങ്ങിയ വിവരങ്ങളുടെ സുരക്ഷിത ഡാറ്റാബേസ്. അടിയന്തര ഘട്ടങ്ങളിൽ രക്ഷിതാക്കളെ വേഗത്തിൽ ബന്ധപ്പെടാൻ ഇത് സഹായിക്കും.",
            points: [
                "സുരക്ഷിത ഡാറ്റാബേസ്",
                "അടിയന്തര ആശയവിനിമയം",
                "രക്ഷിതാക്കളുടെ വിവരങ്ങൾ"
            ],
            image: parentDataBankImage,
            alt: "Parents Data Bank"
        },
        {
            title: "Comprehensive Dashboard",
            description: "മദ്രസയുടെ മൊത്തത്തിലുള്ള പ്രവർത്തനങ്ങളുടെ ഒറ്റനോട്ട വീക്ഷണം. ആകെ വിദ്യാർത്ഥികൾ, ഹാജർ നില, ഫീസ് ശേഖരണം, വരാനിരിക്കുന്ന പരിപാടികൾ തുടങ്ങിയവ ദൃശ്യവൽക്കരിക്കുന്ന ഗ്രാഫുകളും ചാർട്ടുകളും. ലോകത്തിന്റെ ഏത് ഭാഗത്തുനിന്നും ഭാരവാഹികൾക്ക് വിവരങ്ങൾ പരിശോധിക്കാനും കഴിയും.",
            points: [
                "പ്രവർത്തനങ്ങളുടെ ഒറ്റനോട്ട വീക്ഷണം",
                "വിശദമായ ഗ്രാഫുകളും ചാർട്ടുകളും",
                "എളുപ്പത്തിലുള്ള ചുരുക്ക വിവരo"
            ],
            image: dashboardImage,
            alt: "Comprehensive Madrasa Dashboard"
        },
        {
            title: "Daily Routine Tracker",
            description: "വിദ്യാർത്ഥികളുടെ ദൈനംദിന പ്രവർത്തന ട്രാക്കർ കുട്ടികളുടെ മതപരവും വിദ്യാഭ്യാസപരവുമായ ദൈനംദിന കർമ്മങ്ങൾ നിരീക്ഷിക്കാനും പ്രോത്സാഹിപ്പിക്കാനും സഹായിക്കുന്നു.",
            points: [
                "അഞ്ചുനേരം നമസ്കാരം",
                "ഖുർആൻ പാരായണം",
                "ദിക്റും പ്രാർത്ഥനകളും",
                "മദ്രസ പഠനം"
            ],
            image: dailyRoutineImage,
            alt: "Daily Routine Tracker"
        },
        {
            title: "Notification System",
            description: "EduSafa യുടെ ശക്തമായ അറിയിപ്പ് സംവിധാനം മദ്രസയിലെ എല്ലാ വിവരങ്ങളും ഉടനടി എല്ലാവരിലും എത്തിക്കുന്നു. ഇനി ഒരു വിവരവും ആർക്കും നഷ്ടമാകില്ല.",
            points: [
                "ഇവന്റ് നോട്ടിഫിക്കേഷൻ",
                "അവധി ദിന വിവരം",
                "കുട്ടിയുടെ ഹാജർ വിവരം",
                "പരീക്ഷാ ഫലങ്ങൾ"
            ],
            image: notificationImage,
            alt: "Notification System"
        }
    ];

    return (
        <section id="features" className="py-16 md:py-24 bg-white space-y-16 lg:space-y-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16 lg:mb-24">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4 md:mb-6 font-heading">
                        Core Capabilities
                    </h2>

                </div>

                <div className="space-y-20 lg:space-y-32">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 p-6 md:p-10 border border-gray-100 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300 bg-gray-50/50 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
                        >

                            {/* Image Content - Moved First for Mobile */}
                            <div className="flex-1 w-full">
                                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 group">
                                    <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors duration-500 mix-blend-multiply" />
                                    <img
                                        src={feature.image}
                                        alt={feature.alt}
                                        className="w-full h-64 md:h-72 lg:h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>

                            {/* Text Content - Moved Second */}
                            <div className="flex-1 space-y-6 md:space-y-8">
                                <div>
                                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-heading leading-tight">
                                        {feature.title}
                                    </h3>
                                    <p className="text-base md:text-lg text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>

                                <ul className="space-y-3 md:space-y-4">
                                    {feature.points.map((point, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <div className="flex-shrink-0 mt-1">
                                                <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-blue-600" />
                                            </div>
                                            <p className="ml-3 md:ml-4 text-gray-700 text-base md:text-lg">{point}</p>
                                        </li>
                                    ))}
                                </ul>


                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
