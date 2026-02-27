// ==========================================
// AGRON - Farmer Support Portal
// Audio-Enabled Government Schemes
// ==========================================

// Text-to-Speech API
const synth = window.speechSynthesis;
let currentUtterance = null;
let selectedLanguage = null;

// Translations for all UI elements
const translations = {
    nav_home: {
        en: "Home",
        hi: "होम",
        ta: "முகப்பு",
        te: "హోమ్",
        kn: "ಮುಖಪುಟ",
        ml: "ഹോം",
        mr: "मुख्यपृष्ठ",
        bn: "হোম",
        pa: "ਮੁੱਖ ਪੰਨਾ",
        gu: "હોમ"
    },
    nav_schemes: {
        en: "Schemes",
        hi: "योजनाएं",
        ta: "திட்டங்கள்",
        te: "పథకాలు",
        kn: "ಯೋಜನೆಗಳು",
        ml: "പദ്ധതികൾ",
        mr: "योजना",
        bn: "প্রকল্প",
        pa: "ਸਕੀਮਾਂ",
        gu: "યોજનાઓ"
    },
    nav_how: {
        en: "How It Works",
        hi: "यह कैसे काम करता है",
        ta: "எப்படி வேலை செய்கிறது",
        te: "ఎలా పని చేస్తుంది",
        kn: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
        ml: "എങ്ങനെ പ്രവർത്തിക്കുന്നു",
        mr: "हे कसे कार्य करते",
        bn: "এটা কিভাবে কাজ করে",
        pa: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
        gu: "તે કેવી રીતે કામ કરે છે"
    },
    nav_contact: {
        en: "Contact",
        hi: "संपर्क करें",
        ta: "தொடர்பு",
        te: "సంప్రదించండి",
        kn: "ಸಂಪರ್ಕಿಸಿ",
        ml: "ബന്ധപ്പെടുക",
        mr: "संपर्क",
        bn: "যোগাযোগ",
        pa: "ਸੰਪਰਕ ਕਰੋ",
        gu: "સંપર્ક"
    },
    hero_title: {
        en: "Government Schemes Made Simple",
        hi: "सरकारी योजनाएं आसान बनाईं",
        ta: "அரசு திட்டங்கள் எளிமையானவை",
        te: "ప్రభుత్వ పథకాలు సులభం చేసింది",
        kn: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದೆ"
    },
    hero_subtitle: {
        en: "Listen to scheme details in your language with just one click",
        hi: "सिर्फ एक क्लिक से अपनी भाषा में योजना विवरण सुनें",
        ta: "ஒரே கிளிக்கில் உங்கள் மொழியில் திட்ட விவரங்களைக் கேளுங்கள்",
        te: "కేవలం ఒక క్లిక్‌తో మీ భాషలో పథకం వివరాలను వినండి",
        kn: "ಕೇವಲ ಒಂದು ಕ್ಲಿಕ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಯೋಜನೆ ವಿವರಗಳನ್ನು ಆಲಿಸಿ"
    },
    hero_feature: {
        en: "Audio Explanations in Your Language",
        hi: "आपकी भाषा में ऑडियो स्पष्टीकरण",
        ta: "உங்கள் மொழியில் ஆடியோ விளக்கங்கள்",
        te: "మీ భాషలో ఆడియో వివరణలు",
        kn: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಆಡಿಯೊ ವಿವರಣೆಗಳು"
    },
    schemes_title: {
        en: "Available Government Schemes",
        hi: "उपलब्ध सरकारी योजनाएं",
        ta: "கிடைக்கக்கூடிய அரசு திட்டங்கள்",
        te: "అందుబాటులో ఉన్న ప్రభుత్వ పథకాలు",
        kn: "ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು"
    },
    schemes_subtitle: {
        en: "Click the audio button below each scheme to hear details in your selected language",
        hi: "अपनी चयनित भाषा में विवरण सुनने के लिए प्रत्येक योजना के नीचे ऑडियो बटन पर क्लिक करें",
        ta: "தேர்ந்தெடுக்கப்பட்ட மொழியில் விவரங்களைக் கேட்க ஒவ்வொரு திட்டத்தின் கீழும் உள்ள ஆடியோ பொத்தானை கிளிக் செய்யவும்",
        te: "ఎంచుకున్న భాషలో వివరాలను వినడానికి ప్రతి పథకం క్రింద ఉన్న ఆడియో బటన్‌ను క్లిక్ చేయండి",
        kn: "ನಿಮ್ಮ ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ವಿವರಗಳನ್ನು ಕೇಳಲು ಪ್ರತಿ ಯೋಜನೆಯ ಕೆಳಗಿನ ಆಡಿಯೊ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ"
    },
    listen_audio: {
        en: "Listen to Full Details",
        hi: "पूरी जानकारी सुनें",
        ta: "முழு விவரங்களைக் கேளுங்கள்",
        te: "పూర్తి వివరాలను వినండి",
        kn: "ಪೂರ್ಣ ವಿವರಗಳನ್ನು ಆಲಿಸಿ"
    }
};

