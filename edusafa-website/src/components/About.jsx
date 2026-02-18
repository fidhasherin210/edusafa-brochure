import { useRef } from 'react';

import aboutImage from '../assets/background-01.jpg';

const About = () => {
    return (
        <section id="about" className="py-16 md:py-24 bg-white overflow-hidden relative font-chilanka">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

                {/* Image Section */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-64 sm:h-96 lg:h-[500px]">
                    <img
                        src={aboutImage}
                        alt="Edusafa Classroom"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" /></div>

                {/* Content Section */}
                <div>
                    <div className="font-malayalam text-base md:text-lg text-gray-700 space-y-8">
                        <div>

                            <p className="leading-relaxed">
                                EduSafa ഒരു സമഗ്ര മദ്രസ മാനേജ്മെന്റ് സോഫ്റ്റ് വെയർ സംവിധാനമാണ്. മദ്രസയിലെ ഭരണവും വിദ്യാർത്ഥികളുടെ  പഠനവുമായി ബന്ധപ്പെട്ട പ്രവർത്തനങ്ങളും കൂടുതൽ ക്രമബദ്ധവും കാര്യക്ഷമവുമാക്കുന്നതിനായി രൂപകൽപ്പന ചെയ്ത ഡിജിറ്റൽ വേദിയാണ് ഇത്.
                                <br /> ഹാജർ,  പരീക്ഷാഫലം,ഫീസ്, വിദ്യാർത്ഥികളുടെ ദൈനം ദിന ചര്യകൾ ,  അറിയിപ്പുകൾ, റിപ്പോർട്ടുകൾ തുടങ്ങിയ പ്രധാന പ്രവർത്തനങ്ങൾ ഒരൊറ്റ സംവിധാനത്തിലൂടെ നിയന്ത്രിക്കാൻ EduSafa സഹായിക്കുന്നു.
                                രേഖകൾ സുരക്ഷിതമായി ഡിജിറ്റൽ രൂപത്തിൽ സൂക്ഷിക്കാനും ആവശ്യമായ വിവരങ്ങൾ തത്സമയം ലഭ്യമാക്കാനും ഇത് സൗകര്യം നൽകുന്നു.
                                ഉസ്താദുമാർക്കും രക്ഷിതാക്കൾക്കും ഭാരവാഹികൾക്കും ഒരുപോലെ പ്രയോജനപ്പെടുന്ന രീതിയിൽ രൂപകൽപ്പന ചെയ്ത്, പരമ്പരാഗത മദ്രസ വിദ്യാഭ്യാസ സംവിധാനത്തെ ആധുനിക സാങ്കേതിക സംവിധാനങ്ങളുമായി ഏകോപിപ്പിക്കുന്ന വിശ്വാസയോഗ്യമായ ഡിജിറ്റൽ പങ്കാളിയാണ് EduSafa.
                            </p>




                            <p className="text-gray-600">

                            </p>
                        </div>
                    </div>


                </div>
            </div>

        </section >
    );
};

export default About;
