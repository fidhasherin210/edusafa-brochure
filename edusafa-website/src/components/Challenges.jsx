import { useState } from 'react';
import { Zap, Clock, ShieldAlert, Users, ClipboardCheck, CalendarDays, FileBarChart, Calendar, CreditCard, Bell, LayoutDashboard, UserCheck, MessageCircle } from 'lucide-react';

const Challenges = () => {
    // Challenge Cards
    const challenges = [
        { icon: <Zap size={24} />, title: "Fragmented Systems", desc: "Disconnected workflows creating chaos." },
        { icon: <Clock size={24} />, title: "Manual Operations", desc: "Slowing efficiency and growth." },
        { icon: <ShieldAlert size={24} />, title: "Limited Visibility", desc: "Blind spots in critical data." },
        { icon: <Users size={24} />, title: "Communication Gaps", desc: "Teams working in silos." }
    ];

    // Key Features Cards
    const features = [
        { icon: <LayoutDashboard size={24} />, title: "പൂർണമായ മദ്രസ ഡാഷ്ബോർഡ്", },
        { icon: <ClipboardCheck size={24} />, title: "സമാർട്ട് ഹാജർ സിസ്റ്റം", },
        { icon: <CreditCard size={24} />, title: "ഫീ മാനേജ്മെൻ്റ്", },
        { icon: <FileBarChart size={24} />, title: "പ്രോഗ്രസ് അനലൈസിംഗ് സിസ്റ്റം", },
        { icon: <Clock size={24} />, title: "റിയൽ ടൈം ക്ലാസ് ടൈം ട്രാക്കിംഗ്", },
        { icon: <Bell size={24} />, title: "മദ്രസ ഇവന്റ് നോട്ടിഫിക്കേഷൻ", },
        { icon: <Users size={24} />, title: "രക്ഷിതാക്കളുടെ ഡാറ്റാബേസ്", },
        { icon: <CalendarDays size={24} />, title: "വിശദമായ സംഗ്രഹം", },
        { icon: <UserCheck size={24} />, title: "വേർതിരിച്ച ലോഗിനുകൾ", }
    ];

    const [showAllFeatures, setShowAllFeatures] = useState(false);
    const displayedFeatures = showAllFeatures ? features : features.slice(0, 3);

    return (
        <section id="challenges" className="py-16 md:py-24 bg-neutral-50 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}


                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-24 relative">

                    {/* Vertical Divider Line (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent transform -translate-x-1/2" />

                    {/* Horizontal Divider (Mobile) */}
                    <div className="md:hidden w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8" />

                    {/* Challenges Column */}
                    <div>

                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 leading-relaxed text-gray-600 text-lg space-y-6">
                            <h3 className="text-2xl font-bold text-red-700 mb-6 md:mb-8 pl-4 border-l-4 border-gray-400">
                                The Challenges
                            </h3>
                            <p>
                                മദ്രസകൾ ഇന്ന് നേരിടുന്ന പ്രധാന വെല്ലുവിളികളിൽ ഒന്നാണ് ഹാജർ, ഫീസ്, പരീക്ഷാ വിവരങ്ങൾ തുടങ്ങിയവയുടെ
                                കടലാസ് രേഖകൾ കാര്യക്ഷമമായി കൈകാര്യം ചെയ്യുന്നതിലെ ബുദ്ധിമുട്ട്.
                                രക്ഷിതാക്കളുമായി ആവശ്യമായ ആശയവിനിമയം സ്ഥിരതയോടെ നടക്കാത്തതിനാൽ
                                വിദ്യാർത്ഥികളുടെ പഠന പുരോഗതി സമയബന്ധിതമായി പങ്കുവെക്കാൻ പലപ്പോഴും കഴിയുന്നില്ല.
                                നിത്യ ഭരണകാര്യങ്ങളിൽ ഉസ്താദുമാർ കൂടുതൽ സമയം ചെലവഴിക്കേണ്ടിവരുന്നത് വിദ്യാർത്ഥികൾക്ക് വ്യക്തിഗത ശ്രദ്ധ നൽകുന്നതിലും
                                കൃത്യമായ അറിയിപ്പുകൾ കൈമാറുന്നതിലും പ്രതികൂലമായി ബാധിക്കുന്നു. കൂടാതെ, ലോകത്തിന്റെ വിവിധ ഭാഗങ്ങളിൽ കഴിയുന്ന കമ്മറ്റി
                                ഭാരവാഹികൾക്ക് മദ്രസയിലെ പ്രവർത്തനങ്ങളും വിവരങ്ങളും എളുപ്പത്തിൽ നിരീക്ഷിക്കാൻ കഴിയാത്തതും ഒരു പ്രധാന വെല്ലുവിളിയായി തുടരുന്നു.
                            </p>

                            <div className="pt-6 border-t border-gray-100">
                                <h4 className="text-xl font-bold text-green-600 mb-3 flex items-center gap-2 pl-4 border-l-4 border-gray-400">
                                    The Solution
                                </h4>
                                <p className="font-chilanka">
                                    EduSafaയുടെ സമഗ്ര ഡാഷ്ബോർഡ് ഹാജർ, ഫീസ്, പരീക്ഷാഫലം തുടങ്ങിയ എല്ലാ രേഖകളും
                                    ഡിജിറ്റൽ രൂപത്തിൽ സുരക്ഷിതമായി ഒരൊറ്റ പ്ലാറ്റ്‌ഫോമിൽ ലഭ്യമാക്കുന്നു.
                                    രക്ഷിതാക്കൾക്കായുള്ള പ്രത്യേക ലോഗിൻ സംവിധാനത്തിലൂടെ കുട്ടികളുടെ ഹാജർ, ഫീസ് നില,
                                    പഠന പുരോഗതി എന്നിവ തത്സമയം നിരീക്ഷിക്കാനും പ്രധാന അറിയിപ്പുകൾ നേരിട്ട് ലഭിക്കാനും കഴിയും.
                                    സ്മാർട്ട് ഹാജർ സംവിധാനവും ഓട്ടോമാറ്റിക് ഫീസ് ട്രാക്കിംഗും ഉസ്താദുമാരുടെ സമയം ലാഭിച്ച് പ്രവർത്തന കാര്യക്ഷമത
                                    വർദ്ധിപ്പിക്കുകയും വിദ്യാർത്ഥികൾക്ക് കൂടുതൽ വ്യക്തിഗത ശ്രദ്ധ നൽകുന്നതിനും സഹായിക്കുന്നു. കൂടാതെ,
                                    ലോകത്തിന്റെ ഏത് ഭാഗത്തുനിന്നും കമ്മറ്റി ഭാരവാഹികൾക്ക് മദ്രസയിലെ പ്രവർത്തനങ്ങളും രേഖകളും എളുപ്പത്തിൽ പരിശോധിക്കാനും
                                    നിരീക്ഷിക്കാനും കഴിയുന്നതിലൂടെ ഭരണ സംവിധാനത്തിൽ കൂടുതൽ സുതാര്യതയും നിയന്ത്രണവും ഉറപ്പാക്കുന്നു.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Features Column */}
                    <div>
                        <h3 className="text-2xl font-bold text-blue-600 mb-6 md:mb-8 pl-4 border-l-4 border-blue-500">
                            Key Features
                        </h3>
                        <div className="space-y-4 md:space-y-6">
                            {features.map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-start p-4 md:p-6 bg-white rounded-xl shadow-lg border-l-4 border-blue-500 hover:translate-x-2 transition-transform duration-300 ${idx > 2 && !showAllFeatures ? 'md:hidden' : ''}`}
                                >
                                    <div className="bg-blue-50 p-2 md:p-3 rounded-lg text-blue-600 mr-3 md:mr-4 shrink-0">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 text-base md:text-lg mb-1">{item.title}</h4>
                                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}

                            <button
                                onClick={() => setShowAllFeatures(!showAllFeatures)}
                                className="hidden md:flex w-full py-3 mt-4 text-blue-600 font-medium text-base border border-blue-200 rounded-xl hover:bg-blue-50 transition-colors items-center justify-center gap-2 cursor-pointer"
                            >
                                {showAllFeatures ? 'Show Less' : 'View All Features'}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Challenges;