// Language names
const languageNames = {
    en: "English",
    hi: "हिंदी",
    ta: "தமிழ்",
    te: "తెలుగు",
    kn: "ಕನ್ನಡ",
    ml: "മലയാളം",
    mr: "मराठी",
    bn: "বাংলা",
    pa: "ਪੰਜਾਬੀ",
    gu: "ગુજરાતી"
};

// Voice language codes
const voiceCodes = {
    en: 'en-US',
    hi: 'hi-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    pa: 'pa-IN',
    gu: 'gu-IN'
};

// Scheme content in multiple languages
const schemeContent = {
    pmkisan: {
        title: {
            en: "PM-KISAN",
            hi: "पीएम-किसान",
            ta: "பிஎம்-கிசான்",
            te: "పిఎం-కిసాన్",
            kn: "ಪಿಎಂ-ಕಿಸಾನ್"
        },
        description: {
            en: "Direct income support of ₹6000 per year to all farmer families",
            hi: "सभी किसान परिवारों को प्रति वर्ष ₹6000 की प्रत्यक्ष आय सहायता",
            ta: "அனைத்து விவசாயி குடும்பங்களுக்கும் ஆண்டுக்கு ₹6000 நேரடி வருமான ஆதரவு",
            te: "అన్ని రైతు కుటుంబాలకు సంవత్సరానికి ₹6000 ప్రత్యక్ష ఆదాయ మద్దతు",
            kn: "ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ₹6000 ನೇರ ಆದಾಯ ಬೆಂಬಲ"
        },
        benefits: {
            en: ["₹2000 every 4 months", "Direct bank transfer", "No intermediaries", "All landholding farmers eligible"],
            hi: ["हर 4 महीने में ₹2000", "सीधे बैंक हस्तांतरण", "कोई बिचौलिया नहीं", "सभी भूमिधारक किसान पात्र"],
            ta: ["4 மாதங்களுக்கு ஒருமுறை ₹2000", "நேரடி வங்கி பரிமாற்றம்", "இடைத்தரகர்கள் இல்லை", "அனைத்து நிலம் வைத்திருக்கும் விவசாயிகளும் தகுதியானவர்கள்"],
            te: ["ప్రతి 4 నెలలకు ₹2000", "నేరుగా బ్యాంక్ బదిలీ", "మధ్యవర్తులు లేరు", "భూమి కలిగిన అన్ని రైతులు అర్హులు"],
            kn: ["ಪ್ರತಿ 4 ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2000", "ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ", "ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ", "ಎಲ್ಲಾ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತರು ಅರ್ಹರು"]
        },
        eligibility: {
            en: "All land-owning farmer families across the country",
            hi: "देश भर के सभी भूमिधारक किसान परिवार",
            ta: "நாடு முழுவதும் உள்ள அனைத்து நில உரிமையாளர் விவசாயி குடும்பங்கள்",
            te: "దేశవ్యాప్తంగా భూమి కలిగిన అన్ని రైతు కుటుంబాలు",
            kn: "ದೇಶದಾದ್ಯಂತ ಎಲ್ಲಾ ಭೂಮಿ ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳು"
        },
        amount: {
            en: "₹6,000/year",
            hi: "₹6,000/वर्ष",
            ta: "₹6,000/ஆண்டு",
            te: "₹6,000/సంవత్సరం",
            kn: "₹6,000/ವರ್ಷ"
        },
        audioScript: {
            en: "PM-KISAN scheme provides direct income support of rupees six thousand per year to all farmer families. You will receive rupees two thousand every four months directly in your bank account. There are no intermediaries. All landholding farmers across the country are eligible for this scheme.",
            hi: "पीएम-किसान योजना सभी किसान परिवारों को प्रति वर्ष छह हजार रुपये की प्रत्यक्ष आय सहायता प्रदान करती है। आपको हर चार महीने में दो हजार रुपये सीधे आपके बैंक खाते में मिलेंगे। कोई बिचौलिया नहीं है। देश भर के सभी भूमिधारक किसान इस योजना के लिए पात्र हैं।",
            ta: "பிஎம்-கிசான் திட்டம் அனைத்து விவசாயி குடும்பங்களுக்கும் ஆண்டுக்கு ஆறாயிரம் ரூபாய் நேரடி வருமான ஆதரவை வழங்குகிறது. நான்கு மாதங்களுக்கு ஒருமுறை இரண்டாயிரம் ரூபாய் நேரடியாக உங்கள் வங்கிக் கணக்கில் வரவு வைக்கப்படும். இடைத்தரகர்கள் இல்லை. நாடு முழுவதும் நிலம் வைத்திருக்கும் அனைத்து விவசாயிகளும் இந்த திட்டத்திற்கு தகுதியானவர்கள்.",
            te: "పిఎం-కిసాన్ పథకం అన్ని రైతు కుటుంబాలకు సంవత్సరానికి ఆరువేల రూపాయల ప్రత్యక్ష ఆదాయ మద్దతును అందిస్తుంది. మీరు ప్రతి నాలుగు నెలలకు రెండువేల రూపాయలు నేరుగా మీ బ్యాంక్ ఖాతాలో అందుకుంటారు. మధ్యవర్తులు లేరు. దేశవ్యాప్తంగా భూమి కలిగిన అన్ని రైతులు ఈ పథకానికి అర్హులు.",
            kn: "ಪಿಎಂ-ಕಿಸಾನ್ ಯೋಜನೆಯು ಎಲ್ಲಾ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವರ್ಷಕ್ಕೆ ಆರು ಸಾವಿರ ರೂಪಾಯಿಗಳ ನೇರ ಆದಾಯ ಬೆಂಬಲವನ್ನು ಒದಗಿಸುತ್ತದೆ. ನೀವು ಪ್ರತಿ ನಾಲ್ಕು ತಿಂಗಳಿಗೊಮ್ಮೆ ಎರಡು ಸಾವಿರ ರೂಪಾಯಿಗಳನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ ಸ್ವೀಕರಿಸುತ್ತೀರಿ. ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ. ದೇಶದಾದ್ಯಂತ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತರು ಈ ಯೋಜನೆಗೆ ಅರ್ಹರು."
        }
    },
    equipment: {
        title: {
            en: "Farm Equipment Subsidy",
            hi: "कृषि उपकरण सब्सिडी",
            ta: "விவசாய உபகரண மானியம்",
            te: "వ్యవసాయ పరికరాల సబ్సిడీ",
            kn: "ಕೃಷಿ ಉಪಕರಣ ಸಬ್ಸಿಡಿ"
        },
        description: {
            en: "Get subsidy on purchase of tractors, harvesters, and other farm machinery",
            hi: "ट्रैक्टर, हार्वेस्टर और अन्य कृषि मशीनरी की खरीद पर सब्सिडी प्राप्त करें",
            ta: "டிராக்டர்கள், அறுவடை இயந்திரங்கள் மற்றும் பிற விவசாய இயந்திரங்களை வாங்குவதில் மானியம் பெறுங்கள்",
            te: "ట్రాక్టర్లు, హార్వెస్టర్లు మరియు ఇతర వ్యవసాయ యంత్రాల కొనుగోలుపై సబ్సిడీ పొందండి",
            kn: "ಟ್ರಾಕ್ಟರ್‌ಗಳು, ಹಾರ್ವೆಸ್ಟರ್‌ಗಳು ಮತ್ತು ಇತರ ಕೃಷಿ ಯಂತ್ರಗಳ ಖರೀದಿಯಲ್ಲಿ ಸಬ್ಸಿಡಿ ಪಡೆಯಿರಿ"
        },
        benefits: {
            en: ["40-50% subsidy on equipment", "Easy loan facility", "Latest technology equipment", "Training provided"],
            hi: ["उपकरण पर 40-50% सब्सिडी", "आसान ऋण सुविधा", "नवीनतम प्रौद्योगिकी उपकरण", "प्रशिक्षण प्रदान किया जाता है"],
            ta: ["உபகரணங்களில் 40-50% மானியம்", "எளிய கடன் வசதி", "சமீபத்திய தொழில்நுட்ப உபகரணங்கள்", "பயிற்சி வழங்கப்படுகிறது"],
            te: ["పరికరాలపై 40-50% సబ్సిడీ", "సులభమైన రుణ సౌకర్యం", "తాజా సాంకేతిక పరికరాలు", "శిక్షణ అందించబడుతుంది"],
            kn: ["ಉಪಕರಣಗಳಲ್ಲಿ 40-50% ಸಬ್ಸಿಡಿ", "ಸುಲಭ ಸಾಲ ಸೌಲಭ್ಯ", "ಇತ್ತೀಚಿನ ತಂತ್ರಜ್ಞಾನ ಉಪಕರಣಗಳು", "ತರಬೇತಿ ನೀಡಲಾಗುತ್ತದೆ"]
        },
        eligibility: {
            en: "Small and marginal farmers with less than 2 hectares",
            hi: "2 हेक्टेयर से कम वाले छोटे और सीमांत किसान",
            ta: "2 ஹெக்டேருக்கும் குறைவான சிறு மற்றும் குறு விவசாயிகள்",
            te: "2 హెక్టార్ల కంటే తక్కువ ఉన్న చిన్న మరియు ఉపాంత రైతులు",
            kn: "2 ಹೆಕ್ಟೇರಿಗಿಂತ ಕಡಿಮೆ ಇರುವ ಸಣ್ಣ ಮತ್ತು ಅಂಚಿನ ರೈತರು"
        },
        amount: {
            en: "Up to ₹1,50,000",
            hi: "₹1,50,000 तक",
            ta: "₹1,50,000 வரை",
            te: "₹1,50,000 వరకు",
            kn: "₹1,50,000 ವರೆಗೆ"
        },
        audioScript: {
            en: "Farm Equipment Subsidy scheme provides forty to fifty percent subsidy on purchasing tractors, harvesters and other farm machinery. Small and marginal farmers with less than two hectares of land can get subsidy up to one lakh fifty thousand rupees. Easy loan facility is available. You will also get training on how to use the latest technology equipment.",
            hi: "कृषि उपकरण सब्सिडी योजना ट्रैक्टर, हार्वेस्टर और अन्य कृषि मशीनरी की खरीद पर चालीस से पचास प्रतिशत सब्सिडी प्रदान करती है। दो हेक्टेयर से कम भूमि वाले छोटे और सीमांत किसान डेढ़ लाख रुपये तक की सब्सिडी प्राप्त कर सकते हैं। आसान ऋण सुविधा उपलब्ध है। आपको नवीनतम प्रौद्योगिकी उपकरण का उपयोग करने का प्रशिक्षण भी मिलेगा।",
            ta: "விவசாய உபகரண மானிய திட்டம் டிராக்டர்கள், அறுவடை இயந்திரங்கள் மற்றும் பிற விவசாய இயந்திரங்களை வாங்குவதில் நாற்பது முதல் ஐம்பது சதவீதம் மானியம் வழங்குகிறது. இரண்டு ஹெக்டேருக்கும் குறைவான நிலம் உள்ள சிறு மற்றும் குறு விவசாயிகள் ஒன்றரை லட்சம் ரூபாய் வரை மானியம் பெறலாம். எளிய கடன் வசதி கிடைக்கும். சமீபத்திய தொழில்நுட்ப உபகரணங்களை எவ்வாறு பயன்படுத்துவது என்பதற்கான பயிற்சியும் கிடைக்கும்.",
            te: "వ్యవసాయ పరికరాల సబ్సిడీ పథకం ట్రాక్టర్లు, హార్వెస్టర్లు మరియు ఇతర వ్యవసాయ యంత్రాల కొనుగోలుపై నలభై నుండి యాభై శాతం సబ్సిడీని అందిస్తుంది. రెండు హెక్టార్ల కంటే తక్కువ భూమి ఉన్న చిన్న మరియు ఉపాంత రైతులు ఒక లక్ష యాభై వేల రూపాయల వరకు సబ్సిడీని పొందవచ్చు. సులభమైన రుణ సౌకర్యం అందుబాటులో ఉంది. తాజా సాంకేతిక పరికరాలను ఎలా ఉపయోగించాలో మీకు శిక్షణ కూడా లభిస్తుంది.",
            kn: "ಕೃಷಿ ಉಪಕರಣ ಸಬ್ಸಿಡಿ ಯೋಜನೆಯು ಟ್ರಾಕ್ಟರ್‌ಗಳು, ಹಾರ್ವೆಸ್ಟರ್‌ಗಳು ಮತ್ತು ಇತರ ಕೃಷಿ ಯಂತ್ರಗಳನ್ನು ಖರೀದಿಸುವಲ್ಲಿ ನಲವತ್ತರಿಂದ ಐವತ್ತು ಪ್ರತಿಶತ ಸಬ್ಸಿಡಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ. ಎರಡು ಹೆಕ್ಟೇರಿಗಿಂತ ಕಡಿಮೆ ಭೂಮಿ ಹೊಂದಿರುವ ಸಣ್ಣ ಮತ್ತು ಅಂಚಿನ ರೈತರು ಒಂದು ಲಕ್ಷ ಐವತ್ತು ಸಾವಿರ ರೂಪಾಯಿಗಳವರೆಗೆ ಸಬ್ಸಿಡಿ ಪಡೆಯಬಹುದು. ಸುಲಭ ಸಾಲ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ. ಇತ್ತೀಚಿನ ತಂತ್ರಜ್ಞಾನ ಉಪಕರಣಗಳನ್ನು ಹೇಗೆ ಬಳಸಬೇಕೆಂಬುದರ ತರಬೇತಿಯನ್ನು ಸಹ ನೀವು ಪಡೆಯುತ್ತೀರಿ."
        }
    },
    insurance: {
        title: {
            en: "Crop Insurance (PMFBY)",
            hi: "फसल बीमा (पीएमएफबीवाई)",
            ta: "பயிர் காப்பீடு (பிஎம்எஃப்பிவை)",
            te: "పంట భీమా (పిఎంఎఫ్‌బివై)",
            kn: "ಬೆಳೆ ವಿಮೆ (ಪಿಎಂಎಫ್‌ಬಿವೈ)"
        },
        description: {
            en: "Comprehensive crop insurance covering all stages of crop cycle",
            hi: "फसल चक्र के सभी चरणों को कवर करने वाला व्यापक फसल बीमा",
            ta: "பயிர் சுழற்சியின் அனைத்து நிலைகளையும் உள்ளடக்கிய விரிவான பயிர் காப்பீடு",
            te: "పంట చక్రం యొక్క అన్ని దశలను కవర్ చేసే సమగ్ర పంట భీమా",
            kn: "ಬೆಳೆ ಚಕ್ರದ ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಒಳಗೊಂಡ ಸಮಗ್ರ ಬೆಳೆ ವಿಮೆ"
        },
        benefits: {
            en: ["Covers natural calamities", "Post-harvest coverage", "Low premium rates", "Quick claim settlement"],
            hi: ["प्राकृतिक आपदाओं को कवर करता है", "कटाई के बाद कवरेज", "कम प्रीमियम दरें", "त्वरित दावा निपटान"],
            ta: ["இயற்கை பேரழிவுகளை உள்ளடக்கும்", "அறுவடைக்கு பின் கவரேஜ்", "குறைந்த பிரீமியம் விகிதங்கள்", "விரைவான உரிமைகோரல் தீர்வு"],
            te: ["ప్రకృతి విపత్తులను కవర్ చేస్తుంది", "పంట తర్వాత కవరేజ్", "తక్కువ ప్రీమియం రేట్లు", "త్వరిత క్లెయిమ్ పరిష్కారం"],
            kn: ["ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ", "ಕೊಯ್ಲು ನಂತರದ ರಕ್ಷಣೆ", "ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ ದರಗಳು", "ತ್ವರಿತ ಹಕ್ಕು ಇತ್ಯರ್ಥ"]
        },
        eligibility: {
            en: "All farmers growing notified crops",
            hi: "अधिसूचित फसलें उगाने वाले सभी किसान",
            ta: "அறிவிக்கப்பட்ட பயிர்களை வளர்க்கும் அனைத்து விவசாயிகளும்",
            te: "నోటిఫైడ్ పంటలను పండించే అన్ని రైతులు",
            kn: "ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು"
        },
        amount: {
            en: "2% premium for Kharif, 1.5% for Rabi",
            hi: "खरीफ के लिए 2% प्रीमियम, रबी के लिए 1.5%",
            ta: "கரீஃப் 2% பிரீமியம், ரபி 1.5%",
            te: "ఖరీఫ్ కోసం 2% ప్రీమియం, రబీ కోసం 1.5%",
            kn: "ಖರೀಫ್‌ಗೆ 2% ಪ್ರೀಮಿಯಂ, ರಬಿಗೆ 1.5%"
        },
        audioScript: {
            en: "Pradhan Mantri Fasal Bima Yojana provides comprehensive crop insurance covering all stages of crop cycle. The scheme covers natural calamities and also provides post-harvest coverage. Premium rates are very low - only two percent for Kharif crops and one point five percent for Rabi crops. Claim settlement is done quickly. All farmers growing notified crops are eligible for this insurance scheme.",
            hi: "प्रधानमंत्री फसल बीमा योजना फसल चक्र के सभी चरणों को कवर करने वाला व्यापक फसल बीमा प्रदान करती है। यह योजना प्राकृतिक आपदाओं को कवर करती है और कटाई के बाद कवरेज भी प्रदान करती है। प्रीमियम दरें बहुत कम हैं - खरीफ फसलों के लिए केवल दो प्रतिशत और रबी फसलों के लिए डेढ़ प्रतिशत। दावा निपटान जल्दी किया जाता है। अधिसूचित फसलें उगाने वाले सभी किसान इस बीमा योजना के लिए पात्र हैं।",
            ta: "பிரதம மந்திரி ஃபாசல் பீமா யோஜனா பயிர் சுழற்சியின் அனைத்து நிலைகளையும் உள்ளடக்கிய விரிவான பயிர் காப்பீட்டை வழங்குகிறது. இந்த திட்டம் இயற்கை பேரழிவுகளை உள்ளடக்கும் மற்றும் அறுவடைக்கு பிந்தைய கவரேஜையும் வழங்குகிறது. பிரீமியம் விகிதங்கள் மிகவும் குறைவு - கரீஃப் பயிர்களுக்கு வெறும் இரண்டு சதவீதம் மற்றும் ரபி பயிர்களுக்கு ஒன்றரை சதவீதம். உரிமைகோரல் தீர்வு விரைவாக செய்யப்படுகிறது. அறிவிக்கப்பட்ட பயிர்களை வளர்க்கும் அனைத்து விவசாயிகளும் இந்த காப்பீட்டு திட்டத்திற்கு தகுதியானவர்கள்.",
            te: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన పంట చక్రం యొక్క అన్ని దశలను కవర్ చేసే సమగ్ర పంట భీమాను అందిస్తుంది. ఈ పథకం ప్రకృతి విపత్తులను కవర్ చేస్తుంది మరియు పంట తర్వాత కవరేజ్‌ను కూడా అందిస్తుంది. ప్రీమియం రేట్లు చాలా తక్కువ - ఖరీఫ్ పంటలకు కేవలం రెండు శాతం మరియు రబీ పంటలకు ఒకటిన్నర శాతం. క్లెయిమ్ పరిష్కారం త్వరగా జరుగుతుంది. నోటిఫైడ్ పంటలను పండించే అన్ని రైతులు ఈ భీమా పథకానికి అర్హులు.",
            kn: "ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬೀಮಾ ಯೋಜನೆಯು ಬೆಳೆ ಚಕ್ರದ ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಒಳಗೊಂಡ ಸಮಗ್ರ ಬೆಳೆ ವಿಮೆಯನ್ನು ಒದಗಿಸುತ್ತದೆ. ಈ ಯೋಜನೆಯು ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳನ್ನು ಒಳಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಕೊಯ್ಲು ನಂತರದ ರಕ್ಷಣೆಯನ್ನು ಸಹ ಒದಗಿಸುತ್ತದೆ. ಪ್ರೀಮಿಯಂ ದರಗಳು ತುಂಬಾ ಕಡಿಮೆ - ಖರೀಫ್ ಬೆಳೆಗಳಿಗೆ ಕೇವಲ ಎರಡು ಪ್ರತಿಶತ ಮತ್ತು ರಬಿ ಬೆಳೆಗಳಿಗೆ ಒಂದೂವರೆ ಪ್ರತಿಶತ. ಹಕ್ಕು ಇತ್ಯರ್ಥವನ್ನು ತ್ವರಿತವಾಗಿ ಮಾಡಲಾಗುತ್ತದೆ. ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು ಈ ವಿಮಾ ಯೋಜನೆಗೆ ಅರ್ಹರು."
        }
    }
};

// Set language on initial page load
function setLanguage(lang) {
    selectedLanguage = lang;
    localStorage.setItem('selectedLanguage', lang);
    
    // Hide modal
    document.getElementById('languageModal').style.display = 'none';
    
    // Show main website
    document.getElementById('mainWebsite').style.display = 'block';
    
    // Update current language display
    document.getElementById('currentLanguage').textContent = languageNames[lang];
    
    // Translate all elements
    translatePage();
    
    // Load schemes
    loadSchemes();
    
    // Welcome message
    speakWelcome(lang);
}

// Translate all page elements
function translatePage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[key] && translations[key][selectedLanguage]) {
            element.textContent = translations[key][selectedLanguage];
        }
    });
}

// Speak welcome message
function speakWelcome(lang) {
    const welcomeMessages = {
        en: "Welcome to AGRON. Your language is set to English. You can now listen to government scheme details by clicking the audio button below each scheme.",
        hi: "एग्रोन में आपका स्वागत है। आपकी भाषा हिंदी में सेट है। आप अब प्रत्येक योजना के नीचे ऑडियो बटन पर क्लिक करके सरकारी योजना विवरण सुन सकते हैं।",
        ta: "AGRON-க்கு வரவேற்கிறோம். உங்கள் மொழி தமிழாக அமைக்கப்பட்டுள்ளது. ஒவ்வொரு திட்டத்தின் கீழும் உள்ள ஆடியோ பொத்தானை கிளிக் செய்வதன் மூலம் அரசு திட்ட விவரங்களை இப்போது கேட்கலாம்.",
        te: "AGRON కి స్వాగతం. మీ భాష తెలుగులో సెట్ చేయబడింది. మీరు ఇప్పుడు ప్రతి పథకం క్రింద ఉన్న ఆడియో బటన్‌ను క్లిక్ చేయడం ద్వారా ప్రభుత్వ పథకం వివరాలను వినవచ్చు.",
        kn: "AGRON ಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಕನ್ನಡಕ್ಕೆ ಹೊಂದಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಯೋಜನೆಯ ಕೆಳಗಿನ ಆಡಿಯೊ ಬಟನ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡುವ ಮೂಲಕ ನೀವು ಈಗ ಸರ್ಕಾರಿ ಯೋಜನೆ ವಿವರಗಳನ್ನು ಆಲಿಸಬಹುದು."
    };
    
    setTimeout(() => {
        speakText(welcomeMessages[lang] || welcomeMessages.en, lang);
    }, 1000);
}

// Load schemes from Website 1 or use default
function loadSchemes() {
    // Try to get from Website 1 (localStorage)
    const notificationsFromWebsite1 = localStorage.getItem('notifications');
    
    let schemes = [];
    
    if (notificationsFromWebsite1) {
        // Use schemes from Website 1
        const notifications = JSON.parse(notificationsFromWebsite1);
        schemes = notifications.slice(0, 3); // Take first 3
    }
    
    // Add our default schemes
    schemes.push(
        { id: 'pmkisan', ...schemeContent.pmkisan },
        { id: 'equipment', ...schemeContent.equipment },
        { id: 'insurance', ...schemeContent.insurance }
    );
    
    displaySchemes(schemes);
}

// Display schemes
function displaySchemes(schemes) {
    const grid = document.getElementById('schemesGrid');
    grid.innerHTML = '';
    
    schemes.forEach(scheme => {
        const card = document.createElement('div');
        card.className = 'scheme-card';
        
        const title = scheme.title ? scheme.title[selectedLanguage] || scheme.title : scheme.name || 'Scheme';
        const description = scheme.description ? scheme.description[selectedLanguage] || scheme.description : 'Government scheme';
        const benefits = scheme.benefits ? scheme.benefits[selectedLanguage] || [] : [];
        const eligibility = scheme.eligibility ? scheme.eligibility[selectedLanguage] || scheme.eligibility : '';
        const amount = scheme.amount ? scheme.amount[selectedLanguage] || scheme.amount : '';
        
        card.innerHTML = `
            <div class="scheme-header">
                <i class="fas fa-hands-helping"></i>
                <h3>${title}</h3>
            </div>
            <div class="scheme-body">
                <p>${description}</p>
                
                ${benefits.length > 0 ? `
                <div class="scheme-details">
                    <h4><i class="fas fa-gift"></i> ${translations.nav_schemes[selectedLanguage] || 'Benefits'}</h4>
                    <ul>
                        ${benefits.map(b => `<li><i class="fas fa-check-circle"></i> ${b}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                ${eligibility ? `
                <div class="scheme-details">
                    <h4><i class="fas fa-users"></i> Eligibility</h4>
                    <p>${eligibility}</p>
                    ${amount ? `<p><strong>Amount:</strong> ${amount}</p>` : ''}
                </div>
                ` : ''}
                
                <button class="btn-audio-listen" onclick="playSchemeAudio('${scheme.id}')">
                    <i class="fas fa-volume-up"></i>
                    <span>${translations.listen_audio[selectedLanguage] || 'Listen to Full Details'}</span>
                </button>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Play scheme audio - MAIN FUNCTION
function playSchemeAudio(schemeId) {
    // Stop any current audio
    stopAudio();
    
    const scheme = schemeContent[schemeId];
    if (!scheme) {
        alert('Scheme details not available');
        return;
    }
    
    const script = scheme.audioScript[selectedLanguage] || scheme.audioScript.en;
    const title = scheme.title[selectedLanguage] || scheme.title.en;
    
    // Show audio player
    document.getElementById('audioPlayerContainer').style.display = 'block';
    document.getElementById('audioTitle').textContent = title;
    document.getElementById('audioLanguage').textContent = `Language: ${languageNames[selectedLanguage]}`;
    
    // Speak the text
    speakText(script, selectedLanguage);
    
    // Add playing class to button
    event.target.closest('.btn-audio-listen').classList.add('playing');
}

// Speak text using Web Speech API
function speakText(text, lang) {
    // Cancel any ongoing speech
    synth.cancel();
    
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = voiceCodes[lang] || 'en-US';
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;
    
    // Get available voices
    const voices = synth.getVoices();
    const preferredVoice = voices.find(voice => voice.lang.startsWith(lang));
    if (preferredVoice) {
        currentUtterance.voice = preferredVoice;
    }
    
    currentUtterance.onend = () => {
        document.querySelectorAll('.btn-audio-listen').forEach(btn => {
            btn.classList.remove('playing');
        });
    };
    
    synth.speak(currentUtterance);
}

// Pause audio
function pauseAudio() {
    if (synth.speaking) {
        synth.pause();
    }
}

// Stop audio
function stopAudio() {
    synth.cancel();
    document.getElementById('audioPlayerContainer').style.display = 'none';
    document.querySelectorAll('.btn-audio-listen').forEach(btn => {
        btn.classList.remove('playing');
    });
}

// Change language
function changeLanguage() {
    document.getElementById('languageModal').style.display = 'flex';
}

// Load voices when ready
window.speechSynthesis.onvoiceschanged = function() {
    const voices = synth.getVoices();
    console.log('Voices loaded:', voices.length);
};

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Check if language already selected
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) {
        setLanguage(savedLang);
    }
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});