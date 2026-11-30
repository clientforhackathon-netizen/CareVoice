(() => {
  "use strict";

  const STORAGE_KEY = "carevoice_clinic_reminders_v2";
  const OLD_STORAGE_KEY = "carevoice_reminders_v1";
  const PHONE_KEY = "carevoice_patient_phone_v2";
  const CLINIC_PHONE_KEY = "carevoice_clinic_phone_v1";
  const HELP_LANGUAGE_KEY = "carevoice_help_language_v1";
  const ROLE_KEY = "carevoice_role_v1";
  const ALARM_LENGTH_MS = window.CareVoiceCore.ALARM_LENGTH_MS;
  const ALARM_BEEP_MS = 850;
  const SPOKEN_REPEAT_MS = 18000;
  const LANGUAGES = [
    ["en-IN", "English"],
    ["hi-IN", "Hindi"],
    ["ta-IN", "Tamil"],
    ["te-IN", "Telugu"],
    ["kn-IN", "Kannada"],
    ["ml-IN", "Malayalam"],
    ["bn-IN", "Bengali"],
    ["mr-IN", "Marathi"],
  ];
  const VOICE_MISSING_COPY = {
    "en-IN": "No voice is installed for this language on this device. Install a matching text-to-speech voice or choose another language.",
    "ta-IN": "இந்தச் சாதனத்தில் இந்த மொழிக்கான குரல் நிறுவப்படவில்லை. பொருத்தமான உரை-குரல் குரலை நிறுவவும் அல்லது வேறு மொழியைத் தேர்ந்தெடுக்கவும்.",
    "hi-IN": "इस डिवाइस में इस भाषा की आवाज़ इंस्टॉल नहीं है। इस भाषा की टेक्स्ट-टू-स्पीच आवाज़ इंस्टॉल करें या दूसरी भाषा चुनें।",
    "te-IN": "ఈ పరికరంలో ఈ భాషకు వాయిస్ ఇన్‌స్టాల్ కాలేదు. సరైన టెక్స్ట్-టు-స్పీచ్ వాయిస్‌ను ఇన్‌స్టాల్ చేయండి లేదా మరో భాషను ఎంచుకోండి.",
    "kn-IN": "ಈ ಸಾಧನದಲ್ಲಿ ಈ ಭಾಷೆಯ ಧ್ವನಿ ಸ್ಥಾಪನೆಯಾಗಿಲ್ಲ. ಹೊಂದುವ ಪಠ್ಯ-ಧ್ವನಿ ಧ್ವನಿಯನ್ನು ಸ್ಥಾಪಿಸಿ ಅಥವಾ ಬೇರೆ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ.",
    "ml-IN": "ഈ ഉപകരണത്തിൽ ഈ ഭാഷയ്ക്കുള്ള ശബ്ദം ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ല. അനുയോജ്യമായ ടെക്സ്റ്റ്-ടു-സ്പീച്ച് ശബ്ദം ഇൻസ്റ്റാൾ ചെയ്യുക അല്ലെങ്കിൽ മറ്റൊരു ഭാഷ തിരഞ്ഞെടുക്കുക.",
    "bn-IN": "এই ডিভাইসে এই ভাষার কণ্ঠ ইনস্টল করা নেই। উপযুক্ত টেক্সট-টু-স্পিচ কণ্ঠ ইনস্টল করুন অথবা অন্য ভাষা বেছে নিন।",
    "mr-IN": "या डिव्हाइसवर या भाषेचा आवाज इन्स्टॉल केलेला नाही. या भाषेचा मजकूर-वाचन आवाज इन्स्टॉल करा किंवा दुसरी भाषा निवडा.",
  };
  const NOTIFICATION_PERMISSION_COPY = {
    "en-IN": "Notifications are blocked for this site. Allow them in browser settings; this demo can only alert the clinic on this same browser.",
    "ta-IN": "இந்தத் தளத்திற்கான அறிவிப்புகள் தடுக்கப்பட்டுள்ளன. உலாவி அமைப்புகளில் அனுமதிக்கவும்; இந்தச் சோதனையில் இதே உலாவியில் மட்டுமே மருத்துவமனைக்கு அறிவிப்பு வரும்.",
    "hi-IN": "इस साइट के नोटिफ़िकेशन बंद हैं। ब्राउज़र सेटिंग में अनुमति दें; यह डेमो क्लिनिक को केवल इसी ब्राउज़र पर सूचित कर सकता है।",
    "te-IN": "ఈ సైట్ నోటిఫికేషన్‌లు నిలిపివేయబడ్డాయి. బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించండి; ఈ డెమో ఇదే బ్రౌజర్‌లో మాత్రమే క్లినిక్‌కు తెలియజేయగలదు.",
    "kn-IN": "ಈ ತಾಣದ ಸೂಚನೆಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿಸಿ; ಈ ಮಾದರಿ ಇದೇ ಬ್ರೌಸರ್‌ನಲ್ಲಿರುವ ಕ್ಲಿನಿಕ್‌ಗೆ ಮಾತ್ರ ತಿಳಿಸಬಲ್ಲದು.",
    "ml-IN": "ഈ സൈറ്റിന്റെ അറിയിപ്പുകൾ തടഞ്ഞിരിക്കുന്നു. ബ്രൗസർ ക്രമീകരണത്തിൽ അനുവദിക്കുക; ഈ ഡെമോയ്ക്ക് ഇതേ ബ്രൗസറിലെ ക്ലിനിക്കിനെ മാത്രമേ അറിയിക്കാനാകൂ.",
    "bn-IN": "এই সাইটের বিজ্ঞপ্তি বন্ধ। ব্রাউজার সেটিংসে অনুমতি দিন; এই ডেমো কেবল একই ব্রাউজারে ক্লিনিককে জানাতে পারে।",
    "mr-IN": "या साइटच्या सूचना बंद आहेत. ब्राउझर सेटिंगमध्ये परवानगी द्या; हा डेमो फक्त याच ब्राउझरमधील क्लिनिकला कळवू शकतो.",
  };
  const REMINDER_COPY = {
    "en-IN": { patientNotice: "The first reminder is due 24 hours before your appointment. Keep this page open; the alarm rings for up to 10 minutes. Tap to stop it and hear the details.", appointmentTimeHeading: "What to expect from your reminder", alarmReadsDetails: "The first alarm rings 24 hours before the appointment and reads its details.", alarmClinic: "Patient reminders are due 24 hours before the appointment. The patient page must be open for this demo to ring.", openPageNote: "This browser demo can ring only while its page is open. If the page or browser is closed, the alarm cannot wake it; a secure push server or native app is needed for closed-app alerts." },
    "ta-IN": { patientNotice: "உங்கள் சந்திப்புக்கு 24 மணி நேரத்திற்கு முன் முதல் நினைவூட்டல் வரும். இந்தப் பக்கத்தைத் திறந்து வைத்திருங்கள்; அலாரம் 10 நிமிடங்கள் வரை ஒலிக்கும். நிறுத்தி விவரங்களைக் கேளுங்கள்.", appointmentTimeHeading: "நினைவூட்டலைப் பற்றி", alarmReadsDetails: "சந்திப்புக்கு 24 மணி நேரத்திற்கு முன் முதல் அலாரம் ஒலித்து விவரங்களைச் சொல்லும்.", alarmClinic: "சந்திப்புக்கு 24 மணி நேரத்திற்கு முன் நோயாளி நினைவூட்டல் வரும். இந்தச் சோதனையில் ஒலிக்க நோயாளியின் பக்கம் திறந்திருக்க வேண்டும்.", openPageNote: "இந்த உலாவி செயலியின் பக்கம் திறந்திருக்கும்போது மட்டுமே அலாரம் ஒலிக்கும். பக்கம் அல்லது உலாவி மூடப்பட்டால் அதை எழுப்ப முடியாது; மூடிய செயலி அறிவிப்புக்கு பாதுகாப்பான push சேவையகம் அல்லது கைபேசி செயலி தேவை." },
    "hi-IN": { patientNotice: "पहला रिमाइंडर अपॉइंटमेंट से 24 घंटे पहले आएगा। यह पेज खुला रखें; अलार्म 10 मिनट तक बजेगा। उसे रोककर जानकारी सुनें।", appointmentTimeHeading: "रिमाइंडर में क्या होगा", alarmReadsDetails: "पहला अलार्म अपॉइंटमेंट से 24 घंटे पहले बजेगा और उसकी जानकारी सुनाएगा।", alarmClinic: "मरीज का रिमाइंडर अपॉइंटमेंट से 24 घंटे पहले है। इस डेमो में बजने के लिए मरीज का पेज खुला होना चाहिए।", openPageNote: "यह ब्राउज़र डेमो तभी बज सकता है जब इसका पेज खुला हो। पेज या ब्राउज़र बंद होने पर यह खुद नहीं खुल सकता; बंद ऐप के अलर्ट के लिए सुरक्षित पुश सर्वर या मोबाइल ऐप चाहिए।" },
    "te-IN": { patientNotice: "మీ అపాయింట్‌మెంట్‌కు 24 గంటల ముందు మొదటి రిమైండర్ వస్తుంది. ఈ పేజీని తెరిచి ఉంచండి; అలారం 10 నిమిషాల వరకు మోగుతుంది. ఆపి వివరాలు వినండి.", appointmentTimeHeading: "రిమైండర్ గురించి", alarmReadsDetails: "మొదటి అలారం అపాయింట్‌మెంట్‌కు 24 గంటల ముందు మోగి వివరాలను చదువుతుంది.", alarmClinic: "రోగి రిమైండర్ అపాయింట్‌మెంట్‌కు 24 గంటల ముందు వస్తుంది. ఈ డెమోలో మోగడానికి రోగి పేజీ తెరిచి ఉండాలి.", openPageNote: "ఈ బ్రౌజర్ డెమో పేజీ తెరిచి ఉన్నప్పుడే మోగగలదు. పేజీ లేదా బ్రౌజర్ మూసివేస్తే దాన్ని మేల్కొలపలేదు; మూసిన యాప్ హెచ్చరికలకు సురక్షిత పుష్ సర్వర్ లేదా మొబైల్ యాప్ అవసరం." },
    "kn-IN": { patientNotice: "ನಿಮ್ಮ ಭೇಟಿಗೆ 24 ಗಂಟೆಗಳ ಮೊದಲು ಮೊದಲ ನೆನಪಿನ ಸೂಚನೆ ಬರುತ್ತದೆ. ಈ ಪುಟವನ್ನು ತೆರೆಯೇ ಇಡಿ; ಅಲಾರಂ 10 ನಿಮಿಷಗಳವರೆಗೆ ಮೊಳಗುತ್ತದೆ. ನಿಲ್ಲಿಸಿ ವಿವರಗಳನ್ನು ಕೇಳಿ.", appointmentTimeHeading: "ನೆನಪಿನ ಸೂಚನೆಯಲ್ಲಿ ಏನಿರುತ್ತದೆ", alarmReadsDetails: "ಮೊದಲ ಅಲಾರಂ ಭೇಟಿಗೆ 24 ಗಂಟೆಗಳ ಮೊದಲು ಮೊಳಗಿ ವಿವರಗಳನ್ನು ಓದುತ್ತದೆ.", alarmClinic: "ರೋಗಿಯ ನೆನಪಿನ ಸೂಚನೆ ಭೇಟಿಗೆ 24 ಗಂಟೆಗಳ ಮೊದಲು ಬರುತ್ತದೆ. ಈ ಮಾದರಿಯಲ್ಲಿ ಮೊಳಗಲು ರೋಗಿಯ ಪುಟ ತೆರೆಯಿರಬೇಕು.", openPageNote: "ಈ ಬ್ರೌಸರ್ ಮಾದರಿ ಪುಟ ತೆರೆದಿರುವಾಗ ಮಾತ್ರ ಮೊಳಗುತ್ತದೆ. ಪುಟ ಅಥವಾ ಬ್ರೌಸರ್ ಮುಚ್ಚಿದರೆ ಅದನ್ನು ಎಚ್ಚರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ; ಮುಚ್ಚಿದ ಆಪ್ ಸೂಚನೆಗಳಿಗೆ ಸುರಕ್ಷಿತ ಪುಷ್ ಸರ್ವರ್ ಅಥವಾ ಮೊಬೈಲ್ ಆಪ್ ಬೇಕು." },
    "ml-IN": { patientNotice: "അപ്പോയിന്റ്മെന്റിന് 24 മണിക്കൂർ മുമ്പ് ആദ്യ ഓർമ്മപ്പെടുത്തൽ വരും. ഈ പേജ് തുറന്നുവയ്ക്കുക; അലാറം 10 മിനിറ്റ് വരെ മുഴങ്ങും. നിർത്തി വിവരങ്ങൾ കേൾക്കുക.", appointmentTimeHeading: "ഓർമ്മപ്പെടുത്തലിൽ എന്തുണ്ടാകും", alarmReadsDetails: "ആദ്യ അലാറം അപ്പോയിന്റ്മെന്റിന് 24 മണിക്കൂർ മുമ്പ് മുഴങ്ങി വിവരങ്ങൾ വായിക്കും.", alarmClinic: "രോഗിക്കുള്ള ഓർമ്മപ്പെടുത്തൽ അപ്പോയിന്റ്മെന്റിന് 24 മണിക്കൂർ മുമ്പാണ്. ഈ ഡെമോയിൽ മുഴങ്ങാൻ രോഗിയുടെ പേജ് തുറന്നിരിക്കണം.", openPageNote: "ഈ ബ്രൗസർ ഡെമോയുടെ പേജ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ അലാറം മുഴങ്ങൂ. പേജോ ബ്രൗസറോ അടച്ചാൽ അത് സ്വയം തുറക്കാനാവില്ല; അടച്ച ആപ്പിലെ അലർട്ടിന് സുരക്ഷിതമായ പുഷ് സർവറോ മൊബൈൽ ആപ്പോ വേണം." },
    "bn-IN": { patientNotice: "অ্যাপয়েন্টমেন্টের ২৪ ঘণ্টা আগে প্রথম রিমাইন্ডার আসবে। এই পেজ খোলা রাখুন; অ্যালার্ম ১০ মিনিট পর্যন্ত বাজবে। থামিয়ে তথ্য শুনুন।", appointmentTimeHeading: "রিমাইন্ডারে কী হবে", alarmReadsDetails: "প্রথম অ্যালার্ম অ্যাপয়েন্টমেন্টের ২৪ ঘণ্টা আগে বাজবে এবং তথ্য পড়ে শোনাবে।", alarmClinic: "রোগীর রিমাইন্ডার অ্যাপয়েন্টমেন্টের ২৪ ঘণ্টা আগে আসবে। এই ডেমোতে বাজতে রোগীর পেজ খোলা থাকতে হবে।", openPageNote: "এই ব্রাউজার ডেমো কেবল পেজ খোলা থাকলে বাজতে পারে। পেজ বা ব্রাউজার বন্ধ থাকলে এটি চালু হতে পারে না; বন্ধ অ্যাপের সতর্কতার জন্য নিরাপদ পুশ সার্ভার বা মোবাইল অ্যাপ দরকার।" },
    "mr-IN": { patientNotice: "अपॉइंटमेंटच्या २४ तास आधी पहिली आठवण येईल. हे पेज उघडे ठेवा; अलार्म १० मिनिटांपर्यंत वाजेल. तो थांबवून तपशील ऐका.", appointmentTimeHeading: "आठवणीबद्दल माहिती", alarmReadsDetails: "पहिला अलार्म अपॉइंटमेंटच्या २४ तास आधी वाजेल आणि तपशील वाचून दाखवेल.", alarmClinic: "रुग्णाची आठवण अपॉइंटमेंटच्या २४ तास आधी येईल. या डेमोमध्ये वाजण्यासाठी रुग्णाचे पेज उघडे असावे.", openPageNote: "हा ब्राउझर डेमो पेज उघडे असतानाच वाजू शकतो. पेज किंवा ब्राउझर बंद असल्यास तो स्वतः सुरू होऊ शकत नाही; बंद अॅपच्या सूचनेसाठी सुरक्षित पुश सर्व्हर किंवा मोबाइल अॅप आवश्यक आहे." },
  };
  const ONBOARDING_COPY = {
    "en-IN": { skipToContent: "Skip to content", roleEyebrow: "Choose your role", roleTitle: "How will you use CareVoice?", roleDescription: "Choose the option that fits you. You can change it later.", patientRoleDescription: "Hear your clinic appointment reminders.", clinicRoleDescription: "Upload appointments and review follow-ups.", staffDemoSecurity: "Demo only: staff access has no sign-in yet. Use fictional patient details.", changeLanguage: "Change language", changeRole: "Change role", settings: "Settings", installApp: "Install app", installHelp: "To install on iPhone, open this page in Safari, tap Share, then Add to Home Screen. On Android, use the browser menu and choose Install app or Add to Home screen.", shareApp: "Share app link", copiedLink: "App link copied.", localLinkWarning: "This address is only for this computer. To open on a phone, deploy CareVoice to an HTTPS host or use your computer's Wi-Fi address on the same network." },
    "ta-IN": { skipToContent: "உள்ளடக்கத்திற்குச் செல்லவும்", roleEyebrow: "உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்", roleTitle: "CareVoice-ஐ எப்படிப் பயன்படுத்துவீர்கள்?", roleDescription: "உங்களுக்கு ஏற்ற விருப்பத்தைத் தேர்ந்தெடுக்கவும். பின்னர் மாற்றலாம்.", patientRoleDescription: "மருத்துவமனை சந்திப்பு நினைவூட்டல்களைக் கேளுங்கள்.", clinicRoleDescription: "சந்திப்புகளைப் பதிவேற்றி தொடர்தொடர்புகளைப் பாருங்கள்.", staffDemoSecurity: "சோதனை மட்டும்: பணியாளர் உள்நுழைவு இல்லை. கற்பனை நோயாளர் விவரங்களைப் பயன்படுத்துங்கள்.", changeLanguage: "மொழியை மாற்று", changeRole: "பங்கை மாற்று", settings: "அமைப்புகள்", installApp: "செயலியை நிறுவு", installHelp: "iPhone-ல் நிறுவ, Safari-ல் இந்தப் பக்கத்தைத் திறந்து Share-ஐத் தட்டி Add to Home Screen தேர்ந்தெடுக்கவும். Android-ல் உலாவி பட்டியலில் Install app அல்லது Add to Home screen தேர்ந்தெடுக்கவும்.", shareApp: "செயலி இணைப்பைப் பகிர்", copiedLink: "செயலி இணைப்பு நகலெடுக்கப்பட்டது.", localLinkWarning: "இந்த முகவரி இந்தக் கணினியில் மட்டுமே திறக்கும். கைபேசியில் திறக்க CareVoice-ஐ HTTPS தளத்தில் வெளியிடவும் அல்லது ஒரே Wi-Fi வலையமைப்பில் கணினியின் முகவரியைப் பயன்படுத்தவும்." },
    "hi-IN": { roleEyebrow: "अपनी भूमिका चुनें", roleTitle: "आप CareVoice का उपयोग कैसे करेंगे?", roleDescription: "अपने लिए सही विकल्प चुनें। इसे बाद में बदल सकते हैं।", patientRoleDescription: "क्लिनिक के अपॉइंटमेंट रिमाइंडर सुनें।", clinicRoleDescription: "अपॉइंटमेंट अपलोड करें और फॉलो-अप देखें।", staffDemoSecurity: "केवल डेमो: स्टाफ साइन-इन अभी नहीं है। काल्पनिक मरीज की जानकारी इस्तेमाल करें।", changeLanguage: "भाषा बदलें", changeRole: "भूमिका बदलें", settings: "सेटिंग्स", installApp: "ऐप इंस्टॉल करें", installHelp: "iPhone पर इंस्टॉल करने के लिए Safari में यह पेज खोलें, Share दबाएँ और Add to Home Screen चुनें। Android पर ब्राउज़र मेनू में Install app या Add to Home screen चुनें।", shareApp: "ऐप लिंक साझा करें", copiedLink: "ऐप लिंक कॉपी हो गया।" },
    "te-IN": { roleEyebrow: "మీ పాత్రను ఎంచుకోండి", roleTitle: "మీరు CareVoice‌ను ఎలా ఉపయోగిస్తారు?", roleDescription: "మీకు సరిపోయే ఎంపికను ఎంచుకోండి. తర్వాత మార్చవచ్చు.", patientRoleDescription: "క్లినిక్ అపాయింట్‌మెంట్ రిమైండర్‌లను వినండి.", clinicRoleDescription: "అపాయింట్‌మెంట్‌లను అప్‌లోడ్ చేసి ఫాలో-అప్ చూడండి.", staffDemoSecurity: "డెమో మాత్రమే: సిబ్బంది సైన్-ఇన్ ఇంకా లేదు. కల్పిత రోగి వివరాలు వాడండి.", changeLanguage: "భాష మార్చండి", changeRole: "పాత్ర మార్చండి", settings: "సెట్టింగ్‌లు", installApp: "యాప్‌ను ఇన్‌స్టాల్ చేయండి", installHelp: "iPhone‌లో ఇన్‌స్టాల్ చేయడానికి Safariలో ఈ పేజీ తెరిచి Share నొక్కి Add to Home Screen ఎంచుకోండి. Androidలో బ్రౌజర్ మెనూలో Install app లేదా Add to Home screen ఎంచుకోండి.", shareApp: "యాప్ లింక్‌ను పంచుకోండి", copiedLink: "యాప్ లింక్ కాపీ అయింది." },
    "kn-IN": { roleEyebrow: "ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ", roleTitle: "CareVoice ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೀರಿ?", roleDescription: "ನಿಮಗೆ ಸೂಕ್ತವಾದ ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ. ನಂತರ ಬದಲಾಯಿಸಬಹುದು.", patientRoleDescription: "ಕ್ಲಿನಿಕ್ ಭೇಟಿಯ ನೆನಪಿನ ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ.", clinicRoleDescription: "ಭೇಟಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಅನುಸರಣೆಯನ್ನು ನೋಡಿ.", staffDemoSecurity: "ಮಾದರಿ ಮಾತ್ರ: ಸಿಬ್ಬಂದಿ ಸೈನ್-ಇನ್ ಇಲ್ಲ. ಕಲ್ಪಿತ ರೋಗಿ ವಿವರಗಳನ್ನು ಬಳಸಿ.", changeLanguage: "ಭಾಷೆ ಬದಲಿಸಿ", changeRole: "ಪಾತ್ರ ಬದಲಿಸಿ", settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", installApp: "ಆಪ್ ಸ್ಥಾಪಿಸಿ", installHelp: "iPhoneನಲ್ಲಿ ಸ್ಥಾಪಿಸಲು Safariಯಲ್ಲಿ ಈ ಪುಟ ತೆರೆಯಿರಿ, Share ಒತ್ತಿ, Add to Home Screen ಆಯ್ಕೆಮಾಡಿ. Androidನಲ್ಲಿ ಬ್ರೌಸರ್ ಮೆನುವಿನಲ್ಲಿ Install app ಅಥವಾ Add to Home screen ಆಯ್ಕೆಮಾಡಿ.", shareApp: "ಆಪ್ ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳಿ", copiedLink: "ಆಪ್ ಲಿಂಕ್ ನಕಲಾಗಿದೆ." },
    "ml-IN": { roleEyebrow: "നിങ്ങളുടെ പങ്ക് തിരഞ്ഞെടുക്കുക", roleTitle: "CareVoice എങ്ങനെ ഉപയോഗിക്കും?", roleDescription: "നിങ്ങൾക്ക് അനുയോജ്യമായത് തിരഞ്ഞെടുക്കുക. പിന്നീട് മാറ്റാം.", patientRoleDescription: "ക്ലിനിക്കിലെ അപ്പോയിന്റ്മെന്റ് ഓർമ്മപ്പെടുത്തലുകൾ കേൾക്കുക.", clinicRoleDescription: "അപ്പോയിന്റ്മെന്റുകൾ അപ്‌ലോഡ് ചെയ്ത് തുടർനടപടികൾ പരിശോധിക്കുക.", staffDemoSecurity: "ഡെമോ മാത്രം: സ്റ്റാഫ് സൈൻ-ഇൻ ഇല്ല. സാങ്കൽപ്പിക രോഗിവിവരങ്ങൾ ഉപയോഗിക്കുക.", changeLanguage: "ഭാഷ മാറ്റുക", changeRole: "പങ്ക് മാറ്റുക", settings: "ക്രമീകരണങ്ങൾ", installApp: "ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യുക", installHelp: "iPhone-ൽ ഇൻസ്റ്റാൾ ചെയ്യാൻ Safari-യിൽ ഈ പേജ് തുറന്ന് Share അമർത്തി Add to Home Screen തിരഞ്ഞെടുക്കുക. Android-ൽ ബ്രൗസർ മെനുവിൽ Install app അല്ലെങ്കിൽ Add to Home screen തിരഞ്ഞെടുക്കുക.", shareApp: "ആപ്പ് ലിങ്ക് പങ്കിടുക", copiedLink: "ആപ്പ് ലിങ്ക് പകർത്തി." },
    "bn-IN": { roleEyebrow: "আপনার ভূমিকা বেছে নিন", roleTitle: "CareVoice কীভাবে ব্যবহার করবেন?", roleDescription: "আপনার জন্য উপযুক্ত বিকল্পটি বেছে নিন। পরে বদলাতে পারবেন।", patientRoleDescription: "ক্লিনিকের অ্যাপয়েন্টমেন্ট রিমাইন্ডার শুনুন।", clinicRoleDescription: "অ্যাপয়েন্টমেন্ট আপলোড করুন ও ফলো-আপ দেখুন।", staffDemoSecurity: "শুধু ডেমো: স্টাফ সাইন-ইন নেই। কাল্পনিক রোগীর তথ্য ব্যবহার করুন।", changeLanguage: "ভাষা বদলান", changeRole: "ভূমিকা বদলান", settings: "সেটিংস", installApp: "অ্যাপ ইনস্টল করুন", installHelp: "iPhone-এ ইনস্টল করতে Safari-তে এই পেজ খুলে Share চাপুন, তারপর Add to Home Screen বেছে নিন। Android-এ ব্রাউজার মেনু থেকে Install app বা Add to Home screen বেছে নিন।", shareApp: "অ্যাপের লিংক শেয়ার করুন", copiedLink: "অ্যাপের লিংক কপি হয়েছে।" },
    "mr-IN": { roleEyebrow: "तुमची भूमिका निवडा", roleTitle: "CareVoice कसे वापराल?", roleDescription: "तुमच्यासाठी योग्य पर्याय निवडा. नंतर बदलू शकता.", patientRoleDescription: "क्लिनिकच्या भेटीची आठवण ऐका.", clinicRoleDescription: "भेटी अपलोड करा आणि फॉलो-अप पाहा.", staffDemoSecurity: "फक्त डेमो: कर्मचारी साइन-इन नाही. काल्पनिक रुग्णांची माहिती वापरा.", changeLanguage: "भाषा बदला", changeRole: "भूमिका बदला", settings: "सेटिंग्ज", installApp: "अॅप इन्स्टॉल करा", installHelp: "iPhone वर इन्स्टॉल करण्यासाठी Safari मध्ये हे पेज उघडा, Share दाबा आणि Add to Home Screen निवडा. Android वर ब्राउझर मेनूमधून Install app किंवा Add to Home screen निवडा.", shareApp: "अॅपची लिंक शेअर करा", copiedLink: "अॅपची लिंक कॉपी झाली." },
  };
  Object.assign(ONBOARDING_COPY["hi-IN"], { skipToContent: "मुख्य सामग्री पर जाएँ" });
  Object.assign(ONBOARDING_COPY["te-IN"], { skipToContent: "ప్రధాన విషయానికి వెళ్లండి" });
  Object.assign(ONBOARDING_COPY["kn-IN"], { skipToContent: "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ" });
  Object.assign(ONBOARDING_COPY["ml-IN"], { skipToContent: "പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക" });
  Object.assign(ONBOARDING_COPY["bn-IN"], { skipToContent: "মূল বিষয়বস্তুতে যান" });
  Object.assign(ONBOARDING_COPY["mr-IN"], { skipToContent: "मुख्य मजकुराकडे जा" });
  Object.assign(ONBOARDING_COPY["hi-IN"], { localLinkWarning: "यह पता केवल इसी कंप्यूटर पर खुलेगा। फोन पर खोलने के लिए CareVoice को HTTPS साइट पर डालें या एक ही Wi-Fi पर कंप्यूटर का नेटवर्क पता इस्तेमाल करें।" });
  Object.assign(ONBOARDING_COPY["te-IN"], { localLinkWarning: "ఈ చిరునామా ఈ కంప్యూటర్‌లో మాత్రమే తెరుచుకుంటుంది. ఫోన్‌లో తెరవడానికి CareVoice‌ను HTTPS హోస్ట్‌లో పెట్టండి లేదా ఒకే Wi-Fiలో కంప్యూటర్ నెట్‌వర్క్ చిరునామా వాడండి." });
  Object.assign(ONBOARDING_COPY["kn-IN"], { localLinkWarning: "ಈ ವಿಳಾಸ ಈ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಮಾತ್ರ ತೆರೆಯುತ್ತದೆ. ಫೋನ್‌ನಲ್ಲಿ ತೆರೆಯಲು CareVoice ಅನ್ನು HTTPS ಹೋಸ್ಟ್‌ನಲ್ಲಿ ಇರಿಸಿ ಅಥವಾ ಒಂದೇ Wi-Fiಯಲ್ಲಿ ಕಂಪ್ಯೂಟರ್‌ನ ನೆಟ್‌ವರ್ಕ್ ವಿಳಾಸ ಬಳಸಿ." });
  Object.assign(ONBOARDING_COPY["ml-IN"], { localLinkWarning: "ഈ വിലാസം ഈ കമ്പ്യൂട്ടറിൽ മാത്രമേ തുറക്കൂ. ഫോണിൽ തുറക്കാൻ CareVoice HTTPS ഹോസ്റ്റിൽ പ്രസിദ്ധീകരിക്കുക അല്ലെങ്കിൽ ഒരേ Wi-Fi-യിൽ കമ്പ്യൂട്ടറിന്റെ നെറ്റ്‌വർക്ക് വിലാസം ഉപയോഗിക്കുക." });
  Object.assign(ONBOARDING_COPY["bn-IN"], { localLinkWarning: "এই ঠিকানাটি শুধু এই কম্পিউটারেই খুলবে। ফোনে খুলতে CareVoice-কে HTTPS হোস্টে প্রকাশ করুন অথবা একই Wi-Fi-তে কম্পিউটারের নেটওয়ার্ক ঠিকানা ব্যবহার করুন।" });
  Object.assign(ONBOARDING_COPY["mr-IN"], { localLinkWarning: "हा पत्ता फक्त या संगणकावर उघडेल. फोनवर उघडण्यासाठी CareVoice HTTPS होस्टवर प्रकाशित करा किंवा त्याच Wi-Fi वरील संगणकाचा नेटवर्क पत्ता वापरा." });
  const NATIVE_LANGUAGE_NAMES = {
    "en-IN": ["English", "Hindi", "Tamil", "Telugu", "Kannada", "Malayalam", "Bengali", "Marathi"],
    "ta-IN": ["ஆங்கிலம்", "இந்தி", "தமிழ்", "தெலுங்கு", "கன்னடம்", "மலையாளம்", "வங்காளம்", "மராத்தி"],
    "hi-IN": ["अंग्रेज़ी", "हिंदी", "तमिल", "तेलुगु", "कन्नड़", "मलयालम", "बंगाली", "मराठी"],
    "te-IN": ["ఆంగ్లం", "హిందీ", "తమిళం", "తెలుగు", "కన్నడ", "మలయాళం", "బెంగాలీ", "మరాఠీ"],
    "kn-IN": ["ಇಂಗ್ಲಿಷ್", "ಹಿಂದಿ", "ತಮಿಳು", "ತೆಲುಗು", "ಕನ್ನಡ", "ಮಲಯಾಳಂ", "ಬಂಗಾಳಿ", "ಮರಾಠಿ"],
    "ml-IN": ["ഇംഗ്ലീഷ്", "ഹിന്ദി", "തമിഴ്", "തെലുങ്ക്", "കന്നഡ", "മലയാളം", "ബംഗാളി", "മറാത്തി"],
    "bn-IN": ["ইংরেজি", "হিন্দি", "তামিল", "তেলুগু", "কন্নড়", "মালয়ালম", "বাংলা", "মারাঠি"],
    "mr-IN": ["इंग्रजी", "हिंदी", "तमिळ", "तेलुगू", "कन्नड", "मल्याळम", "बंगाली", "मराठी"],
  };
  const APP_COPY = {
    "en-IN": {
      setupEyebrow:"Voice setup",welcome:"Welcome to CareVoice",choosePrompt:"Which language would you like to speak and hear?",chooseLanguage:"Choose your language",continue:"Continue",languageNote:"This choice sets the app, chat, and spoken reminders. You can change it later.",tagline:"Clinic appointment reminders",patientView:"Patient view",clinicView:"Clinic staff view",enableAlarm:"Enable alarm sound",introEyebrow:"Voice-first healthcare",introTitle:"Appointments, heard on time.",introCopy:"Clinics upload appointments. Patients hear the details and acknowledge the alarm.",localTime:"Local time",loadingDate:"Loading date…",chooseView:"Choose your view",patient:"Patient",clinicStaff:"Clinic staff",myAppointments:"My clinic appointments",phoneSearchHelp:"Enter the phone number the clinic used to find your reminders.",phoneNumber:"Phone number",phoneExample:"e.g. 9876543210",findAppointments:"Find appointments",patientNotice:"Click “Enable alarm sound” once. When due, the alarm beeps and speaks for up to 10 minutes while this page is open.",appointmentsFromClinic:"Appointments from your clinic",clinicContact:"Clinic contact",clinicContactHelp:"Have a question about your appointment? Call the clinic.",appointmentTimeHeading:"What happens at appointment time",alarmSpeaks:"The alarm rings and speaks",alarmReadsDetails:"It reads the appointment time and things to bring.",listenAcknowledge:"Listen, then acknowledge",tapHeard:"Tap “I heard it” to stop the alarm.",noResponseTen:"No response after 10 minutes",clinicFollowupNote:"The clinic dashboard flags the appointment for follow-up.",prototypeNote:"Prototype note",openPageNote:"This demo rings only while the page is open. A deployed version needs a secure server and voice-call service to reach patients when the app is closed.",uploadList:"Upload appointment list",uploadHelp:"CareVoice fills reminder records from each valid CSV row.",requiredColumns:"Required columns:",dateFormatHelp:"Use YYYY-MM-DD dates and 24-hour HH:MM times. Check the preview before confirming.",downloadCsv:"Download sample appointment CSV",chooseCsv:"Choose appointment CSV",uploadClinicList:"Upload a clinic appointment list",confirmSchedule:"Confirm and schedule reminders",clinicPhoneQuestions:"Clinic phone for patient questions",clinicPhoneHelp:"Patients can use this number to clarify appointment details.",clinicPhoneLabel:"Clinic contact number",clinicPhonePlaceholder:"Enter the clinic number",clinicPhoneHint:"Patients in this demo browser will see a tap-to-call link.",saveClinicPhone:"Save clinic number",followupAlerts:"Clinic follow-up alerts",followupHelp:"Patients whose 10-minute alarm ended without acknowledgement appear here.",clinicOwns:"Clinic owns the appointment",clinicOwnsHelp:"Upload and review the details carefully. Patient acknowledgement is recorded against the clinic’s reminder.",demoFooter:"Demo data stays in this browser. Use fictional patient details.",carevoiceHelp:"CareVoice help",applicationHelp:"Application help",askCareVoice:"Ask CareVoice",assistantLanguage:"Assistant language",suggestedQuestions:"Suggested questions",askHowTo:"Ask how to use CareVoice",helpInputPlaceholder:"Your question will appear here",ask:"Ask",alarmActive:"Clinic reminder • alarm active",appointmentReminder:"Your appointment reminder",ringingTen:"Ringing for up to 10:00",acknowledgeStop:"I heard the reminder — stop alarm",listenThenTap:"Listen to the spoken details, then tap the button to acknowledge.",close:"Close help",helpAria:"CareVoice application help",appointment:"appointment",appointments:"appointments",scheduled:"Scheduled",acknowledged:"Acknowledged",missed:"No response",contacted:"Clinic contacted",ringing:"Alarm ringing",hearDetails:"Hear details",bring:"Bring",callClinic:"Call clinic",clinicNumberMissing:"The clinic has not added its contact number yet.",emptyPatientPhone:"Enter your phone number to find appointments uploaded by your clinic.",emptyPatientAppointments:"No appointment reminders found for this phone number.",emptyFollowup:"No patient follow-up needed right now.",voiceAlarmReady:"Voice alarm is ready. The alarm will ring when a clinic appointment is due.",alarmEnabledToast:"Alarm sound enabled for this browser.",clinicNotifiedToast:"Clinic was notified that you heard the reminder.",missedToast:"No acknowledgement. Follow-up is listed in Clinic staff view.",followupDone:"Clinic follow-up marked complete.",alarmEnds:"Alarm ends in",reminderHeader:"Clinic reminder for",appointmentOn:"Your appointment is",bringPlease:"Please bring",tapAcknowledge:"Tap I heard the reminder after listening.",thankYou:"Thank you. Your clinic reminder has been acknowledged.",noResponseFrom:"No response from",pleaseCall:"Please call",followupTitle:"CareVoice: clinic follow-up needed",followupBody:"Listen to the reminder, then return to CareVoice and acknowledge.",notificationTitle:"Clinic appointment reminder",notificationBody:"Listen to the reminder, then return to CareVoice and acknowledge.",uploadReading:"Reading appointment rows…",uploadReadError:"The file could not be read. Choose a CSV appointment list.",uploadEmptyError:"No appointment rows found. Check the CSV header and content.",uploadScheduled:"appointment reminder scheduled.",uploadScheduledPlural:"appointment reminders scheduled.",duplicatesSkipped:"duplicate row(s) skipped.",savedClinicPhoneToast:"Clinic contact number saved for patients.",badClinicPhone:"Enter a clinic number with 10 to 15 digits.",uploadToast:"Clinic appointment reminders scheduled.",medicalHelp:"For health questions, please contact your clinic."
    },
    "ta-IN": {
      setupEyebrow:"குரல் அமைப்பு",welcome:"CareVoice-க்கு வரவேற்கிறோம்",choosePrompt:"எந்த மொழியில் பேசவும் கேட்கவும் விரும்புகிறீர்கள்?",chooseLanguage:"உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",continue:"தொடரவும்",languageNote:"இந்த மொழி செயலி, உரையாடல் மற்றும் குரல் நினைவூட்டல்களுக்கு பயன்படுத்தப்படும். பின்னர் மாற்றலாம்.",tagline:"மருத்துவமனை சந்திப்பு நினைவூட்டல்கள்",patientView:"நோயாளர் பார்வை",clinicView:"மருத்துவமனை பணியாளர் பார்வை",enableAlarm:"அலாரம் ஒலியை இயக்கு",introEyebrow:"குரல் வழி சுகாதாரம்",introTitle:"சந்திப்புகளை நேரத்தில் கேளுங்கள்.",introCopy:"மருத்துவமனை சந்திப்புகளைப் பதிவேற்றும். நோயாளி விவரங்களைக் கேட்டு அலாரத்தை உறுதிப்படுத்துவார்.",localTime:"உள்ளூர் நேரம்",loadingDate:"தேதி ஏற்றப்படுகிறது…",chooseView:"பார்வையைத் தேர்ந்தெடுக்கவும்",patient:"நோயாளர்",clinicStaff:"மருத்துவமனை பணியாளர்",myAppointments:"எனது மருத்துவமனை சந்திப்புகள்",phoneSearchHelp:"நினைவூட்டல்களைத் தேட மருத்துவமனை பயன்படுத்திய தொலைபேசி எண்ணை உள்ளிடுங்கள்.",phoneNumber:"தொலைபேசி எண்",phoneExample:"எ.கா. 9876543210",findAppointments:"சந்திப்புகளைக் கண்டுபிடி",patientNotice:"அலாரம் ஒலியை இயக்கு என்பதை ஒருமுறை தட்டுங்கள். இந்தப் பக்கம் திறந்திருக்கும்போது அலாரம் ஒலித்து 10 நிமிடங்கள் வரை விவரங்களைச் சொல்லும்.",appointmentsFromClinic:"மருத்துவமனையிலிருந்து வந்த சந்திப்புகள்",clinicContact:"மருத்துவமனை தொடர்பு",clinicContactHelp:"சந்திப்பு பற்றி கேள்வி உள்ளதா? மருத்துவமனைக்கு அழைக்கவும்.",appointmentTimeHeading:"சந்திப்பு நேரத்தில் என்ன நடக்கும்",alarmSpeaks:"அலாரம் ஒலித்து விவரங்களைச் சொல்லும்",alarmReadsDetails:"சந்திப்பு நேரம் மற்றும் கொண்டு வர வேண்டியவற்றைச் சொல்லும்.",listenAcknowledge:"கேட்டு உறுதிப்படுத்துங்கள்",tapHeard:"அலாரத்தை நிறுத்த “கேட்டுவிட்டேன்” என்பதைத் தட்டுங்கள்.",noResponseTen:"10 நிமிடங்களில் பதில் இல்லை",clinicFollowupNote:"மருத்துவமனைத் திரையில் தொடர்ந்து தொடர்புகொள்ள வேண்டியதாகக் காட்டப்படும்.",prototypeNote:"முன்மாதிரி குறிப்பு",openPageNote:"இந்தச் சோதனைப் பக்கம் திறந்திருக்கும்போது மட்டுமே அலாரம் ஒலிக்கும். செயலி மூடியிருந்தும் நினைவூட்ட சேவையகமும் குரல் அழைப்பு சேவையும் தேவை.",uploadList:"சந்திப்பு பட்டியலைப் பதிவேற்றுங்கள்",uploadHelp:"ஒவ்வொரு சரியான CSV வரியிலிருந்தும் நினைவூட்டலை CareVoice உருவாக்கும்.",requiredColumns:"தேவையான பத்திகள்:",dateFormatHelp:"தேதி YYYY-MM-DD, நேரம் 24 மணி HH:MM வடிவில் இருக்க வேண்டும். உறுதிசெய்வதற்கு முன் சரிபார்க்கவும்.",downloadCsv:"மாதிரி சந்திப்பு CSV-ஐப் பதிவிறக்கு",chooseCsv:"சந்திப்பு CSV-ஐத் தேர்ந்தெடு",uploadClinicList:"மருத்துவமனை சந்திப்பு பட்டியலைப் பதிவேற்று",confirmSchedule:"உறுதிசெய்து நினைவூட்டல்களை அமை",clinicPhoneQuestions:"நோயாளர் கேள்விகளுக்கான மருத்துவமனை எண்",clinicPhoneHelp:"சந்திப்பு விவரங்களைத் தெளிவுபடுத்த நோயாளிகள் இந்த எண்ணைப் பயன்படுத்தலாம்.",clinicPhoneLabel:"மருத்துவமனை தொடர்பு எண்",clinicPhonePlaceholder:"மருத்துவமனை எண்ணை உள்ளிடுங்கள்",clinicPhoneHint:"இந்தச் சோதனையில் நோயாளிகள் அழைப்பதற்கான இணைப்பைப் பார்ப்பார்கள்.",saveClinicPhone:"மருத்துவமனை எண்ணைச் சேமி",followupAlerts:"மருத்துவமனை தொடர்ந்து தொடர்பு எச்சரிக்கைகள்",followupHelp:"10 நிமிட அலாரத்திற்குப் பிறகும் உறுதிப்படுத்தாத நோயாளிகள் இங்கே காட்டப்படுவார்கள்.",clinicOwns:"சந்திப்பு மருத்துவமனைக்கு சொந்தமானது",clinicOwnsHelp:"விவரங்களைச் சரிபார்த்து பதிவேற்றுங்கள். நோயாளர் உறுதிப்படுத்தல் மருத்துவமனை நினைவூட்டலுடன் சேமிக்கப்படும்.",demoFooter:"சோதனைத் தரவு இந்த உலாவியில் மட்டுமே இருக்கும். கற்பனை விவரங்களைப் பயன்படுத்துங்கள்.",carevoiceHelp:"CareVoice உதவி",applicationHelp:"செயலி உதவி",askCareVoice:"CareVoice-ஐக் கேளுங்கள்",assistantLanguage:"உதவி மொழி",suggestedQuestions:"பரிந்துரைக்கப்பட்ட கேள்விகள்",askHowTo:"CareVoice பயன்பாட்டைப் பற்றி கேளுங்கள்",helpInputPlaceholder:"உங்கள் கேள்வி இங்கே வரும்",ask:"கேள்",alarmActive:"மருத்துவமனை நினைவூட்டல் • அலாரம் இயங்குகிறது",appointmentReminder:"உங்கள் சந்திப்பு நினைவூட்டல்",ringingTen:"10:00 நிமிடங்கள் வரை ஒலிக்கும்",acknowledgeStop:"நினைவூட்டலைக் கேட்டேன் — அலாரத்தை நிறுத்து",listenThenTap:"விவரங்களைக் கேட்டு, உறுதிப்படுத்தும் பொத்தானைத் தட்டுங்கள்.",close:"உதவியை மூடு",helpAria:"CareVoice செயலி உதவி",appointment:"சந்திப்பு",appointments:"சந்திப்புகள்",scheduled:"திட்டமிடப்பட்டது",acknowledged:"உறுதிப்படுத்தப்பட்டது",missed:"பதில் இல்லை",contacted:"மருத்துவமனை தொடர்புகொண்டது",ringing:"அலாரம் ஒலிக்கிறது",hearDetails:"விவரங்களைக் கேள்",bring:"கொண்டு வர வேண்டியவை",callClinic:"மருத்துவமனைக்கு அழை",clinicNumberMissing:"மருத்துவமனை தொடர்பு எண்ணைச் சேர்க்கவில்லை.",emptyPatientPhone:"சந்திப்புகளைத் தேட உங்கள் தொலைபேசி எண்ணை உள்ளிடுங்கள்.",emptyPatientAppointments:"இந்த எண்ணுக்கு நினைவூட்டல்கள் இல்லை.",emptyFollowup:"தொடர்ந்து தொடர்புகொள்ள வேண்டிய நோயாளிகள் இல்லை.",voiceAlarmReady:"குரல் அலாரம் தயாராக உள்ளது. மருத்துவமனை சந்திப்பு நேரத்தில் ஒலிக்கும்.",alarmEnabledToast:"இந்த உலாவியில் அலாரம் இயங்கும்.",clinicNotifiedToast:"நினைவூட்டலைக் கேட்டதாக மருத்துவமனைக்கு தெரிவிக்கப்பட்டது.",missedToast:"உறுதிப்படுத்தப்படவில்லை. தொடர்ந்து தொடர்பு மருத்துவமனை பார்வையில் உள்ளது.",followupDone:"தொடர்பு முடிந்ததாகக் குறிக்கப்பட்டது.",alarmEnds:"அலாரம் முடிவதற்கு",reminderHeader:"மருத்துவமனை நினைவூட்டல்",appointmentOn:"உங்கள் சந்திப்பு",bringPlease:"கொண்டு வரவும்",tapAcknowledge:"கேட்ட பிறகு நினைவூட்டல் பொத்தானைத் தட்டுங்கள்.",thankYou:"நன்றி. சந்திப்பு நினைவூட்டலை உறுதிப்படுத்தினீர்கள்.",noResponseFrom:"இவரிடமிருந்து பதில் இல்லை:",pleaseCall:"அழைக்கவும்",followupTitle:"CareVoice: மருத்துவமனை தொடர்ந்து தொடர்புகொள்ள வேண்டும்",followupBody:"நினைவூட்டலைக் கேட்டு CareVoice-க்கு திரும்பி உறுதிப்படுத்துங்கள்.",notificationTitle:"மருத்துவமனை சந்திப்பு நினைவூட்டல்",notificationBody:"நினைவூட்டலைக் கேட்டு CareVoice-க்கு திரும்பி உறுதிப்படுத்துங்கள்.",uploadReading:"சந்திப்பு வரிகள் படிக்கப்படுகின்றன…",uploadReadError:"கோப்பைப் படிக்க முடியவில்லை. CSV பட்டியலைத் தேர்ந்தெடுக்கவும்.",uploadEmptyError:"சந்திப்பு வரிகள் இல்லை. CSV தலைப்பைச் சரிபார்க்கவும்.",uploadScheduled:"சந்திப்பு நினைவூட்டல் அமைக்கப்பட்டது.",uploadScheduledPlural:"சந்திப்பு நினைவூட்டல்கள் அமைக்கப்பட்டன.",duplicatesSkipped:"நகல் வரிகள் தவிர்க்கப்பட்டன.",savedClinicPhoneToast:"மருத்துவமனை எண் நோயாளிகளுக்காகச் சேமிக்கப்பட்டது.",badClinicPhone:"10 முதல் 15 இலக்கங்கள் கொண்ட எண்ணை உள்ளிடுங்கள்.",uploadToast:"மருத்துவமனை நினைவூட்டல்கள் அமைக்கப்பட்டன.",medicalHelp:"உடல்நலக் கேள்விகளுக்கு மருத்துவமனையைத் தொடர்புகொள்ளுங்கள்."
    },
    "hi-IN": {
      setupEyebrow:"आवाज़ सेटअप",welcome:"CareVoice में आपका स्वागत है",choosePrompt:"आप किस भाषा में बोलना और सुनना चाहेंगे?",chooseLanguage:"अपनी भाषा चुनें",continue:"आगे बढ़ें",languageNote:"यह भाषा ऐप, चैट और बोले गए रिमाइंडर में इस्तेमाल होगी। आप इसे बाद में बदल सकते हैं।",tagline:"क्लिनिक अपॉइंटमेंट रिमाइंडर",patientView:"मरीज दृश्य",clinicView:"क्लिनिक कर्मचारी दृश्य",enableAlarm:"अलार्म की आवाज़ चालू करें",introEyebrow:"आवाज़ से स्वास्थ्य सहायता",introTitle:"अपॉइंटमेंट समय पर सुनें।",introCopy:"क्लिनिक अपॉइंटमेंट अपलोड करता है। मरीज जानकारी सुनकर अलार्म की पुष्टि करता है।",localTime:"स्थानीय समय",loadingDate:"तारीख लोड हो रही है…",chooseView:"दृश्य चुनें",patient:"मरीज",clinicStaff:"क्लिनिक कर्मचारी",myAppointments:"मेरे क्लिनिक अपॉइंटमेंट",phoneSearchHelp:"रिमाइंडर खोजने के लिए क्लिनिक वाला फोन नंबर डालें।",phoneNumber:"फोन नंबर",phoneExample:"जैसे 9876543210",findAppointments:"अपॉइंटमेंट खोजें",patientNotice:"अलार्म की आवाज़ चालू करें पर एक बार दबाएँ। पेज खुला रहने पर अलार्म बजेगा और 10 मिनट तक जानकारी बोलेगा।",appointmentsFromClinic:"क्लिनिक के अपॉइंटमेंट",clinicContact:"क्लिनिक संपर्क",clinicContactHelp:"अपॉइंटमेंट के बारे में सवाल है? क्लिनिक को कॉल करें।",appointmentTimeHeading:"अपॉइंटमेंट के समय क्या होगा",alarmSpeaks:"अलार्म बजेगा और जानकारी बोलेगा",alarmReadsDetails:"यह समय और साथ लाने वाली चीज़ें बताएगा।",listenAcknowledge:"सुनें, फिर पुष्टि करें",tapHeard:"अलार्म रोकने के लिए “मैंने सुन लिया” दबाएँ।",noResponseTen:"10 मिनट में जवाब नहीं",clinicFollowupNote:"क्लिनिक डैशबोर्ड फॉलो-अप के लिए दिखाएगा।",prototypeNote:"प्रोटोटाइप जानकारी",openPageNote:"यह डेमो पेज खुला होने पर ही बजता है। ऐप बंद होने पर रिमाइंडर के लिए सुरक्षित सर्वर और कॉल सेवा चाहिए।",uploadList:"अपॉइंटमेंट सूची अपलोड करें",uploadHelp:"हर सही CSV पंक्ति से CareVoice रिमाइंडर बनाता है।",requiredColumns:"ज़रूरी कॉलम:",dateFormatHelp:"तारीख YYYY-MM-DD और समय 24-hour HH:MM रखें। पुष्टि से पहले जाँचें।",downloadCsv:"नमूना CSV डाउनलोड करें",chooseCsv:"अपॉइंटमेंट CSV चुनें",uploadClinicList:"क्लिनिक सूची अपलोड करें",confirmSchedule:"पुष्टि करें और रिमाइंडर बनाएँ",clinicPhoneQuestions:"मरीज के सवालों के लिए क्लिनिक फोन",clinicPhoneHelp:"मरीज अपॉइंटमेंट जानकारी पूछने के लिए इस नंबर पर कॉल कर सकते हैं।",clinicPhoneLabel:"क्लिनिक संपर्क नंबर",clinicPhonePlaceholder:"क्लिनिक नंबर डालें",clinicPhoneHint:"इस डेमो में मरीज कॉल लिंक देखेंगे।",saveClinicPhone:"क्लिनिक नंबर सेव करें",followupAlerts:"क्लिनिक फॉलो-अप अलर्ट",followupHelp:"10 मिनट में पुष्टि न करने वाले मरीज यहाँ दिखेंगे।",clinicOwns:"अपॉइंटमेंट क्लिनिक का है",clinicOwnsHelp:"जानकारी जाँचकर अपलोड करें। मरीज की पुष्टि क्लिनिक रिमाइंडर से जुड़ती है।",demoFooter:"डेमो डेटा इसी ब्राउज़र में रहता है। काल्पनिक जानकारी इस्तेमाल करें।",carevoiceHelp:"CareVoice सहायता",applicationHelp:"ऐप सहायता",askCareVoice:"CareVoice से पूछें",assistantLanguage:"सहायक भाषा",suggestedQuestions:"सुझाए गए सवाल",askHowTo:"CareVoice चलाने के बारे में पूछें",helpInputPlaceholder:"आपका सवाल यहाँ दिखेगा",ask:"पूछें",alarmActive:"क्लिनिक रिमाइंडर • अलार्म चालू",appointmentReminder:"आपका अपॉइंटमेंट रिमाइंडर",ringingTen:"10:00 तक बजेगा",acknowledgeStop:"रिमाइंडर सुन लिया — अलार्म रोकें",listenThenTap:"जानकारी सुनें, फिर पुष्टि का बटन दबाएँ।",close:"सहायता बंद करें",helpAria:"CareVoice ऐप सहायता",appointment:"अपॉइंटमेंट",appointments:"अपॉइंटमेंट",scheduled:"तय है",acknowledged:"पुष्टि हुई",missed:"जवाब नहीं",contacted:"क्लिनिक ने संपर्क किया",ringing:"अलार्म बज रहा है",hearDetails:"जानकारी सुनें",bring:"साथ लाएँ",callClinic:"क्लिनिक को कॉल करें",clinicNumberMissing:"क्लिनिक ने अभी नंबर नहीं जोड़ा है।",emptyPatientPhone:"अपॉइंटमेंट खोजने के लिए अपना फोन नंबर डालें।",emptyPatientAppointments:"इस नंबर के लिए कोई रिमाइंडर नहीं मिला।",emptyFollowup:"अभी किसी मरीज से फॉलो-अप की ज़रूरत नहीं।",voiceAlarmReady:"वॉइस अलार्म तैयार है। क्लिनिक अपॉइंटमेंट पर बजेगा।",alarmEnabledToast:"इस ब्राउज़र में अलार्म चालू है।",clinicNotifiedToast:"क्लिनिक को आपकी पुष्टि की जानकारी दी गई।",missedToast:"पुष्टि नहीं मिली। क्लिनिक दृश्य में फॉलो-अप है।",followupDone:"क्लिनिक फॉलो-अप पूरा हुआ।",alarmEnds:"अलार्म बंद होने में",reminderHeader:"क्लिनिक रिमाइंडर",appointmentOn:"आपका अपॉइंटमेंट है",bringPlease:"कृपया साथ लाएँ",tapAcknowledge:"सुनने के बाद पुष्टि बटन दबाएँ।",thankYou:"धन्यवाद। क्लिनिक रिमाइंडर की पुष्टि हो गई।",noResponseFrom:"से जवाब नहीं आया:",pleaseCall:"कॉल करें",followupTitle:"CareVoice: क्लिनिक फॉलो-अप ज़रूरी",followupBody:"रिमाइंडर सुनें और CareVoice में लौटकर पुष्टि करें।",notificationTitle:"क्लिनिक अपॉइंटमेंट रिमाइंडर",notificationBody:"रिमाइंडर सुनें और CareVoice में लौटकर पुष्टि करें।",uploadReading:"अपॉइंटमेंट पंक्तियाँ पढ़ी जा रही हैं…",uploadReadError:"फ़ाइल नहीं पढ़ी जा सकी। CSV सूची चुनें।",uploadEmptyError:"कोई अपॉइंटमेंट पंक्ति नहीं मिली। CSV जाँचें।",uploadScheduled:"अपॉइंटमेंट रिमाइंडर तय हुआ।",uploadScheduledPlural:"अपॉइंटमेंट रिमाइंडर तय हुए।",duplicatesSkipped:"डुप्लिकेट पंक्तियाँ हटाई गईं।",savedClinicPhoneToast:"क्लिनिक नंबर मरीजों के लिए सेव हुआ।",badClinicPhone:"10 से 15 अंकों का नंबर डालें।",uploadToast:"क्लिनिक रिमाइंडर तय हुए।",medicalHelp:"स्वास्थ्य सवालों के लिए अपने क्लिनिक से संपर्क करें।"
    },
    "te-IN": {
      setupEyebrow:"వాయిస్ సెటప్",welcome:"CareVoice‌కు స్వాగతం",choosePrompt:"మీరు ఏ భాషలో మాట్లాడి వినాలనుకుంటున్నారు?",chooseLanguage:"మీ భాషను ఎంచుకోండి",continue:"కొనసాగించండి",languageNote:"ఈ ఎంపిక యాప్, చాట్, వాయిస్ రిమైండర్‌లలో ఉపయోగించబడుతుంది. తర్వాత మార్చవచ్చు.",tagline:"క్లినిక్ అపాయింట్‌మెంట్ రిమైండర్లు",patientView:"రోగి వీక్షణ",clinicView:"క్లినిక్ సిబ్బంది వీక్షణ",enableAlarm:"అలారం శబ్దాన్ని ప్రారంభించండి",introEyebrow:"వాయిస్ ఆరోగ్య సహాయం",introTitle:"అపాయింట్‌మెంట్‌ను సమయానికి వినండి.",introCopy:"క్లినిక్ అపాయింట్‌మెంట్‌లను అప్‌లోడ్ చేస్తుంది. రోగి వివరాలు విని అలారాన్ని నిర్ధారిస్తారు.",localTime:"స్థానిక సమయం",loadingDate:"తేదీ లోడ్ అవుతోంది…",chooseView:"వీక్షణ ఎంచుకోండి",patient:"రోగి",clinicStaff:"క్లినిక్ సిబ్బంది",myAppointments:"నా క్లినిక్ అపాయింట్‌మెంట్‌లు",phoneSearchHelp:"రిమైండర్‌ల కోసం క్లినిక్ ఉపయోగించిన ఫోన్ నంబర్ నమోదు చేయండి.",phoneNumber:"ఫోన్ నంబర్",phoneExample:"ఉదా. 9876543210",findAppointments:"అపాయింట్‌మెంట్‌లు కనుగొనండి",patientNotice:"అలారం శబ్దాన్ని ప్రారంభించండి నొక్కండి. పేజీ తెరిచి ఉన్నప్పుడు అలారం మోగి 10 నిమిషాల వరకు వివరాలు చెబుతుంది.",appointmentsFromClinic:"మీ క్లినిక్ అపాయింట్‌మెంట్‌లు",clinicContact:"క్లినిక్ సంప్రదింపు",clinicContactHelp:"అపాయింట్‌మెంట్ గురించి ప్రశ్న ఉందా? క్లినిక్‌కు కాల్ చేయండి.",appointmentTimeHeading:"అపాయింట్‌మెంట్ సమయంలో ఏమవుతుంది",alarmSpeaks:"అలారం మోగి మాట్లాడుతుంది",alarmReadsDetails:"సమయం, తీసుకురావాల్సినవి చెబుతుంది.",listenAcknowledge:"విని నిర్ధారించండి",tapHeard:"అలారం ఆపడానికి “విన్నాను” నొక్కండి.",noResponseTen:"10 నిమిషాల్లో స్పందన లేదు",clinicFollowupNote:"క్లినిక్ ఫాలో-అప్ కోసం అపాయింట్‌మెంట్‌ను చూపిస్తుంది.",prototypeNote:"ప్రోటోటైప్ సమాచారం",openPageNote:"ఈ డెమో పేజీ తెరిచి ఉన్నప్పుడే మోగుతుంది. యాప్ మూసినప్పుడు రిమైండర్‌కు సురక్షిత సర్వర్, కాల్ సేవ అవసరం.",uploadList:"అపాయింట్‌మెంట్ జాబితా అప్‌లోడ్",uploadHelp:"చెల్లుబాటు అయ్యే CSV వరుసలతో CareVoice రిమైండర్‌లను సృష్టిస్తుంది.",requiredColumns:"అవసరమైన కాలమ్‌లు:",dateFormatHelp:"తేదీ YYYY-MM-DD, సమయం 24 గంటల HH:MMలో ఇవ్వండి. నిర్ధారించే ముందు చూడండి.",downloadCsv:"నమూనా CSV డౌన్‌లోడ్",chooseCsv:"అపాయింట్‌మెంట్ CSV ఎంచుకోండి",uploadClinicList:"క్లినిక్ అపాయింట్‌మెంట్ జాబితా అప్‌లోడ్",confirmSchedule:"నిర్ధారించి రిమైండర్‌లు షెడ్యూల్ చేయండి",clinicPhoneQuestions:"రోగి ప్రశ్నల కోసం క్లినిక్ ఫోన్",clinicPhoneHelp:"వివరాలు అడగడానికి రోగులు ఈ నంబర్‌కు కాల్ చేయవచ్చు.",clinicPhoneLabel:"క్లినిక్ ఫోన్ నంబర్",clinicPhonePlaceholder:"క్లినిక్ నంబర్ నమోదు చేయండి",clinicPhoneHint:"ఈ డెమోలో రోగులకు కాల్ లింక్ కనిపిస్తుంది.",saveClinicPhone:"క్లినిక్ నంబర్ సేవ్",followupAlerts:"క్లినిక్ ఫాలో-అప్ హెచ్చరికలు",followupHelp:"10 నిమిషాల అలారం తర్వాత నిర్ధారించని రోగులు ఇక్కడ కనిపిస్తారు.",clinicOwns:"అపాయింట్‌మెంట్ క్లినిక్‌ది",clinicOwnsHelp:"వివరాలు పరిశీలించి అప్‌లోడ్ చేయండి. రోగి నిర్ధారణ క్లినిక్ రిమైండర్‌కు జత అవుతుంది.",demoFooter:"డెమో డేటా ఈ బ్రౌజర్‌లోనే ఉంటుంది. కల్పిత వివరాలు వాడండి.",carevoiceHelp:"CareVoice సహాయం",applicationHelp:"యాప్ సహాయం",askCareVoice:"CareVoice‌ను అడగండి",assistantLanguage:"సహాయక భాష",suggestedQuestions:"సూచించిన ప్రశ్నలు",askHowTo:"CareVoice ఎలా వాడాలో అడగండి",helpInputPlaceholder:"మీ ప్రశ్న ఇక్కడ కనిపిస్తుంది",ask:"అడగండి",alarmActive:"క్లినిక్ రిమైండర్ • అలారం మోగుతోంది",appointmentReminder:"మీ అపాయింట్‌మెంట్ రిమైండర్",ringingTen:"10:00 వరకు మోగుతుంది",acknowledgeStop:"రిమైండర్ విన్నాను — అలారం ఆపు",listenThenTap:"వివరాలు విని నిర్ధారణ బటన్ నొక్కండి.",close:"సహాయం మూసివేయి",helpAria:"CareVoice యాప్ సహాయం",appointment:"అపాయింట్‌మెంట్",appointments:"అపాయింట్‌మెంట్‌లు",scheduled:"షెడ్యూల్ అయింది",acknowledged:"నిర్ధారించారు",missed:"స్పందన లేదు",contacted:"క్లినిక్ సంప్రదించింది",ringing:"అలారం మోగుతోంది",hearDetails:"వివరాలు వినండి",bring:"తీసుకురావాల్సినవి",callClinic:"క్లినిక్‌కు కాల్",clinicNumberMissing:"క్లినిక్ నంబర్ ఇంకా జోడించలేదు.",emptyPatientPhone:"అపాయింట్‌మెంట్‌ల కోసం మీ ఫోన్ నంబర్ నమోదు చేయండి.",emptyPatientAppointments:"ఈ నంబర్‌కు రిమైండర్‌లు లేవు.",emptyFollowup:"ప్రస్తుతం ఫాలో-అప్ అవసరం లేదు.",voiceAlarmReady:"వాయిస్ అలారం సిద్ధంగా ఉంది. అపాయింట్‌మెంట్ సమయానికి మోగుతుంది.",alarmEnabledToast:"ఈ బ్రౌజర్‌లో అలారం ప్రారంభమైంది.",clinicNotifiedToast:"మీరు విన్నట్లు క్లినిక్‌కు తెలియజేశాం.",missedToast:"నిర్ధారణ లేదు. క్లినిక్ వీక్షణలో ఫాలో-అప్ ఉంది.",followupDone:"ఫాలో-అప్ పూర్తయింది.",alarmEnds:"అలారం ముగియడానికి",reminderHeader:"క్లినిక్ రిమైండర్",appointmentOn:"మీ అపాయింట్‌మెంట్",bringPlease:"దయచేసి తీసుకురండి",tapAcknowledge:"విన్న తర్వాత నిర్ధారణ బటన్ నొక్కండి.",thankYou:"ధన్యవాదాలు. రిమైండర్ నిర్ధారించబడింది.",noResponseFrom:"నుండి స్పందన లేదు",pleaseCall:"కాల్ చేయండి",followupTitle:"CareVoice: క్లినిక్ ఫాలో-అప్ అవసరం",followupBody:"రిమైండర్ విని CareVoice‌కు తిరిగి వచ్చి నిర్ధారించండి.",notificationTitle:"క్లినిక్ అపాయింట్‌మెంట్ రిమైండర్",notificationBody:"రిమైండర్ విని CareVoice‌కు తిరిగి వచ్చి నిర్ధారించండి.",uploadReading:"అపాయింట్‌మెంట్ వరుసలు చదువుతున్నాం…",uploadReadError:"ఫైల్ చదవలేకపోయాం. CSV ఎంచుకోండి.",uploadEmptyError:"అపాయింట్‌మెంట్ వరుసలు లేవు. CSV తనిఖీ చేయండి.",uploadScheduled:"అపాయింట్‌మెంట్ రిమైండర్ షెడ్యూల్ అయింది.",uploadScheduledPlural:"అపాయింట్‌మెంట్ రిమైండర్‌లు షెడ్యూల్ అయ్యాయి.",duplicatesSkipped:"నకిలీ వరుసలు దాటవేయబడ్డాయి.",savedClinicPhoneToast:"క్లినిక్ నంబర్ రోగుల కోసం సేవ్ అయింది.",badClinicPhone:"10 నుండి 15 అంకెల నంబర్ ఇవ్వండి.",uploadToast:"క్లినిక్ రిమైండర్‌లు షెడ్యూల్ అయ్యాయి.",medicalHelp:"ఆరోగ్య ప్రశ్నల కోసం క్లినిక్‌ను సంప్రదించండి."
    },
    "kn-IN": {
      setupEyebrow:"ಧ್ವನಿ ಸೆಟಪ್",welcome:"CareVoice ಗೆ ಸ್ವಾಗತ",choosePrompt:"ನೀವು ಯಾವ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ ಕೇಳಲು ಬಯಸುತ್ತೀರಿ?",chooseLanguage:"ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",continue:"ಮುಂದುವರಿಸಿ",languageNote:"ಈ ಆಯ್ಕೆ ಆ್ಯಪ್, ಚಾಟ್ ಮತ್ತು ಧ್ವನಿ ಜ್ಞಾಪನೆಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ. ನಂತರ ಬದಲಾಯಿಸಬಹುದು.",tagline:"ಕ್ಲಿನಿಕ್ ಭೇಟಿಯ ಜ್ಞಾಪನೆಗಳು",patientView:"ರೋಗಿ ವೀಕ್ಷಣೆ",clinicView:"ಕ್ಲಿನಿಕ್ ಸಿಬ್ಬಂದಿ ವೀಕ್ಷಣೆ",enableAlarm:"ಅಲಾರಂ ಧ್ವನಿ ಸಕ್ರಿಯಗೊಳಿಸಿ",introEyebrow:"ಧ್ವನಿ ಆರೋಗ್ಯ ಸಹಾಯ",introTitle:"ಭೇಟಿಯನ್ನು ಸಮಯಕ್ಕೆ ಕೇಳಿ.",introCopy:"ಕ್ಲಿನಿಕ್ ಭೇಟಿಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡುತ್ತದೆ. ರೋಗಿ ವಿವರಗಳನ್ನು ಕೇಳಿ ಅಲಾರಂ ದೃಢೀಕರಿಸುತ್ತಾರೆ.",localTime:"ಸ್ಥಳೀಯ ಸಮಯ",loadingDate:"ದಿನಾಂಕ ಲೋಡ್ ಆಗುತ್ತಿದೆ…",chooseView:"ವೀಕ್ಷಣೆ ಆಯ್ಕೆಮಾಡಿ",patient:"ರೋಗಿ",clinicStaff:"ಕ್ಲಿನಿಕ್ ಸಿಬ್ಬಂದಿ",myAppointments:"ನನ್ನ ಕ್ಲಿನಿಕ್ ಭೇಟಿಗಳು",phoneSearchHelp:"ಜ್ಞಾಪನೆಗಳನ್ನು ಹುಡುಕಲು ಕ್ಲಿನಿಕ್ ಬಳಸಿದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.",phoneNumber:"ಫೋನ್ ಸಂಖ್ಯೆ",phoneExample:"ಉದಾ. 9876543210",findAppointments:"ಭೇಟಿಗಳನ್ನು ಹುಡುಕಿ",patientNotice:"ಅಲಾರಂ ಧ್ವನಿ ಸಕ್ರಿಯಗೊಳಿಸಿ ಒಮ್ಮೆ ಒತ್ತಿ. ಪುಟ ತೆರೆದಿರುವಾಗ ಅಲಾರಂ 10 ನಿಮಿಷಗಳವರೆಗೆ ಮೊಳಗಿ ವಿವರ ಹೇಳುತ್ತದೆ.",appointmentsFromClinic:"ನಿಮ್ಮ ಕ್ಲಿನಿಕ್ ಭೇಟಿಗಳು",clinicContact:"ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕ",clinicContactHelp:"ಭೇಟಿ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಯಿದೆಯೇ? ಕ್ಲಿನಿಕ್‌ಗೆ ಕರೆ ಮಾಡಿ.",appointmentTimeHeading:"ಭೇಟಿ ಸಮಯದಲ್ಲಿ ಏನಾಗುತ್ತದೆ",alarmSpeaks:"ಅಲಾರಂ ಮೊಳಗಿ ವಿವರ ಹೇಳುತ್ತದೆ",alarmReadsDetails:"ಸಮಯ ಮತ್ತು ತರಬೇಕಾದ ವಸ್ತುಗಳನ್ನು ಹೇಳುತ್ತದೆ.",listenAcknowledge:"ಕೇಳಿ ದೃಢೀಕರಿಸಿ",tapHeard:"ಅಲಾರಂ ನಿಲ್ಲಿಸಲು “ಕೇಳಿದೆ” ಒತ್ತಿ.",noResponseTen:"10 ನಿಮಿಷಗಳಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ",clinicFollowupNote:"ಕ್ಲಿನಿಕ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಫಾಲೋ-ಅಪ್ ತೋರಿಸುತ್ತದೆ.",prototypeNote:"ಮಾದರಿ ಮಾಹಿತಿ",openPageNote:"ಈ ಮಾದರಿ ಪುಟ ತೆರೆದಿರುವಾಗ ಮಾತ್ರ ಮೊಳಗುತ್ತದೆ. ಆ್ಯಪ್ ಮುಚ್ಚಿದ್ದರೂ ಜ್ಞಾಪನೆಗೆ ಸುರಕ್ಷಿತ ಸರ್ವರ್ ಮತ್ತು ಕರೆ ಸೇವೆ ಬೇಕು.",uploadList:"ಭೇಟಿ ಪಟ್ಟಿಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",uploadHelp:"ಸರಿಯಾದ CSV ಸಾಲುಗಳಿಂದ CareVoice ಜ್ಞಾಪನೆಗಳನ್ನು ರಚಿಸುತ್ತದೆ.",requiredColumns:"ಬೇಕಾದ ಕಾಲಮ್‌ಗಳು:",dateFormatHelp:"ದಿನಾಂಕ YYYY-MM-DD ಮತ್ತು ಸಮಯ 24-ಗಂಟೆಯ HH:MM ರೂಪದಲ್ಲಿರಲಿ. ದೃಢೀಕರಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",downloadCsv:"ಮಾದರಿ CSV ಡೌನ್‌ಲೋಡ್",chooseCsv:"ಭೇಟಿ CSV ಆಯ್ಕೆಮಾಡಿ",uploadClinicList:"ಕ್ಲಿನಿಕ್ ಭೇಟಿ ಪಟ್ಟಿ ಅಪ್‌ಲೋಡ್",confirmSchedule:"ದೃಢೀಕರಿಸಿ ಜ್ಞಾಪನೆಗಳನ್ನು ನಿಗದಿಪಡಿಸಿ",clinicPhoneQuestions:"ರೋಗಿ ಪ್ರಶ್ನೆಗಳಿಗೆ ಕ್ಲಿನಿಕ್ ಫೋನ್",clinicPhoneHelp:"ವಿವರ ತಿಳಿಯಲು ರೋಗಿಗಳು ಈ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಬಹುದು.",clinicPhoneLabel:"ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ",clinicPhonePlaceholder:"ಕ್ಲಿನಿಕ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",clinicPhoneHint:"ಈ ಮಾದರಿಯಲ್ಲಿ ರೋಗಿಗಳಿಗೆ ಕರೆ ಲಿಂಕ್ ಕಾಣುತ್ತದೆ.",saveClinicPhone:"ಕ್ಲಿನಿಕ್ ಸಂಖ್ಯೆ ಉಳಿಸಿ",followupAlerts:"ಕ್ಲಿನಿಕ್ ಫಾಲೋ-ಅಪ್ ಎಚ್ಚರಿಕೆಗಳು",followupHelp:"10 ನಿಮಿಷದ ಅಲಾರಂ ನಂತರ ದೃಢೀಕರಿಸದ ರೋಗಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತಾರೆ.",clinicOwns:"ಭೇಟಿ ಕ್ಲಿನಿಕ್‌ಗೆ ಸೇರಿದೆ",clinicOwnsHelp:"ವಿವರ ಪರಿಶೀಲಿಸಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ರೋಗಿ ದೃಢೀಕರಣ ಕ್ಲಿನಿಕ್ ಜ್ಞಾಪನೆಗೆ ಸೇರುತ್ತದೆ.",demoFooter:"ಮಾದರಿ ಮಾಹಿತಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ. ಕಲ್ಪಿತ ವಿವರ ಬಳಸಿ.",carevoiceHelp:"CareVoice ಸಹಾಯ",applicationHelp:"ಆ್ಯಪ್ ಸಹಾಯ",askCareVoice:"CareVoice ಕೇಳಿ",assistantLanguage:"ಸಹಾಯಕ ಭಾಷೆ",suggestedQuestions:"ಸೂಚಿಸಿದ ಪ್ರಶ್ನೆಗಳು",askHowTo:"CareVoice ಬಳಕೆ ಬಗ್ಗೆ ಕೇಳಿ",helpInputPlaceholder:"ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲಿ ಕಾಣುತ್ತದೆ",ask:"ಕೇಳಿ",alarmActive:"ಕ್ಲಿನಿಕ್ ಜ್ಞಾಪನೆ • ಅಲಾರಂ ಸಕ್ರಿಯ",appointmentReminder:"ನಿಮ್ಮ ಭೇಟಿ ಜ್ಞಾಪನೆ",ringingTen:"10:00 ನಿಮಿಷಗಳವರೆಗೆ ಮೊಳಗುತ್ತದೆ",acknowledgeStop:"ಜ್ಞಾಪನೆ ಕೇಳಿದೆ — ಅಲಾರಂ ನಿಲ್ಲಿಸಿ",listenThenTap:"ವಿವರ ಕೇಳಿ ದೃಢೀಕರಣ ಬಟನ್ ಒತ್ತಿ.",close:"ಸಹಾಯ ಮುಚ್ಚಿ",helpAria:"CareVoice ಆ್ಯಪ್ ಸಹಾಯ",appointment:"ಭೇಟಿ",appointments:"ಭೇಟಿಗಳು",scheduled:"ನಿಗದಿಯಾಗಿದೆ",acknowledged:"ದೃಢೀಕರಿಸಲಾಗಿದೆ",missed:"ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ",contacted:"ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕಿಸಿದೆ",ringing:"ಅಲಾರಂ ಮೊಳಗುತ್ತಿದೆ",hearDetails:"ವಿವರ ಕೇಳಿ",bring:"ತರಬೇಕಾದವು",callClinic:"ಕ್ಲಿನಿಕ್‌ಗೆ ಕರೆ",clinicNumberMissing:"ಕ್ಲಿನಿಕ್ ಸಂಖ್ಯೆ ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ.",emptyPatientPhone:"ಭೇಟಿ ಹುಡುಕಲು ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",emptyPatientAppointments:"ಈ ಸಂಖ್ಯೆಗೆ ಜ್ಞಾಪನೆ ಇಲ್ಲ.",emptyFollowup:"ಈಗ ಫಾಲೋ-ಅಪ್ ಅಗತ್ಯವಿಲ್ಲ.",voiceAlarmReady:"ಧ್ವನಿ ಅಲಾರಂ ಸಿದ್ಧವಾಗಿದೆ. ಭೇಟಿ ಸಮಯಕ್ಕೆ ಮೊಳಗುತ್ತದೆ.",alarmEnabledToast:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಅಲಾರಂ ಸಕ್ರಿಯವಾಗಿದೆ.",clinicNotifiedToast:"ನೀವು ಕೇಳಿದುದನ್ನು ಕ್ಲಿನಿಕ್‌ಗೆ ತಿಳಿಸಲಾಗಿದೆ.",missedToast:"ದೃಢೀಕರಣ ಇಲ್ಲ. ಕ್ಲಿನಿಕ್ ವೀಕ್ಷಣೆಯಲ್ಲಿ ಫಾಲೋ-ಅಪ್ ಇದೆ.",followupDone:"ಕ್ಲಿನಿಕ್ ಫಾಲೋ-ಅಪ್ ಪೂರ್ಣವಾಗಿದೆ.",alarmEnds:"ಅಲಾರಂ ಮುಗಿಯಲು",reminderHeader:"ಕ್ಲಿನಿಕ್ ಜ್ಞಾಪನೆ",appointmentOn:"ನಿಮ್ಮ ಭೇಟಿ",bringPlease:"ದಯವಿಟ್ಟು ತನ್ನಿ",tapAcknowledge:"ಕೇಳಿದ ನಂತರ ದೃಢೀಕರಣ ಒತ್ತಿ.",thankYou:"ಧನ್ಯವಾದಗಳು. ಜ್ಞಾಪನೆ ದೃಢೀಕರಿಸಲಾಗಿದೆ.",noResponseFrom:"ಇವರಿಂದ ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ:",pleaseCall:"ಕರೆ ಮಾಡಿ",followupTitle:"CareVoice: ಕ್ಲಿನಿಕ್ ಫಾಲೋ-ಅಪ್ ಬೇಕು",followupBody:"ಜ್ಞಾಪನೆ ಕೇಳಿ CareVoice‌ಗೆ ಮರಳಿ ದೃಢೀಕರಿಸಿ.",notificationTitle:"ಕ್ಲಿನಿಕ್ ಭೇಟಿ ಜ್ಞಾಪನೆ",notificationBody:"ಜ್ಞಾಪನೆ ಕೇಳಿ CareVoice‌ಗೆ ಮರಳಿ ದೃಢೀಕರಿಸಿ.",uploadReading:"ಭೇಟಿ ಸಾಲುಗಳನ್ನು ಓದುತ್ತಿದೆ…",uploadReadError:"ಫೈಲ್ ಓದಲಾಗಲಿಲ್ಲ. CSV ಆಯ್ಕೆಮಾಡಿ.",uploadEmptyError:"ಭೇಟಿ ಸಾಲುಗಳಿಲ್ಲ. CSV ಪರಿಶೀಲಿಸಿ.",uploadScheduled:"ಭೇಟಿ ಜ್ಞಾಪನೆ ನಿಗದಿಯಾಗಿದೆ.",uploadScheduledPlural:"ಭೇಟಿ ಜ್ಞಾಪನೆಗಳು ನಿಗದಿಯಾಗಿವೆ.",duplicatesSkipped:"ನಕಲಿ ಸಾಲುಗಳನ್ನು ಬಿಡಲಾಗಿದೆ.",savedClinicPhoneToast:"ಕ್ಲಿನಿಕ್ ಸಂಖ್ಯೆ ರೋಗಿಗಳಿಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ.",badClinicPhone:"10ರಿಂದ 15 ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",uploadToast:"ಕ್ಲಿನಿಕ್ ಜ್ಞಾಪನೆಗಳು ನಿಗದಿಯಾಗಿವೆ.",medicalHelp:"ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕಿಸಿ."
    },
    "ml-IN": {
      setupEyebrow:"ശബ്ദ ക്രമീകരണം",welcome:"CareVoice-ലേക്ക് സ്വാഗതം",choosePrompt:"ഏത് ഭാഷയിൽ സംസാരിക്കാനും കേൾക്കാനുമാണ് ആഗ്രഹം?",chooseLanguage:"നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",continue:"തുടരുക",languageNote:"ആപ്പിലും ചാറ്റിലും ശബ്ദ ഓർമ്മപ്പെടുത്തലിലും ഈ ഭാഷ ഉപയോഗിക്കും. പിന്നീട് മാറ്റാം.",tagline:"ക്ലിനിക് കൂടിക്കാഴ്ച ഓർമ്മപ്പെടുത്തലുകൾ",patientView:"രോഗിയുടെ കാഴ്ച",clinicView:"ക്ലിനിക് ജീവനക്കാരുടെ കാഴ്ച",enableAlarm:"അലാറം ശബ്ദം ഓണാക്കുക",introEyebrow:"ശബ്ദ ആരോഗ്യ സഹായം",introTitle:"കൂടിക്കാഴ്ച സമയത്ത് കേൾക്കൂ.",introCopy:"ക്ലിനിക് കൂടിക്കാഴ്ചകൾ അപ്‌ലോഡ് ചെയ്യും. രോഗി വിവരങ്ങൾ കേട്ട് അലാറം സ്ഥിരീകരിക്കും.",localTime:"പ്രാദേശിക സമയം",loadingDate:"തീയതി ലോഡ് ചെയ്യുന്നു…",chooseView:"കാഴ്ച തിരഞ്ഞെടുക്കുക",patient:"രോഗി",clinicStaff:"ക്ലിനിക് ജീവനക്കാർ",myAppointments:"എന്റെ ക്ലിനിക് കൂടിക്കാഴ്ചകൾ",phoneSearchHelp:"ഓർമ്മപ്പെടുത്തൽ കണ്ടെത്താൻ ക്ലിനിക് നൽകിയ ഫോൺ നമ്പർ നൽകുക.",phoneNumber:"ഫോൺ നമ്പർ",phoneExample:"ഉദാ. 9876543210",findAppointments:"കൂടിക്കാഴ്ച കണ്ടെത്തുക",patientNotice:"അലാറം ശബ്ദം ഓണാക്കുക ഒരിക്കൽ അമർത്തുക. പേജ് തുറന്നിരിക്കുമ്പോൾ 10 മിനിറ്റ് വരെ അലാറം ശബ്ദിക്കുകയും വിവരങ്ങൾ പറയുകയും ചെയ്യും.",appointmentsFromClinic:"ക്ലിനിക്കിൽ നിന്നുള്ള കൂടിക്കാഴ്ചകൾ",clinicContact:"ക്ലിനിക് ബന്ധപ്പെടുക",clinicContactHelp:"കൂടിക്കാഴ്ചയെക്കുറിച്ച് സംശയമുണ്ടോ? ക്ലിനിക്കിലേക്ക് വിളിക്കുക.",appointmentTimeHeading:"കൂടിക്കാഴ്ച സമയത്ത് എന്ത് സംഭവിക്കും",alarmSpeaks:"അലാറം മുഴങ്ങി വിവരങ്ങൾ പറയും",alarmReadsDetails:"സമയവും കൊണ്ടുവരേണ്ട കാര്യങ്ങളും പറയും.",listenAcknowledge:"കേട്ട് സ്ഥിരീകരിക്കുക",tapHeard:"അലാറം നിർത്താൻ “കേട്ടു” അമർത്തുക.",noResponseTen:"10 മിനിറ്റിനുള്ളിൽ മറുപടിയില്ല",clinicFollowupNote:"ക്ലിനിക് തുടർബന്ധപ്പെടൽ കാണിക്കും.",prototypeNote:"പ്രോട്ടോടൈപ്പ് കുറിപ്പ്",openPageNote:"ഈ ഡെമോ പേജ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ മുഴങ്ങൂ. ആപ്പ് അടച്ചാലും ഓർമ്മപ്പെടുത്താൻ സുരക്ഷിത സെർവറും കോൾ സേവനവും വേണം.",uploadList:"കൂടിക്കാഴ്ച പട്ടിക അപ്‌ലോഡ് ചെയ്യുക",uploadHelp:"ശരിയായ CSV വരികളിൽ നിന്ന് CareVoice ഓർമ്മപ്പെടുത്തൽ സൃഷ്ടിക്കും.",requiredColumns:"ആവശ്യമായ കോളങ്ങൾ:",dateFormatHelp:"തീയതി YYYY-MM-DD, സമയം 24-മണിക്കൂർ HH:MM രൂപത്തിൽ നൽകുക. സ്ഥിരീകരിക്കുന്നതിന് മുമ്പ് പരിശോധിക്കുക.",downloadCsv:"മാതൃക CSV ഡൗൺലോഡ്",chooseCsv:"കൂടിക്കാഴ്ച CSV തിരഞ്ഞെടുക്കുക",uploadClinicList:"ക്ലിനിക് പട്ടിക അപ്‌ലോഡ് ചെയ്യുക",confirmSchedule:"സ്ഥിരീകരിച്ച് ഓർമ്മപ്പെടുത്തൽ ക്രമീകരിക്കുക",clinicPhoneQuestions:"രോഗികളുടെ ചോദ്യങ്ങൾക്ക് ക്ലിനിക് ഫോൺ",clinicPhoneHelp:"വിവരങ്ങൾ ചോദിക്കാൻ രോഗികൾക്ക് ഈ നമ്പറിൽ വിളിക്കാം.",clinicPhoneLabel:"ക്ലിനിക് ബന്ധപ്പെടാനുള്ള നമ്പർ",clinicPhonePlaceholder:"ക്ലിനിക് നമ്പർ നൽകുക",clinicPhoneHint:"ഈ ഡെമോയിൽ വിളിക്കാനുള്ള ലിങ്ക് രോഗികൾ കാണും.",saveClinicPhone:"ക്ലിനിക് നമ്പർ സേവ് ചെയ്യുക",followupAlerts:"ക്ലിനിക് തുടർബന്ധ അറിയിപ്പുകൾ",followupHelp:"10 മിനിറ്റ് അലാറത്തിന് ശേഷവും സ്ഥിരീകരിക്കാത്തവർ ഇവിടെ കാണും.",clinicOwns:"കൂടിക്കാഴ്ച ക്ലിനിക്കിന്റെതാണ്",clinicOwnsHelp:"വിവരങ്ങൾ പരിശോധിച്ച് അപ്‌ലോഡ് ചെയ്യുക. രോഗിയുടെ സ്ഥിരീകരണം ക്ലിനിക് ഓർമ്മപ്പെടുത്തലിൽ രേഖപ്പെടുത്തും.",demoFooter:"ഡെമോ ഡാറ്റ ഈ ബ്രൗസറിൽ മാത്രം. സാങ്കൽപ്പിക വിവരങ്ങൾ ഉപയോഗിക്കുക.",carevoiceHelp:"CareVoice സഹായം",applicationHelp:"ആപ്പ് സഹായം",askCareVoice:"CareVoice-നോട് ചോദിക്കുക",assistantLanguage:"സഹായി ഭാഷ",suggestedQuestions:"ചോദ്യ നിർദ്ദേശങ്ങൾ",askHowTo:"CareVoice ഉപയോഗം ചോദിക്കുക",helpInputPlaceholder:"നിങ്ങളുടെ ചോദ്യം ഇവിടെ കാണും",ask:"ചോദിക്കുക",alarmActive:"ക്ലിനിക് ഓർമ്മപ്പെടുത്തൽ • അലാറം പ്രവർത്തിക്കുന്നു",appointmentReminder:"നിങ്ങളുടെ കൂടിക്കാഴ്ച ഓർമ്മപ്പെടുത്തൽ",ringingTen:"10:00 വരെ മുഴങ്ങും",acknowledgeStop:"ഓർമ്മപ്പെടുത്തൽ കേട്ടു — അലാറം നിർത്തുക",listenThenTap:"വിവരങ്ങൾ കേട്ട് സ്ഥിരീകരണ ബട്ടൺ അമർത്തുക.",close:"സഹായം അടയ്ക്കുക",helpAria:"CareVoice ആപ്പ് സഹായം",appointment:"കൂടിക്കാഴ്ച",appointments:"കൂടിക്കാഴ്ചകൾ",scheduled:"ക്രമീകരിച്ചു",acknowledged:"സ്ഥിരീകരിച്ചു",missed:"മറുപടിയില്ല",contacted:"ക്ലിനിക് ബന്ധപ്പെട്ടു",ringing:"അലാറം മുഴങ്ങുന്നു",hearDetails:"വിവരങ്ങൾ കേൾക്കുക",bring:"കൊണ്ടുവരേണ്ടത്",callClinic:"ക്ലിനിക്കിലേക്ക് വിളിക്കുക",clinicNumberMissing:"ക്ലിനിക് നമ്പർ ചേർത്തിട്ടില്ല.",emptyPatientPhone:"കൂടിക്കാഴ്ച കണ്ടെത്താൻ ഫോൺ നമ്പർ നൽകുക.",emptyPatientAppointments:"ഈ നമ്പറിന് ഓർമ്മപ്പെടുത്തൽ ഇല്ല.",emptyFollowup:"ഇപ്പോൾ തുടർബന്ധം ആവശ്യമില്ല.",voiceAlarmReady:"ശബ്ദ അലാറം തയ്യാറാണ്. കൂടിക്കാഴ്ച സമയത്ത് മുഴങ്ങും.",alarmEnabledToast:"ഈ ബ്രൗസറിൽ അലാറം ഓണാക്കി.",clinicNotifiedToast:"കേട്ടതായി ക്ലിനിക്കിനെ അറിയിച്ചു.",missedToast:"സ്ഥിരീകരണമില്ല. ക്ലിനിക് കാഴ്ചയിൽ തുടർബന്ധം കാണാം.",followupDone:"ക്ലിനിക് തുടർബന്ധം പൂർത്തിയായി.",alarmEnds:"അലാറം അവസാനിക്കാൻ",reminderHeader:"ക്ലിനിക് ഓർമ്മപ്പെടുത്തൽ",appointmentOn:"നിങ്ങളുടെ കൂടിക്കാഴ്ച",bringPlease:"ദയവായി കൊണ്ടുവരുക",tapAcknowledge:"കേട്ട ശേഷം സ്ഥിരീകരണ ബട്ടൺ അമർത്തുക.",thankYou:"നന്ദി. ക്ലിനിക് ഓർമ്മപ്പെടുത്തൽ സ്ഥിരീകരിച്ചു.",noResponseFrom:"ഇവരിൽ നിന്ന് മറുപടിയില്ല:",pleaseCall:"വിളിക്കുക",followupTitle:"CareVoice: ക്ലിനിക് തുടർബന്ധം വേണം",followupBody:"ഓർമ്മപ്പെടുത്തൽ കേട്ട് CareVoice-ലേക്ക് മടങ്ങി സ്ഥിരീകരിക്കുക.",notificationTitle:"ക്ലിനിക് കൂടിക്കാഴ്ച ഓർമ്മപ്പെടുത്തൽ",notificationBody:"ഓർമ്മപ്പെടുത്തൽ കേട്ട് CareVoice-ലേക്ക് മടങ്ങി സ്ഥിരീകരിക്കുക.",uploadReading:"കൂടിക്കാഴ്ച വരികൾ വായിക്കുന്നു…",uploadReadError:"ഫയൽ വായിക്കാനായില്ല. CSV തിരഞ്ഞെടുക്കുക.",uploadEmptyError:"കൂടിക്കാഴ്ച വരികൾ കണ്ടെത്തിയില്ല. CSV പരിശോധിക്കുക.",uploadScheduled:"ഓർമ്മപ്പെടുത്തൽ ക്രമീകരിച്ചു.",uploadScheduledPlural:"ഓർമ്മപ്പെടുത്തലുകൾ ക്രമീകരിച്ചു.",duplicatesSkipped:"ആവർത്തിച്ച വരികൾ ഒഴിവാക്കി.",savedClinicPhoneToast:"ക്ലിനിക് നമ്പർ രോഗികൾക്കായി സേവ് ചെയ്തു.",badClinicPhone:"10 മുതൽ 15 അക്കമുള്ള നമ്പർ നൽകുക.",uploadToast:"ക്ലിനിക് ഓർമ്മപ്പെടുത്തലുകൾ ക്രമീകരിച്ചു.",medicalHelp:"ആരോഗ്യ ചോദ്യങ്ങൾക്ക് ക്ലിനിക്കുമായി ബന്ധപ്പെടുക."
    },
    "bn-IN": {
      setupEyebrow:"ভয়েস সেটআপ",welcome:"CareVoice-এ স্বাগতম",choosePrompt:"আপনি কোন ভাষায় কথা বলতে ও শুনতে চান?",chooseLanguage:"আপনার ভাষা বেছে নিন",continue:"চালিয়ে যান",languageNote:"অ্যাপ, চ্যাট ও কণ্ঠের রিমাইন্ডারে এই ভাষা ব্যবহার হবে। পরে বদলাতে পারবেন।",tagline:"ক্লিনিক অ্যাপয়েন্টমেন্ট রিমাইন্ডার",patientView:"রোগীর দৃশ্য",clinicView:"ক্লিনিক কর্মীর দৃশ্য",enableAlarm:"অ্যালার্মের শব্দ চালু করুন",introEyebrow:"কণ্ঠে স্বাস্থ্য সহায়তা",introTitle:"সময়ে অ্যাপয়েন্টমেন্ট শুনুন।",introCopy:"ক্লিনিক অ্যাপয়েন্টমেন্ট আপলোড করে। রোগী তথ্য শুনে অ্যালার্ম নিশ্চিত করেন।",localTime:"স্থানীয় সময়",loadingDate:"তারিখ লোড হচ্ছে…",chooseView:"দৃশ্য বেছে নিন",patient:"রোগী",clinicStaff:"ক্লিনিক কর্মী",myAppointments:"আমার ক্লিনিক অ্যাপয়েন্টমেন্ট",phoneSearchHelp:"রিমাইন্ডার খুঁজতে ক্লিনিকের দেওয়া ফোন নম্বর লিখুন।",phoneNumber:"ফোন নম্বর",phoneExample:"যেমন 9876543210",findAppointments:"অ্যাপয়েন্টমেন্ট খুঁজুন",patientNotice:"অ্যালার্ম চালু করুন একবার চাপুন। পেজ খোলা থাকলে 10 মিনিট পর্যন্ত অ্যালার্ম বাজবে ও তথ্য বলবে।",appointmentsFromClinic:"ক্লিনিকের অ্যাপয়েন্টমেন্ট",clinicContact:"ক্লিনিক যোগাযোগ",clinicContactHelp:"অ্যাপয়েন্টমেন্ট নিয়ে প্রশ্ন? ক্লিনিকে কল করুন।",appointmentTimeHeading:"অ্যাপয়েন্টমেন্টের সময় কী হবে",alarmSpeaks:"অ্যালার্ম বাজবে ও তথ্য বলবে",alarmReadsDetails:"সময় এবং সঙ্গে আনার জিনিস জানাবে।",listenAcknowledge:"শুনে নিশ্চিত করুন",tapHeard:"অ্যালার্ম থামাতে “শুনেছি” চাপুন।",noResponseTen:"10 মিনিটে উত্তর নেই",clinicFollowupNote:"ক্লিনিক ড্যাশবোর্ডে ফলো-আপ দেখাবে।",prototypeNote:"প্রোটোটাইপ তথ্য",openPageNote:"এই ডেমো পেজ খোলা থাকলেই বাজে। অ্যাপ বন্ধ থাকলেও রিমাইন্ডারের জন্য নিরাপদ সার্ভার ও কল পরিষেবা দরকার।",uploadList:"অ্যাপয়েন্টমেন্ট তালিকা আপলোড",uploadHelp:"প্রতিটি সঠিক CSV সারি থেকে CareVoice রিমাইন্ডার বানায়।",requiredColumns:"প্রয়োজনীয় কলাম:",dateFormatHelp:"তারিখ YYYY-MM-DD ও সময় 24-ঘণ্টার HH:MM দিন। নিশ্চিত করার আগে দেখে নিন।",downloadCsv:"নমুনা CSV ডাউনলোড",chooseCsv:"অ্যাপয়েন্টমেন্ট CSV বেছে নিন",uploadClinicList:"ক্লিনিক তালিকা আপলোড",confirmSchedule:"নিশ্চিত করে রিমাইন্ডার দিন",clinicPhoneQuestions:"রোগীর প্রশ্নের জন্য ক্লিনিক ফোন",clinicPhoneHelp:"তথ্য জানতে রোগীরা এই নম্বরে কল করতে পারেন।",clinicPhoneLabel:"ক্লিনিক যোগাযোগ নম্বর",clinicPhonePlaceholder:"ক্লিনিক নম্বর লিখুন",clinicPhoneHint:"এই ডেমোতে রোগীরা কল লিংক দেখবেন।",saveClinicPhone:"ক্লিনিক নম্বর সংরক্ষণ",followupAlerts:"ক্লিনিক ফলো-আপ সতর্কতা",followupHelp:"10 মিনিটের অ্যালার্মে নিশ্চিত না করা রোগীরা এখানে দেখা যাবে।",clinicOwns:"অ্যাপয়েন্টমেন্ট ক্লিনিকের",clinicOwnsHelp:"তথ্য দেখে আপলোড করুন। রোগীর নিশ্চিতকরণ ক্লিনিক রিমাইন্ডারে লেখা হবে।",demoFooter:"ডেমো তথ্য এই ব্রাউজারে থাকে। কাল্পনিক তথ্য ব্যবহার করুন।",carevoiceHelp:"CareVoice সহায়তা",applicationHelp:"অ্যাপ সহায়তা",askCareVoice:"CareVoice-কে জিজ্ঞেস করুন",assistantLanguage:"সহায়কের ভাষা",suggestedQuestions:"প্রস্তাবিত প্রশ্ন",askHowTo:"CareVoice ব্যবহার জানতে চান",helpInputPlaceholder:"আপনার প্রশ্ন এখানে দেখা যাবে",ask:"জিজ্ঞেস করুন",alarmActive:"ক্লিনিক রিমাইন্ডার • অ্যালার্ম চালু",appointmentReminder:"আপনার অ্যাপয়েন্টমেন্ট রিমাইন্ডার",ringingTen:"10:00 পর্যন্ত বাজবে",acknowledgeStop:"রিমাইন্ডার শুনেছি — অ্যালার্ম থামান",listenThenTap:"তথ্য শুনে নিশ্চিত করার বোতাম চাপুন।",close:"সহায়তা বন্ধ করুন",helpAria:"CareVoice অ্যাপ সহায়তা",appointment:"অ্যাপয়েন্টমেন্ট",appointments:"অ্যাপয়েন্টমেন্ট",scheduled:"নির্ধারিত",acknowledged:"নিশ্চিত হয়েছে",missed:"উত্তর নেই",contacted:"ক্লিনিক যোগাযোগ করেছে",ringing:"অ্যালার্ম বাজছে",hearDetails:"তথ্য শুনুন",bring:"সঙ্গে আনুন",callClinic:"ক্লিনিকে কল",clinicNumberMissing:"ক্লিনিক নম্বর যোগ করেনি।",emptyPatientPhone:"অ্যাপয়েন্টমেন্ট খুঁজতে ফোন নম্বর লিখুন।",emptyPatientAppointments:"এই নম্বরে কোনো রিমাইন্ডার নেই।",emptyFollowup:"এখন ফলো-আপ দরকার নেই।",voiceAlarmReady:"ভয়েস অ্যালার্ম তৈরি। অ্যাপয়েন্টমেন্টের সময় বাজবে।",alarmEnabledToast:"এই ব্রাউজারে অ্যালার্ম চালু হয়েছে।",clinicNotifiedToast:"আপনি শুনেছেন বলে ক্লিনিককে জানানো হয়েছে।",missedToast:"নিশ্চিত হয়নি। ক্লিনিক দৃশ্যে ফলো-আপ আছে।",followupDone:"ক্লিনিক ফলো-আপ সম্পন্ন।",alarmEnds:"অ্যালার্ম শেষ হতে",reminderHeader:"ক্লিনিক রিমাইন্ডার",appointmentOn:"আপনার অ্যাপয়েন্টমেন্ট",bringPlease:"অনুগ্রহ করে আনুন",tapAcknowledge:"শোনার পর নিশ্চিত করার বোতাম চাপুন।",thankYou:"ধন্যবাদ। ক্লিনিক রিমাইন্ডার নিশ্চিত হয়েছে।",noResponseFrom:"থেকে উত্তর নেই:",pleaseCall:"কল করুন",followupTitle:"CareVoice: ক্লিনিক ফলো-আপ দরকার",followupBody:"রিমাইন্ডার শুনে CareVoice-এ ফিরে নিশ্চিত করুন।",notificationTitle:"ক্লিনিক অ্যাপয়েন্টমেন্ট রিমাইন্ডার",notificationBody:"রিমাইন্ডার শুনে CareVoice-এ ফিরে নিশ্চিত করুন।",uploadReading:"অ্যাপয়েন্টমেন্ট সারি পড়া হচ্ছে…",uploadReadError:"ফাইল পড়া যায়নি। CSV বেছে নিন।",uploadEmptyError:"অ্যাপয়েন্টমেন্ট সারি নেই। CSV দেখুন।",uploadScheduled:"অ্যাপয়েন্টমেন্ট রিমাইন্ডার নির্ধারিত।",uploadScheduledPlural:"অ্যাপয়েন্টমেন্ট রিমাইন্ডার নির্ধারিত।",duplicatesSkipped:"একই সারি বাদ দেওয়া হয়েছে।",savedClinicPhoneToast:"ক্লিনিক নম্বর সংরক্ষিত হয়েছে।",badClinicPhone:"10 থেকে 15 অঙ্কের নম্বর দিন।",uploadToast:"ক্লিনিক রিমাইন্ডার নির্ধারিত।",medicalHelp:"স্বাস্থ্য প্রশ্নে ক্লিনিকের সঙ্গে যোগাযোগ করুন।"
    },
    "mr-IN": {
      setupEyebrow:"आवाज सेटअप",welcome:"CareVoice मध्ये स्वागत आहे",choosePrompt:"तुम्हाला कोणत्या भाषेत बोलायचे आणि ऐकायचे आहे?",chooseLanguage:"तुमची भाषा निवडा",continue:"पुढे जा",languageNote:"अॅप, चॅट आणि आवाजातील स्मरणपत्रांसाठी ही भाषा वापरली जाईल. नंतर बदलू शकता.",tagline:"क्लिनिक भेट स्मरणपत्रे",patientView:"रुग्ण दृश्य",clinicView:"क्लिनिक कर्मचारी दृश्य",enableAlarm:"अलार्मचा आवाज सुरू करा",introEyebrow:"आवाजातील आरोग्य मदत",introTitle:"भेटीची वेळ ऐकून घ्या.",introCopy:"क्लिनिक भेटी अपलोड करते. रुग्ण माहिती ऐकून अलार्मची पुष्टी करतो.",localTime:"स्थानिक वेळ",loadingDate:"तारीख लोड होत आहे…",chooseView:"दृश्य निवडा",patient:"रुग्ण",clinicStaff:"क्लिनिक कर्मचारी",myAppointments:"माझ्या क्लिनिक भेटी",phoneSearchHelp:"स्मरणपत्रे शोधण्यासाठी क्लिनिकने वापरलेला फोन नंबर टाका.",phoneNumber:"फोन नंबर",phoneExample:"उदा. 9876543210",findAppointments:"भेटी शोधा",patientNotice:"अलार्मचा आवाज सुरू करा एकदा दाबा. पेज उघडे असताना 10 मिनिटांपर्यंत अलार्म वाजेल व माहिती सांगेल.",appointmentsFromClinic:"क्लिनिककडून आलेल्या भेटी",clinicContact:"क्लिनिक संपर्क",clinicContactHelp:"भेटीबद्दल प्रश्न आहे? क्लिनिकला फोन करा.",appointmentTimeHeading:"भेटीच्या वेळी काय होईल",alarmSpeaks:"अलार्म वाजून माहिती सांगेल",alarmReadsDetails:"वेळ आणि आणायच्या वस्तू सांगेल.",listenAcknowledge:"ऐका आणि पुष्टी करा",tapHeard:"अलार्म थांबवण्यासाठी “ऐकले” दाबा.",noResponseTen:"10 मिनिटांत प्रतिसाद नाही",clinicFollowupNote:"क्लिनिक डॅशबोर्ड फॉलो-अप दाखवेल.",prototypeNote:"प्रोटोटाइप माहिती",openPageNote:"हा डेमो पेज उघडे असतानाच वाजतो. अॅप बंद असताना स्मरणपत्रासाठी सुरक्षित सर्व्हर व कॉल सेवा लागते.",uploadList:"भेटींची यादी अपलोड करा",uploadHelp:"वैध CSV ओळींमधून CareVoice स्मरणपत्र तयार करते.",requiredColumns:"आवश्यक स्तंभ:",dateFormatHelp:"तारीख YYYY-MM-DD आणि वेळ 24-तास HH:MM स्वरूपात द्या. पुष्टीपूर्वी तपासा.",downloadCsv:"नमुना CSV डाउनलोड करा",chooseCsv:"भेटीची CSV निवडा",uploadClinicList:"क्लिनिक भेट यादी अपलोड करा",confirmSchedule:"पुष्टी करून स्मरणपत्रे ठरवा",clinicPhoneQuestions:"रुग्णांच्या प्रश्नांसाठी क्लिनिक फोन",clinicPhoneHelp:"माहिती विचारण्यासाठी रुग्ण या नंबरवर फोन करू शकतात.",clinicPhoneLabel:"क्लिनिक संपर्क नंबर",clinicPhonePlaceholder:"क्लिनिक नंबर टाका",clinicPhoneHint:"या डेमोमध्ये रुग्णांना कॉल लिंक दिसेल.",saveClinicPhone:"क्लिनिक नंबर जतन करा",followupAlerts:"क्लिनिक फॉलो-अप सूचना",followupHelp:"10 मिनिटांच्या अलार्मनंतर पुष्टी न केलेले रुग्ण येथे दिसतील.",clinicOwns:"भेट क्लिनिकची आहे",clinicOwnsHelp:"माहिती तपासून अपलोड करा. रुग्णाची पुष्टी क्लिनिक स्मरणपत्राशी जोडली जाते.",demoFooter:"डेमो माहिती याच ब्राउझरमध्ये राहते. काल्पनिक तपशील वापरा.",carevoiceHelp:"CareVoice मदत",applicationHelp:"अॅप मदत",askCareVoice:"CareVoice ला विचारा",assistantLanguage:"सहाय्यकाची भाषा",suggestedQuestions:"सुचवलेले प्रश्न",askHowTo:"CareVoice वापरण्याबद्दल विचारा",helpInputPlaceholder:"तुमचा प्रश्न इथे दिसेल",ask:"विचारा",alarmActive:"क्लिनिक स्मरणपत्र • अलार्म सुरू",appointmentReminder:"तुमचे भेट स्मरणपत्र",ringingTen:"10:00 पर्यंत वाजेल",acknowledgeStop:"स्मरणपत्र ऐकले — अलार्म थांबवा",listenThenTap:"तपशील ऐकून पुष्टी बटण दाबा.",close:"मदत बंद करा",helpAria:"CareVoice अॅप मदत",appointment:"भेट",appointments:"भेटी",scheduled:"ठरलेली",acknowledged:"पुष्टी झाली",missed:"प्रतिसाद नाही",contacted:"क्लिनिकने संपर्क केला",ringing:"अलार्म वाजत आहे",hearDetails:"तपशील ऐका",bring:"आणायच्या वस्तू",callClinic:"क्लिनिकला फोन",clinicNumberMissing:"क्लिनिकने नंबर जोडलेला नाही.",emptyPatientPhone:"भेटी शोधण्यासाठी फोन नंबर टाका.",emptyPatientAppointments:"या नंबरसाठी स्मरणपत्र नाही.",emptyFollowup:"सध्या फॉलो-अपची गरज नाही.",voiceAlarmReady:"आवाजातील अलार्म तयार आहे. भेटीच्या वेळी वाजेल.",alarmEnabledToast:"या ब्राउझरमध्ये अलार्म सुरू झाला.",clinicNotifiedToast:"तुम्ही ऐकल्याचे क्लिनिकला कळवले.",missedToast:"पुष्टी नाही. क्लिनिक दृश्यात फॉलो-अप आहे.",followupDone:"क्लिनिक फॉलो-अप पूर्ण.",alarmEnds:"अलार्म संपायला",reminderHeader:"क्लिनिक स्मरणपत्र",appointmentOn:"तुमची भेट",bringPlease:"कृपया आणा",tapAcknowledge:"ऐकल्यानंतर पुष्टी बटण दाबा.",thankYou:"धन्यवाद. क्लिनिक स्मरणपत्राची पुष्टी झाली.",noResponseFrom:"यांच्याकडून प्रतिसाद नाही:",pleaseCall:"फोन करा",followupTitle:"CareVoice: क्लिनिक फॉलो-अप आवश्यक",followupBody:"स्मरणपत्र ऐकून CareVoice मध्ये परत पुष्टी करा.",notificationTitle:"क्लिनिक भेट स्मरणपत्र",notificationBody:"स्मरणपत्र ऐकून CareVoice मध्ये परत पुष्टी करा.",uploadReading:"भेटींच्या ओळी वाचत आहे…",uploadReadError:"फाइल वाचता आली नाही. CSV निवडा.",uploadEmptyError:"भेटींच्या ओळी आढळल्या नाहीत. CSV तपासा.",uploadScheduled:"भेट स्मरणपत्र ठरले.",uploadScheduledPlural:"भेट स्मरणपत्रे ठरली.",duplicatesSkipped:"डुप्लिकेट ओळी वगळल्या.",savedClinicPhoneToast:"क्लिनिक नंबर रुग्णांसाठी जतन केला.",badClinicPhone:"10 ते 15 अंकांचा नंबर टाका.",uploadToast:"क्लिनिक स्मरणपत्रे ठरली.",medicalHelp:"आरोग्यविषयक प्रश्नांसाठी क्लिनिकशी संपर्क करा."
    }
  };
  const APP_DYNAMIC_COPY = {
    "en-IN": {callPatient:"Call patient",markFollowupDone:"Mark follow-up done",age:"age",language:"Language",rowsReady:"ready to review.",rowsNeedFix:"row(s) need fixing.",allPassed:"All rows passed the checks.",noRowsReady:"No rows ready",correctRows:"Correct the listed CSV rows",readingRows:"Reading appointment rows…",fileReadError:"The file could not be read. Choose a CSV appointment list.",emptyCsvError:"No appointment rows found. Check the CSV header and content.",badClinicNumber:"Enter a clinic number with 10 to 15 digits.",badPatientPhone:"Enter a valid 10-digit phone number.",followupMarked:"Clinic follow-up marked complete.",savedClinicPhone:"Clinic contact number saved for patients.",voiceUnavailable:"Voice playback is not available in this browser.",patientName:"patient name",phoneTen:"10-digit phone number",supportedLanguage:"supported language",dateTimeFormat:"date or time in the required format",futureTime:"future appointment time",rowInvalid:"Row",rowNeedsValid:"needs a valid"},
    "ta-IN": {callPatient:"நோயாளியை அழை",markFollowupDone:"தொடர்பு முடிந்தது எனக் குறி",age:"வயது",language:"மொழி",rowsReady:"சரிபார்க்கத் தயார்.",rowsNeedFix:"வரிகளைச் சரிசெய்ய வேண்டும்.",allPassed:"எல்லா வரிகளும் சரிபார்க்கப்பட்டன.",noRowsReady:"சரியான வரிகள் இல்லை",correctRows:"பட்டியலிட்ட CSV வரிகளைச் சரிசெய்யுங்கள்",readingRows:"சந்திப்பு வரிகள் படிக்கப்படுகின்றன…",fileReadError:"கோப்பைப் படிக்க முடியவில்லை. CSV தேர்ந்தெடுக்கவும்.",emptyCsvError:"சந்திப்பு வரிகள் இல்லை. CSV தலைப்பைச் சரிபார்க்கவும்.",badClinicNumber:"10 முதல் 15 இலக்கங்கள் கொண்ட எண்ணை உள்ளிடுங்கள்.",badPatientPhone:"சரியான 10 இலக்கத் தொலைபேசி எண்ணை உள்ளிடுங்கள்.",followupMarked:"மருத்துவமனை தொடர்பு முடிந்ததாகக் குறிக்கப்பட்டது.",savedClinicPhone:"மருத்துவமனை எண் நோயாளிகளுக்காகச் சேமிக்கப்பட்டது.",voiceUnavailable:"இந்த உலாவியில் குரல் ஒலி கிடைக்கவில்லை.",patientName:"நோயாளர் பெயர்",phoneTen:"10 இலக்கத் தொலைபேசி எண்",supportedLanguage:"ஆதரிக்கப்படும் மொழி",dateTimeFormat:"தேதி அல்லது நேரம் சரியான வடிவில் இல்லை",futureTime:"எதிர்கால சந்திப்பு நேரம்",rowInvalid:"வரி",rowNeedsValid:"சரியாக இருக்க வேண்டும்"},
    "hi-IN": {callPatient:"मरीज को कॉल करें",markFollowupDone:"फॉलो-अप पूरा चिह्नित करें",age:"उम्र",language:"भाषा",rowsReady:"जाँच के लिए तैयार।",rowsNeedFix:"पंक्ति(यों) में सुधार चाहिए।",allPassed:"सभी पंक्तियाँ सही हैं।",noRowsReady:"कोई सही पंक्ति नहीं",correctRows:"सूची की CSV पंक्तियाँ ठीक करें",readingRows:"अपॉइंटमेंट पंक्तियाँ पढ़ी जा रही हैं…",fileReadError:"फ़ाइल नहीं पढ़ी गई। CSV चुनें।",emptyCsvError:"कोई अपॉइंटमेंट पंक्ति नहीं मिली। CSV जाँचें।",badClinicNumber:"10 से 15 अंकों का नंबर डालें।",badPatientPhone:"सही 10 अंकों का फोन नंबर डालें।",followupMarked:"क्लिनिक फॉलो-अप पूरा हुआ।",savedClinicPhone:"क्लिनिक नंबर मरीजों के लिए सेव हुआ।",voiceUnavailable:"इस ब्राउज़र में आवाज़ उपलब्ध नहीं है।",patientName:"मरीज का नाम",phoneTen:"10 अंकों का फोन नंबर",supportedLanguage:"समर्थित भाषा",dateTimeFormat:"तारीख या समय सही प्रारूप में नहीं है",futureTime:"भविष्य का अपॉइंटमेंट समय",rowInvalid:"पंक्ति",rowNeedsValid:"सही होना चाहिए"},
    "te-IN": {callPatient:"రోగికి కాల్ చేయండి",markFollowupDone:"ఫాలో-అప్ పూర్తయిందని గుర్తించండి",age:"వయస్సు",language:"భాష",rowsReady:"పరిశీలనకు సిద్ధం.",rowsNeedFix:"కొన్ని వరుసలు సరిచేయాలి.",allPassed:"అన్ని వరుసలు సరిగా ఉన్నాయి.",noRowsReady:"సరైన వరుసలు లేవు",correctRows:"జాబితాలోని CSV వరుసలను సరిచేయండి",readingRows:"అపాయింట్‌మెంట్ వరుసలు చదువుతున్నాం…",fileReadError:"ఫైల్ చదవలేకపోయాం. CSV ఎంచుకోండి.",emptyCsvError:"అపాయింట్‌మెంట్ వరుసలు లేవు. CSV తనిఖీ చేయండి.",badClinicNumber:"10 నుండి 15 అంకెల నంబర్ ఇవ్వండి.",badPatientPhone:"సరైన 10 అంకెల ఫోన్ నంబర్ ఇవ్వండి.",followupMarked:"క్లినిక్ ఫాలో-అప్ పూర్తయింది.",savedClinicPhone:"క్లినిక్ నంబర్ రోగుల కోసం సేవ్ అయింది.",voiceUnavailable:"ఈ బ్రౌజర్‌లో వాయిస్ ప్లేబ్యాక్ లేదు."},
    "kn-IN": {callPatient:"ರೋಗಿಗೆ ಕರೆ ಮಾಡಿ",markFollowupDone:"ಫಾಲೋ-ಅಪ್ ಪೂರ್ಣವೆಂದು ಗುರುತಿಸಿ",age:"ವಯಸ್ಸು",language:"ಭಾಷೆ",rowsReady:"ಪರಿಶೀಲನೆಗೆ ಸಿದ್ಧ.",rowsNeedFix:"ಕೆಲವು ಸಾಲುಗಳನ್ನು ಸರಿಪಡಿಸಿ.",allPassed:"ಎಲ್ಲ ಸಾಲುಗಳು ಸರಿಯಾಗಿವೆ.",noRowsReady:"ಸರಿಯಾದ ಸಾಲುಗಳಿಲ್ಲ",correctRows:"ಪಟ್ಟಿಯ CSV ಸಾಲುಗಳನ್ನು ಸರಿಪಡಿಸಿ",readingRows:"ಭೇಟಿ ಸಾಲುಗಳನ್ನು ಓದುತ್ತಿದೆ…",fileReadError:"ಫೈಲ್ ಓದಲಾಗಲಿಲ್ಲ. CSV ಆಯ್ಕೆಮಾಡಿ.",emptyCsvError:"ಭೇಟಿ ಸಾಲುಗಳಿಲ್ಲ. CSV ಪರಿಶೀಲಿಸಿ.",badClinicNumber:"10ರಿಂದ 15 ಅಂಕಿಗಳ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",badPatientPhone:"ಸರಿಯಾದ 10 ಅಂಕಿಗಳ ಫೋನ್ ಸಂಖ್ಯೆ ನೀಡಿ.",followupMarked:"ಕ್ಲಿನಿಕ್ ಫಾಲೋ-ಅಪ್ ಪೂರ್ಣವಾಗಿದೆ.",savedClinicPhone:"ಕ್ಲಿನಿಕ್ ಸಂಖ್ಯೆ ರೋಗಿಗಳಿಗಾಗಿ ಉಳಿಸಲಾಗಿದೆ.",voiceUnavailable:"ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್ ಲಭ್ಯವಿಲ್ಲ."},
    "ml-IN": {callPatient:"രോഗിയെ വിളിക്കുക",markFollowupDone:"തുടർബന്ധം പൂർത്തിയാക്കി എന്ന് അടയാളപ്പെടുത്തുക",age:"വയസ്സ്",language:"ഭാഷ",rowsReady:"പരിശോധിക്കാൻ തയ്യാറാണ്.",rowsNeedFix:"ചില വരികൾ തിരുത്തണം.",allPassed:"എല്ലാ വരികളും ശരിയാണ്.",noRowsReady:"ശരിയായ വരികളില്ല",correctRows:"പട്ടികയിലെ CSV വരികൾ തിരുത്തുക",readingRows:"കൂടിക്കാഴ്ച വരികൾ വായിക്കുന്നു…",fileReadError:"ഫയൽ വായിക്കാനായില്ല. CSV തിരഞ്ഞെടുക്കുക.",emptyCsvError:"കൂടിക്കാഴ്ച വരികൾ കണ്ടെത്തിയില്ല. CSV പരിശോധിക്കുക.",badClinicNumber:"10 മുതൽ 15 അക്കമുള്ള നമ്പർ നൽകുക.",badPatientPhone:"ശരിയായ 10 അക്ക ഫോൺ നമ്പർ നൽകുക.",followupMarked:"ക്ലിനിക് തുടർബന്ധം പൂർത്തിയാക്കി.",savedClinicPhone:"ക്ലിനിക് നമ്പർ രോഗികൾക്കായി സേവ് ചെയ്തു.",voiceUnavailable:"ഈ ബ്രൗസറിൽ ശബ്ദ പ്ലേബാക്ക് ലഭ്യമല്ല."},
    "bn-IN": {callPatient:"রোগীকে কল করুন",markFollowupDone:"ফলো-আপ সম্পন্ন চিহ্নিত করুন",age:"বয়স",language:"ভাষা",rowsReady:"পরীক্ষার জন্য প্রস্তুত।",rowsNeedFix:"কিছু সারি ঠিক করতে হবে।",allPassed:"সব সারি ঠিক আছে।",noRowsReady:"সঠিক সারি নেই",correctRows:"তালিকার CSV সারিগুলি ঠিক করুন",readingRows:"অ্যাপয়েন্টমেন্ট সারি পড়া হচ্ছে…",fileReadError:"ফাইল পড়া যায়নি। CSV বেছে নিন।",emptyCsvError:"অ্যাপয়েন্টমেন্ট সারি নেই। CSV দেখুন।",badClinicNumber:"10 থেকে 15 অঙ্কের নম্বর দিন।",badPatientPhone:"সঠিক 10 সংখ্যার ফোন নম্বর দিন।",followupMarked:"ক্লিনিক ফলো-আপ সম্পন্ন হয়েছে।",savedClinicPhone:"ক্লিনিক নম্বর সংরক্ষিত হয়েছে।",voiceUnavailable:"এই ব্রাউজারে কণ্ঠে উত্তর পাওয়া যায় না।"},
    "mr-IN": {callPatient:"रुग्णाला फोन करा",markFollowupDone:"फॉलो-अप पूर्ण झाले असे चिन्हांकित करा",age:"वय",language:"भाषा",rowsReady:"तपासणीसाठी तयार.",rowsNeedFix:"काही ओळी दुरुस्त करा.",allPassed:"सर्व ओळी योग्य आहेत.",noRowsReady:"योग्य ओळी नाहीत",correctRows:"यादीतील CSV ओळी दुरुस्त करा",readingRows:"भेटींच्या ओळी वाचत आहे…",fileReadError:"फाइल वाचता आली नाही. CSV निवडा.",emptyCsvError:"भेटींच्या ओळी आढळल्या नाहीत. CSV तपासा.",badClinicNumber:"10 ते 15 अंकांचा नंबर टाका.",badPatientPhone:"योग्य 10 अंकांचा फोन नंबर टाका.",followupMarked:"क्लिनिक फॉलो-अप पूर्ण झाला.",savedClinicPhone:"क्लिनिक नंबर रुग्णांसाठी जतन केला.",voiceUnavailable:"या ब्राउझरमध्ये आवाज उपलब्ध नाही."},
  };
  Object.assign(APP_DYNAMIC_COPY["te-IN"], {patientName:"రోగి పేరు",phoneTen:"10 అంకెల ఫోన్ నంబర్",supportedLanguage:"మద్దతు ఉన్న భాష",dateTimeFormat:"తేదీ లేదా సమయం సరైన రూపంలో లేదు",futureTime:"భవిష్యత్తు అపాయింట్‌మెంట్ సమయం",rowInvalid:"వరుస",rowNeedsValid:"సరిగా ఉండాలి"});
  Object.assign(APP_DYNAMIC_COPY["kn-IN"], {patientName:"ರೋಗಿಯ ಹೆಸರು",phoneTen:"10 ಅಂಕಿಯ ಫೋನ್ ಸಂಖ್ಯೆ",supportedLanguage:"ಬೆಂಬಲಿತ ಭಾಷೆ",dateTimeFormat:"ದಿನಾಂಕ ಅಥವಾ ಸಮಯ ಸರಿಯಾದ ರೂಪದಲ್ಲಿಲ್ಲ",futureTime:"ಭವಿಷ್ಯದ ಭೇಟಿ ಸಮಯ",rowInvalid:"ಸಾಲು",rowNeedsValid:"ಸರಿಯಾಗಿರಬೇಕು"});
  Object.assign(APP_DYNAMIC_COPY["ml-IN"], {patientName:"രോഗിയുടെ പേര്",phoneTen:"10 അക്ക ഫോൺ നമ്പർ",supportedLanguage:"പിന്തുണയ്ക്കുന്ന ഭാഷ",dateTimeFormat:"തീയതി അല്ലെങ്കിൽ സമയം ശരിയായ രൂപത്തിലല്ല",futureTime:"ഭാവിയിലെ കൂടിക്കാഴ്ച സമയം",rowInvalid:"വരി",rowNeedsValid:"ശരിയായിരിക്കണം"});
  Object.assign(APP_DYNAMIC_COPY["bn-IN"], {patientName:"রোগীর নাম",phoneTen:"10 সংখ্যার ফোন নম্বর",supportedLanguage:"সমর্থিত ভাষা",dateTimeFormat:"তারিখ বা সময় সঠিক বিন্যাসে নেই",futureTime:"ভবিষ্যতের অ্যাপয়েন্টমেন্ট সময়",rowInvalid:"সারি",rowNeedsValid:"সঠিক হতে হবে"});
  Object.assign(APP_DYNAMIC_COPY["mr-IN"], {patientName:"रुग्णाचे नाव",phoneTen:"10 अंकी फोन नंबर",supportedLanguage:"समर्थित भाषा",dateTimeFormat:"तारीख किंवा वेळ योग्य स्वरूपात नाही",futureTime:"भविष्यातील भेटीची वेळ",rowInvalid:"ओळ",rowNeedsValid:"योग्य असणे आवश्यक"});

  const one = (selector) => document.querySelector(selector);
  const many = (selector) => [...document.querySelectorAll(selector)];
  function appLanguage() {
    const chosen = one("#helpLanguage")?.value || one("#appLanguage")?.value || localStorage.getItem(HELP_LANGUAGE_KEY) || "en-IN";
    return LANGUAGES.some(([code]) => code === chosen) ? chosen : "en-IN";
  }

  function appText(key, language = appLanguage()) {
    if (key === "voiceMissing") return VOICE_MISSING_COPY[language] || VOICE_MISSING_COPY["en-IN"];
    if (ONBOARDING_COPY[language]?.[key]) return ONBOARDING_COPY[language][key];
    if (REMINDER_COPY[language]?.[key]) return REMINDER_COPY[language][key];
    return APP_COPY[language]?.[key] || APP_DYNAMIC_COPY[language]?.[key]
      || APP_COPY["en-IN"][key] || APP_DYNAMIC_COPY["en-IN"][key] || key;
  }

  function applyAppLanguage() {
    const language = appLanguage();
    document.documentElement.lang = language;
    document.title = "CareVoice — " + appText("tagline", language);
    many("[data-i18n]").forEach((element) => {
      element.textContent = appText(element.dataset.i18n, language);
    });
    many("[data-i18n-placeholder]").forEach((element) => {
      element.placeholder = appText(element.dataset.i18nPlaceholder, language);
    });
    many("[data-i18n-aria]").forEach((element) => {
      element.setAttribute("aria-label", appText(element.dataset.i18nAria, language));
    });
    refreshHelpSuggestions();
    one("#helpVoiceToggle").textContent = helpText(helpVoiceEnabled ? "voiceOn" : "voiceOff");
    updateVoiceControls();
  }

  const patientPhone = one("#patientPhone");
  const uploadInput = one("#appointmentFile");
  const patientAppointments = one("#patientAppointments");
  const followupList = one("#followupList");
  const uploadPreview = one("#uploadPreview");
  const uploadStatus = one("#uploadStatus");
  const confirmUpload = one("#confirmUpload");
  const alarmDialog = one("#alarmDialog");
  const rolePrompt = one("#rolePrompt");
  const toastNode = one("#toast");

  let records = readRecords();
  let pendingUpload = [];
  let currentRole = "patient";
  let installPromptEvent = null;
  let activeAlarmId = null;
  let audioContext = null;
  let alarmIntervals = [];
  let speechIsPlaying = false;
  let alarmVoiceWarningForId = null;
  let helpHasOpened = false;
  let helpVoiceEnabled = true;

  let helpRecognition = null;
  let currentScreen = "language";
  let staffAuthenticated = false;
  let languageReturnScreen = null;
  const API_TOKEN_KEY = "carevoice_staff_token_v1";

  function getStoredToken() {
    return localStorage.getItem(API_TOKEN_KEY) || sessionStorage.getItem(API_TOKEN_KEY) || "";
  }

  function setStoredToken(token) {
    localStorage.setItem(API_TOKEN_KEY, token);
    sessionStorage.removeItem(API_TOKEN_KEY);
  }

  function clearStoredToken() {
    localStorage.removeItem(API_TOKEN_KEY);
    sessionStorage.removeItem(API_TOKEN_KEY);
  }

  function setLoginStatus(message, isError = false) {
    const status = one("#staffLoginStatus");
    if (!status) return;
    status.textContent = message || "";
    status.classList.toggle("is-error", Boolean(isError && message));
  }

  function resetStaffLoginForm(clearUsername = false) {
    const passwordInput = one("#staffPassword");
    const toggle = one("#staffPasswordToggle");
    if (clearUsername && one("#staffUsername")) one("#staffUsername").value = "";
    if (passwordInput) {
      passwordInput.value = "";
      passwordInput.type = "password";
    }
    if (toggle) {
      toggle.textContent = "Show password";
      toggle.setAttribute("aria-pressed", "false");
    }
    setLoginStatus("", false);
  }

  function setScreen(screen) {
    const languagePrompt = one("#languagePrompt");
    const roleSelectionStep = one("#roleSelectionStep");
    const roleChoices = one("#roleChoices");
    const staffLoginPanel = one("#staffLoginPanel");
    const patientView = one("#patientView");
    const clinicView = one("#clinicView");

    if (screen === "clinic" && !staffAuthenticated) {
      screen = "staff-login";
    }

    currentScreen = screen;

    const showLanguage = screen === "language";
    const showRolePicker = screen === "role";
    const showStaffLogin = screen === "staff-login";
    const showRoleModal = showRolePicker || showStaffLogin;
    const showPatient = screen === "patient";
    const showClinic = screen === "clinic";

    languagePrompt.classList.toggle("is-hidden", !showLanguage);
    languagePrompt.hidden = !showLanguage;

    rolePrompt.classList.toggle("is-hidden", !showRoleModal);
    rolePrompt.hidden = !showRoleModal;

    if (roleSelectionStep) {
      roleSelectionStep.classList.toggle("is-hidden", !showRolePicker);
      roleSelectionStep.hidden = !showRolePicker;
    }
    roleChoices.classList.toggle("is-hidden", !showRolePicker);
    roleChoices.hidden = !showRolePicker;

    staffLoginPanel.classList.toggle("is-hidden", !showStaffLogin);
    staffLoginPanel.hidden = !showStaffLogin;

    patientView.classList.toggle("is-active", showPatient);
    clinicView.classList.toggle("is-active", showClinic);

    setOnboardingBackgroundInert(showLanguage || showRoleModal);

    if (showPatient) {
      currentRole = "patient";
      one("#activeRole").textContent = appText("patientView");
    } else if (showClinic) {
      currentRole = "clinic";
      one("#activeRole").textContent = appText("clinicView");
    }
  }

  async function apiRequest(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    const token = getStoredToken();
    if (token) headers.Authorization = "Bearer " + token;
    const response = await fetch("/api" + path, { ...options, headers });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401) {
        clearStoredToken();
        localStorage.removeItem(ROLE_KEY);
        staffAuthenticated = false;
        if (currentScreen === "clinic") {
          resetStaffLoginForm();
          setScreen("staff-login");
          setLoginStatus(payload.error || "Your session expired. Sign in again.", true);
        }
      }
      throw new Error(payload.error || "CareVoice server request failed.");
    }
    return payload;
  }

  function syncRecordStatus(record, status) {
    if (!record || !/^\d+$/.test(String(record.id))) return;
    apiRequest("/appointments/" + encodeURIComponent(record.id) + "/status", {
      method: "PATCH", body: JSON.stringify({ status })
    }).catch(() => {});
  }

  function fromApiRecord(row) {
    const when = new Date(row.appointment_at).toISOString();
    return {
      id: String(row.id), kind: "clinic", name: row.patient_name,
      age: String(row.age), phone: row.phone || patientPhone.value,
      language: row.language, languageName: languageName(row.language),
      when, reminderAt: new Date(new Date(when).getTime() - window.CareVoiceCore.DAY_MS).toISOString(),
      bring: row.bring_items || "", status: row.status || "scheduled",
      createdAt: row.created_at || new Date().toISOString(),
      acknowledgedAt: row.acknowledged_at || null, missedAt: row.missed_at || null,
      contactedAt: row.followup_completed_at || null
    };
  }

  async function loadClinicAppointments() {
    const result = await apiRequest("/appointments");
    records = result.appointments.map(fromApiRecord);
    saveRecords();
    render();
  }

  async function handleClinicLogin(event) {
    event.preventDefault();

    const username = one("#staffUsername").value.trim();
    const password = one("#staffPassword").value;
    const button = one("#staffLoginSubmit");

    if (!username || !password) {
      setLoginStatus("Enter your username and password.", true);
      return;
    }

    button.disabled = true;
    setLoginStatus("Signing in…", false);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result.token) {
        throw new Error(result.error || "Incorrect username or password.");
      }

      setStoredToken(result.token);
      staffAuthenticated = true;

      resetStaffLoginForm();
      await loadClinicAppointments();

      localStorage.setItem(ROLE_KEY, "clinic");
      setScreen("clinic");
      const clinicView = one("#clinicView");
      clinicView.setAttribute("tabindex", "-1");
      clinicView.focus({ preventScroll: true });
    } catch (error) {
      staffAuthenticated = false;
      clearStoredToken();
      setLoginStatus(error.message || "Incorrect username or password.", true);
      setScreen("staff-login");
    } finally {
      button.disabled = false;
    }
  }


  function readRecords() {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) {
        const parsed = JSON.parse(current);
        const normalized = Array.isArray(parsed)
          ? parsed.filter((item) => item.kind === "clinic").map(withReminderTime)
          : [];
        if (JSON.stringify(parsed) !== JSON.stringify(normalized)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        }
        return normalized;
      }

      const oldData = JSON.parse(localStorage.getItem(OLD_STORAGE_KEY) || "[]");
      const clinicOnly = Array.isArray(oldData)
        ? oldData.filter((item) => item.kind === "clinic").map(normalizeOldRecord)
        : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clinicOnly));
      return clinicOnly;
    } catch {
      return [];
    }
  }

  function withReminderTime(record) {
    if (record.reminderAt || !Number.isFinite(new Date(record.when).getTime())) return record;
    return { ...record, reminderAt: new Date(new Date(record.when).getTime() - window.CareVoiceCore.DAY_MS).toISOString() };
  }

  function normalizeOldRecord(record) {
    return {
      ...record,
      kind: "clinic",
      status: record.status || (record.delivered ? "acknowledged" : "scheduled"),
      acknowledgedAt: record.acknowledgedAt || (record.delivered ? record.when : null),
    };
  }

  function saveRecords() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    })[character]);
  }

  function normalizePhone(value) {
    return String(value || "").replace(/\D/g, "").slice(-10);
  }

  function languageName(code) {
    const index = LANGUAGES.findIndex(([languageCode]) => languageCode === code);
    return index < 0 ? "English" : (NATIVE_LANGUAGE_NAMES[appLanguage()] || NATIVE_LANGUAGE_NAMES["en-IN"])[index];
  }

  function languageCode(rawValue) {
    const value = String(rawValue || "").trim().toLowerCase();
    const match = LANGUAGES.find(([code, name]) => (
      code.toLowerCase() === value
      || name.toLowerCase() === value
      || code.slice(0, 2).toLowerCase() === value
    ));
    if (match) return match[0];
    const currentNames = NATIVE_LANGUAGE_NAMES[appLanguage()] || [];
    const index = currentNames.findIndex((name) => name.toLowerCase() === value);
    return index >= 0 ? LANGUAGES[index][0] : null;
  }

  function parseLocalDate(dateText, timeText) {
    const dateMatch = String(dateText || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const timeMatch = String(timeText || "").match(/^([01]\d|2[0-3]):([0-5]\d)$/);
    if (!dateMatch || !timeMatch) return null;

    const parts = [
      Number(dateMatch[1]),
      Number(dateMatch[2]) - 1,
      Number(dateMatch[3]),
      Number(timeMatch[1]),
      Number(timeMatch[2]),
    ];
    const parsed = new Date(parts[0], parts[1], parts[2], parts[3], parts[4], 0, 0);
    if (
      parsed.getFullYear() !== parts[0]
      || parsed.getMonth() !== parts[1]
      || parsed.getDate() !== parts[2]
    ) return null;
    return parsed;
  }

  function formatDate(value, language = appLanguage()) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return appText("loadingDate", language);
    return date.toLocaleString(language, {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function formatClock(date) {
    one("#currentTime").textContent = date.toLocaleTimeString(appLanguage(), {
      hour: "2-digit",
      minute: "2-digit",
    });
    one("#currentDate").textContent = date.toLocaleDateString(appLanguage(), {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function showToast(message) {
    toastNode.textContent = message;
    toastNode.classList.add("is-visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toastNode.classList.remove("is-visible"), String(message).length > 90 ? 9000 : 3800);
  }

  function findSpeechVoice(language) {
    if (!("speechSynthesis" in window)) return null;
    return window.CareVoiceCore.findSpeechVoice(window.speechSynthesis.getVoices(), language);
  }

  function speak(text, language = "en-IN", onEnd = () => {}) {
    if (!("speechSynthesis" in window)) {
      showToast(appText("voiceUnavailable", language));
      onEnd();
      return false;
    }

    const voice = findSpeechVoice(language);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    if (voice) utterance.voice = voice;
    utterance.onend = onEnd;
    utterance.onerror = () => {
      showToast(appText("voiceUnavailable", language));
      onEnd();
    };
    window.speechSynthesis.cancel();
    try { window.speechSynthesis.resume(); } catch {}
    window.speechSynthesis.speak(utterance);
    return true;
  }

  function spokenReminder(record) {
    const language = appLanguage() || languageCode(record.language) || "en-IN";
    const appointmentDate = new Date(record.when);
    const spokenTime = appointmentDate.toLocaleString(language, {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "numeric",
      minute: "2-digit",
    });
    let message = appText("reminderHeader", language) + ", " + record.name + ". "
      + appText("appointmentOn", language) + " " + spokenTime + ".";
    if (record.bring) message += " " + appText("bringPlease", language) + " " + record.bring + ".";
    message += " " + appText("tapAcknowledge", language);
    return message;
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    for (let index = 0; index < text.length; index += 1) {
      const character = text[index];
      if (character === "\"") {
        if (quoted && text[index + 1] === "\"") {
          cell += "\"";
          index += 1;
        } else {
          quoted = !quoted;
        }
      } else if (character === "," && !quoted) {
        row.push(cell.trim());
        cell = "";
      } else if ((character === "\n" || character === "\r") && !quoted) {
        if (character === "\r" && text[index + 1] === "\n") index += 1;
        row.push(cell.trim());
        if (row.some((value) => value !== "")) rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += character;
      }
    }

    row.push(cell.trim());
    if (row.some((value) => value !== "")) rows.push(row);
    if (rows.length < 2) return [];

    const headers = rows.shift().map((value) => value.toLowerCase().replace(/[^a-z]/g, ""));
    return rows.map((cells) => Object.fromEntries(
      headers.map((header, index) => [header, cells[index] || ""]),
    ));
  }

  function getColumn(row, names) {
    for (const name of names) {
      if (row[name]) return String(row[name]).trim();
    }
    return "";
  }

  function validateRow(row, rowNumber) {
    const name = getColumn(row, ["name", "patientname"]);
    const age = getColumn(row, ["age", "patientage"]);
    const phone = getColumn(row, ["phone", "phonenumber", "patientphone"]);
    const language = languageCode(getColumn(row, ["language", "preferredlanguage"]));
    const dateText = getColumn(row, ["date", "appointmentdate"]);
    const timeText = getColumn(row, ["time", "appointmenttime"]);
    const bring = getColumn(row, ["bring", "thingstobring", "items"]);
    const when = parseLocalDate(dateText, timeText);
    const parsedAge = Number(age);
    const issues = [];

    if (!name) issues.push(appText("patientName"));
    if (!age || !Number.isFinite(parsedAge) || parsedAge < 0 || parsedAge > 120) issues.push(appText("age"));
    if (normalizePhone(phone).length !== 10) issues.push(appText("phoneTen"));
    if (!language) issues.push(appText("supportedLanguage"));
    if (!when) issues.push(appText("dateTimeFormat"));
    else if (when.getTime() < Date.now() - 60000) issues.push(appText("futureTime"));

    if (issues.length) {
      return { error: appText("rowInvalid") + " " + rowNumber + " " + appText("rowNeedsValid") + " " + issues.join(", ") + "." };
    }

    return {
      record: {
        id: createId(),
        kind: "clinic",
        name,
        age: String(parsedAge),
        phone,
        language,
        languageName: languageName(language),
        when: when.toISOString(),
        reminderAt: new Date(when.getTime() - window.CareVoiceCore.DAY_MS).toISOString(),
        bring,
        status: "scheduled",
        createdAt: new Date().toISOString(),
        acknowledgedAt: null,
        missedAt: null,
        contactedAt: null,
      },
    };
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return "cv-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  }

  function patientRecords() {
    const phone = normalizePhone(patientPhone.value || localStorage.getItem(PHONE_KEY));
    if (!phone) return [];
    return records
      .filter((record) => normalizePhone(record.phone) === phone)
      .sort((left, right) => new Date(left.when) - new Date(right.when));
  }

  function statusText(record) {
    if (record.status === "acknowledged") return appText("acknowledged");
    if (record.status === "missed") return appText("missed");
    if (record.status === "contacted") return appText("contacted");
    if (record.status === "ringing") return appText("ringing");
    return appText("scheduled");
  }

  function renderPatientAppointments() {
    const visibleRecords = patientRecords();
    one("#patientCount").textContent = new Intl.NumberFormat(appLanguage()).format(visibleRecords.length)
      + " " + appText(visibleRecords.length === 1 ? "appointment" : "appointments");

    if (!normalizePhone(patientPhone.value || localStorage.getItem(PHONE_KEY))) {
      patientAppointments.innerHTML = '<div class="empty-state">' + escapeHtml(appText("emptyPatientPhone")) + "</div>";
      return;
    }

    if (!visibleRecords.length) {
      patientAppointments.innerHTML = '<div class="empty-state">' + escapeHtml(appText("emptyPatientAppointments")) + "</div>";
      return;
    }

    patientAppointments.innerHTML = visibleRecords.map((record) => {
      const missed = record.status === "missed";
      const brought = record.bring
        ? '<div class="appointment-bring">' + escapeHtml(appText("bring")) + ": " + escapeHtml(record.bring) + "</div>"
        : "";
      return '<article class="appointment-card">'
        + '<div class="appointment-main">'
        + '<p class="appointment-title">' + escapeHtml(appText("appointment")) + "</p>"
        + '<div class="appointment-meta">' + escapeHtml(formatDate(record.when))
        + " · " + escapeHtml(languageName(record.language)) + "</div>"
        + brought
        + '<button class="button button-soft" type="button" data-listen="' + escapeHtml(record.id) + '">' + escapeHtml(appText("hearDetails")) + "</button>"
        + "</div>"
        + '<span class="status-chip' + (missed ? " missed" : "") + '">'
        + escapeHtml(statusText(record)) + "</span>"
        + "</article>";
    }).join("");
  }

  function renderFollowups() {
    const pending = records
      .filter((record) => record.status === "missed")
      .sort((left, right) => new Date(left.missedAt) - new Date(right.missedAt));
    one("#followupCount").textContent = String(pending.length);

    if (!pending.length) {
      followupList.innerHTML = '<div class="empty-state">' + escapeHtml(appText("emptyFollowup")) + "</div>";
      return;
    }

    followupList.innerHTML = pending.map((record) => (
      '<article class="followup-card">'
      + "<b>" + escapeHtml(appText("noResponseFrom")) + " " + escapeHtml(record.name) + "</b>"
      + "<span>" + escapeHtml(record.phone) + " · " + escapeHtml(formatDate(record.when)) + "</span>"
      + (record.bring ? "<span>" + escapeHtml(appText("bring")) + ": " + escapeHtml(record.bring) + "</span>" : "")
      + '<a class="button button-soft call-link" href="tel:+91' + escapeHtml(normalizePhone(record.phone)) + '">' + escapeHtml(appText("callPatient")) + "</a>"
      + '<button class="button button-soft" type="button" data-contacted="' + escapeHtml(record.id) + '">' + escapeHtml(appText("markFollowupDone")) + "</button>"
      + "</article>"
    )).join("");
  }

  function phoneLinkValue(value) {
    const trimmed = String(value || "").trim();
    const digits = trimmed.replace(/\D/g, "");
    if (!digits) return "";
    if (trimmed.startsWith("+")) return "+" + digits;
    if (digits.length === 10) return "+91" + digits;
    if (digits.length === 11 && digits.startsWith("0")) return "+91" + digits.slice(1);
    return digits;
  }

  function renderClinicContact() {
    const savedNumber = localStorage.getItem(CLINIC_PHONE_KEY) || "";
    const input = one("#clinicContactNumber");
    if (input && input.value !== savedNumber) input.value = savedNumber;

    const patientContact = one("#clinicContactPatient");
    if (!savedNumber) {
      patientContact.innerHTML = '<span class="contact-missing">' + escapeHtml(appText("clinicNumberMissing")) + "</span>";
      return;
    }

    const dialNumber = phoneLinkValue(savedNumber);
    patientContact.innerHTML = '<a class="contact-link" href="tel:' + escapeHtml(dialNumber) + '">' + escapeHtml(appText("callClinic")) + ": "
      + escapeHtml(savedNumber) + "</a>";
  }

  function render() {
    records = readRecords();
    renderPatientAppointments();
    renderFollowups();
    renderClinicContact();
  }

 

  async function showRole(role) {
    if (role !== "patient" && role !== "clinic") return;
    if (role === "clinic") {
      const token = getStoredToken();
      if (token) {
        try {
          if (!staffAuthenticated) {
            await apiRequest("/auth/me");
            staffAuthenticated = true;
          }
          await loadClinicAppointments();
          localStorage.setItem(ROLE_KEY, "clinic");
          setScreen("clinic");
          const clinicView = one("#clinicView");
          clinicView.setAttribute("tabindex", "-1");
          clinicView.focus({ preventScroll: true });
          return;
        } catch {
          staffAuthenticated = false;
          clearStoredToken();
          localStorage.removeItem(ROLE_KEY);
        }
      }
      resetStaffLoginForm();
      setScreen("staff-login");
      one("#staffUsername").focus({ preventScroll: true });
      return;
    }

    localStorage.setItem(ROLE_KEY, "patient");
    setScreen("patient");
    render();
    checkForDueAppointments();

    const view = one("#patientView");
    view.setAttribute("tabindex", "-1");
    view.focus({ preventScroll: true });
  }


  function showUploadResults(accepted, errors) {
    pendingUpload = accepted;
    uploadPreview.classList.remove("is-hidden");
    confirmUpload.classList.toggle("is-hidden", accepted.length === 0);

    const errorText = errors.length
      ? '<div class="upload-status error">' + errors.map(escapeHtml).join("<br>") + "</div>"
      : "";
    uploadStatus.innerHTML = new Intl.NumberFormat(appLanguage()).format(accepted.length) + " " + appText("appointments") + " " + appText("rowsReady")
      + (errors.length ? " " + new Intl.NumberFormat(appLanguage()).format(errors.length) + " " + appText("rowsNeedFix") : " " + appText("allPassed"))
      + errorText;

    if (!accepted.length) {
      uploadPreview.innerHTML = '<div class="preview-row"><strong>' + escapeHtml(appText("noRowsReady")) + '</strong><span>' + escapeHtml(appText("correctRows")) + "</span></div>";
      return;
    }

    uploadPreview.innerHTML = accepted.map((record) => (
      '<div class="preview-row">'
      + "<strong>" + escapeHtml(record.name) + " · " + escapeHtml(appText("age")) + " " + escapeHtml(record.age) + "</strong>"
      + "<span>" + escapeHtml(record.phone) + " · " + escapeHtml(appText("language")) + ": " + escapeHtml(record.languageName) + "</span>"
      + "<span>" + escapeHtml(formatDate(record.when))
      + (record.bring ? " · " + escapeHtml(appText("bring")) + ": " + escapeHtml(record.bring) : "") + "</span>"
      + "</div>"
    )).join("");
  }

  async function handleUpload(file) {
    if (!file) return;
    uploadStatus.classList.remove("error");
    uploadStatus.textContent = appText("readingRows");
    uploadPreview.classList.add("is-hidden");
    confirmUpload.classList.add("is-hidden");

    let rows;
    try {
      rows = parseCsv(await file.text());
    } catch {
      uploadStatus.classList.add("error");
      uploadStatus.textContent = appText("fileReadError");
      return;
    }

    if (!rows.length) {
      uploadStatus.classList.add("error");
      uploadStatus.textContent = appText("emptyCsvError");
      return;
    }

    const accepted = [];
    const errors = [];
    rows.forEach((row, index) => {
      const result = validateRow(row, index + 2);
      if (result.error) errors.push(result.error);
      else accepted.push(result.record);
    });

    showUploadResults(accepted, errors);
  }

 
  async function confirmAppointments() {
    if (!pendingUpload.length) return;
    confirmUpload.disabled = true;
    uploadStatus.textContent = "Saving appointments to the clinic server…";

    try {
      const appointments = pendingUpload.map((source) => {
        const when = new Date(source.when);
        if (Number.isNaN(when.getTime())) {
          throw new Error("An appointment has an invalid date or time.");
        }
        const timestamp = when.toISOString();

        return {
          name: source.name,
          age: Number(source.age),
          language: source.language,
          phone: normalizePhone(source.phone),
          date: timestamp.slice(0, 10),
          time: timestamp.slice(11, 16),
          bring: source.bring || ""
        };
      });

      const result = await apiRequest("/appointments/bulk", {
        method: "POST",
        body: JSON.stringify({ appointments })
      });

      await loadClinicAppointments();

      uploadStatus.textContent =
        result.inserted + " appointment(s) saved to the server; " +
        result.duplicates + " duplicate(s) skipped." +
        (result.invalid.length
          ? " " + result.invalid.length + " row(s) need correction."
          : "");

      uploadPreview.classList.add("is-hidden");
      confirmUpload.classList.add("is-hidden");
      uploadInput.value = "";
      pendingUpload = [];
      showToast(appText("uploadToast"));
    } catch (error) {
      uploadStatus.classList.add("error");
      uploadStatus.textContent = error.message;
    } finally {
      confirmUpload.disabled = false;
    }
  }


  function requestAlarmPermissions() {
    const AudioConstructor = window.AudioContext || window.webkitAudioContext;
    if (AudioConstructor && !audioContext) audioContext = new AudioConstructor();
    if (audioContext && audioContext.state === "suspended") audioContext.resume();

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        if (permission === "denied") showToast(NOTIFICATION_PERMISSION_COPY[appLanguage()]);
      }).catch(() => showToast(NOTIFICATION_PERMISSION_COPY[appLanguage()]));
    } else if ("Notification" in window && Notification.permission === "denied") {
      showToast(NOTIFICATION_PERMISSION_COPY[appLanguage()]);
    }

    localStorage.setItem("carevoice_alarm_enabled", "true");
    showToast(appText("alarmEnabledToast"));
    if (findSpeechVoice(appLanguage())) speak(appText("voiceAlarmReady"), appLanguage());
    else if (!("speechSynthesis" in window)) showToast(appText("voiceUnavailable", appLanguage()));
    else showToast(appText("voiceMissing", appLanguage()));
  }

  function playAlarmBeep() {
    if (!audioContext) return;
    if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
    if (audioContext.state !== "running") return;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.32);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.34);
  }

  function speakAlarmReminder(record) {
    if (activeAlarmId !== record.id || speechIsPlaying) return;
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      if (alarmVoiceWarningForId !== record.id) {
        alarmVoiceWarningForId = record.id;
        showToast(appText("voiceUnavailable", appLanguage()));
      }
      return;
    }
    if (!findSpeechVoice(appLanguage())) {
      if (alarmVoiceWarningForId !== record.id) {
        alarmVoiceWarningForId = record.id;
        showToast(appText("voiceMissing", appLanguage()));
      }
      return;
    }
    speechIsPlaying = true;
    const spoken = speak(spokenReminder(record), appLanguage(), () => {
      speechIsPlaying = false;
    });
    if (!spoken) speechIsPlaying = false;
  }

  function openAlarm(record, startedAt = Date.now()) {
    if (activeAlarmId) return;
    activeAlarmId = record.id;
    record.status = "ringing";
    record.alarmStartedAt = new Date(startedAt).toISOString();
    saveRecords();
    syncRecordStatus(record, "ringing");

    one("#alarmDetails").innerHTML = "<p><b>" + escapeHtml(appText("appointment")) + ":</b> "
      + escapeHtml(formatDate(record.when)) + "</p>"
      + (record.bring ? "<p><b>" + escapeHtml(appText("bring")) + ":</b> " + escapeHtml(record.bring) + "</p>" : "")
      + "<p><b>" + escapeHtml(appText("language")) + ":</b> " + escapeHtml(languageName(appLanguage())) + "</p>";
    one("#alarmCountdown").textContent = appText("ringingTen");
    alarmDialog.classList.remove("is-hidden");

    playAlarmBeep();
    speakAlarmReminder(record);
    alarmIntervals.push(setInterval(playAlarmBeep, ALARM_BEEP_MS));
    alarmIntervals.push(setInterval(() => speakAlarmReminder(record), SPOKEN_REPEAT_MS));
    alarmIntervals.push(setInterval(updateAlarmCountdown, 1000));
    const remainingMs = window.CareVoiceCore.inspectAlarm(record).remainingMs;
    alarmIntervals.push(setTimeout(() => endAlarmWithoutResponse(record), remainingMs));

    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(appText("notificationTitle"), {
          body: appText("notificationBody"),
          tag: "carevoice-" + record.id,
        });
      } catch {
        // The on-page alarm remains available if desktop notifications fail.
      }
    }
    render();
  }

  function updateAlarmCountdown() {
    const record = records.find((item) => item.id === activeAlarmId);
    if (!record || !record.alarmStartedAt) return;
    const elapsed = Date.now() - new Date(record.alarmStartedAt).getTime();
    const remaining = Math.max(0, Math.ceil((ALARM_LENGTH_MS - elapsed) / 1000));
    const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
    const seconds = String(remaining % 60).padStart(2, "0");
    one("#alarmCountdown").textContent = appText("alarmEnds") + " " + minutes + ":" + seconds;
  }

  function clearAlarmSignals() {
    alarmIntervals.forEach((timer) => {
      clearInterval(timer);
      clearTimeout(timer);
    });
    alarmIntervals = [];
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speechIsPlaying = false;
  }

  function acknowledgeAlarm() {
    const record = records.find((item) => item.id === activeAlarmId);
    if (!window.CareVoiceCore.acknowledge(record)) return;
    clearAlarmSignals();
    activeAlarmId = null;
    alarmDialog.classList.add("is-hidden");
    saveRecords();
    syncRecordStatus(record, "acknowledged");
    render();
    alarmVoiceWarningForId = null;
    speak(spokenReminder(record), appLanguage());
    showToast(appText("thankYou"));
  }

  function notifyClinic(record) {
    if (!window.CareVoiceCore.claimNoResponseNotification(record)) return;
    saveRecords();
    const message = appText("noResponseFrom") + " " + record.name + ". " + appText("pleaseCall") + " " + record.phone + ".";
    showToast(appText("missedToast"));
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(appText("followupTitle"), {
          body: message,
          tag: "carevoice-followup-" + record.id,
        });
      } catch {
        // The clinic dashboard still shows the follow-up alert.
      }
    }
  }

  function endAlarmWithoutResponse(record) {
    if (activeAlarmId !== record.id) return;
    const currentRecord = records.find((item) => item.id === record.id);
    if (!currentRecord) return;
    clearAlarmSignals();
    activeAlarmId = null;
    const startedAt = new Date(currentRecord.alarmStartedAt).getTime();
    window.CareVoiceCore.markNoResponse(currentRecord, startedAt + ALARM_LENGTH_MS);
    alarmDialog.classList.add("is-hidden");
    saveRecords();
    syncRecordStatus(currentRecord, "missed");
    render();
    notifyClinic(currentRecord);
  }

  function checkForDueAppointments() {
    if (!selectedHelpLanguage() || !one("#languagePrompt").classList.contains("is-hidden")) return;
    recoverInterruptedAlarms();
    if (currentRole !== "patient" || activeAlarmId) return;
    const now = Date.now();
    const due = patientRecords().find((record) => {
      if (!["scheduled", "ringing"].includes(record.status)) return false;
      return window.CareVoiceCore.inspectAlarm(record, now).action === "ring";
    });
    if (due) {
      const state = window.CareVoiceCore.inspectAlarm(due, now);
      openAlarm(due, state.startedAt);
    }
  }

  async function markClinicContacted(recordId) {
    const record = records.find((item) => item.id === recordId);
    if (!record || record.status !== "missed") return;
    try {
      await apiRequest("/appointments/" + encodeURIComponent(recordId) + "/followup", { method: "PATCH" });
      record.status = "contacted";
      record.contactedAt = new Date().toISOString();
      saveRecords();
      render();
      showToast(appText("followupMarked"));
    } catch (error) {
      showToast(error.message);
    }
  }

  function recoverInterruptedAlarms() {
    let changed = false;
    const now = Date.now();
    records.forEach((record) => {
      if (!["scheduled", "ringing"].includes(record.status)) return;
      const state = window.CareVoiceCore.inspectAlarm(record, now);
      if (state.action === "missed") {
        changed = window.CareVoiceCore.markNoResponse(record, now) || changed;
        if (record.status === "missed" && record.id === activeAlarmId) {
          clearAlarmSignals();
          activeAlarmId = null;
          alarmDialog.classList.add("is-hidden");
        }
      }
      if (record.status === "missed" && !record.followupNotifiedAt) {
        changed = true;
      }
    });
    if (changed) {
      saveRecords();
      records.filter((record) => record.status === "missed").forEach((record) => syncRecordStatus(record, "missed"));
      render();
    }
    records.filter((record) => record.status === "missed" && !record.followupNotifiedAt).forEach(notifyClinic);
  }

  function showRoleClick(event) {
    const button = event.target.closest("[data-role]");
    if (!button) return;
    showRole(button.dataset.role);
  }

  function openRolePicker() {
    resetStaffLoginForm();
    setScreen("role");
    rolePrompt.querySelector("[data-role='patient']").focus({ preventScroll: true });
  }

  function openLanguageSettings() {
    if (currentScreen === "clinic" || currentScreen === "patient" || currentScreen === "role") {
      languageReturnScreen = currentScreen;
    }
    setScreen("language");
    one("#appLanguage").focus({ preventScroll: true });
  }

  function setOnboardingBackgroundInert(isInert) {
    document.querySelector("header").inert = isInert;
    document.querySelector("main").inert = isInert;
    one("#helpToggle").inert = isInert;
  }

  async function shareAppLink() {
    const link = window.location.href;
    if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
      showToast(appText("localLinkWarning"));
      return;
    }
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: link });
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(link);
        showToast(appText("copiedLink"));
      } else {
        showToast(link);
      }
    } catch (error) {
      if (error?.name !== "AbortError") showToast(link);
    }
  }

  async function installApp() {
    if (installPromptEvent) {
      installPromptEvent.prompt();
      await installPromptEvent.userChoice;
      installPromptEvent = null;
      return;
    }
    showToast(appText("installHelp"));
  }

  function handleFollowupClick(event) {
    const button = event.target.closest("[data-contacted]");
    if (button) markClinicContacted(button.dataset.contacted);
  }

  async function findPatientAppointments() {
    const phone = normalizePhone(patientPhone.value);
    if (phone.length !== 10) {
      showToast(appText("badPatientPhone"));
      return;
    }
    localStorage.setItem(PHONE_KEY, patientPhone.value.trim());
    patientAppointments.innerHTML = '<div class="empty-state">Loading appointments…</div>';
    try {
      const result = await apiRequest("/patient/appointments", {
        method: "POST", body: JSON.stringify({ phone })
      });
      // Keep the server results in local storage before render(), because render()
      // reloads records from local storage and otherwise discards the fetched results.
      records = result.appointments.map((row) => fromApiRecord({ ...row, phone }));
      saveRecords();
      render();
      if (result.demoLookup) {
        one("#patientNotice").textContent = result.notice;
      }
    } catch (error) {
      patientAppointments.innerHTML = '<div class="empty-state">' + escapeHtml(error.message) + '</div>';
    }
  }

  function saveClinicContact(event) {
    event.preventDefault();
    const number = one("#clinicContactNumber").value.trim();
    const digitCount = number.replace(/\D/g, "").length;
    if (digitCount < 10 || digitCount > 15) {
      showToast(appText("badClinicPhone"));
      return;
    }
    localStorage.setItem(CLINIC_PHONE_KEY, number);
    renderClinicContact();
    showToast(appText("savedClinicPhone"));
  }

  const HELP_COPY = {
    "en-IN": {
      greetingPatient: "Hello! Ask by speaking or typing. I can help you find appointments, hear or stop reminders, and contact your clinic.",
      greetingClinic: "Hello! Ask by speaking or typing. I can help with appointment uploads, patient lookup, alarms, and follow-up alerts.",
      medical: "I can help with using CareVoice, but not with health advice. Please call your clinic using the Clinic contact card.",
      uploadClinic: "In Clinic staff view, choose an appointment CSV. It needs name, age, language, phone, date, time, and bring columns. Review the rows, then confirm.",
      uploadPatient: "Only clinic staff upload appointment lists. Your clinic uploads the CSV; then enter the phone number they used and tap Find appointments.",
      followup: "If a patient does not acknowledge within 10 minutes, the appointment appears in Clinic follow-up alerts. Staff can call the patient and mark the follow-up done.",
      contactClinic: "In Clinic staff view, save the number in the Clinic phone for patient questions card. Patients can then tap Call clinic.",
      contactPatient: "Use the Clinic contact card to call. If no number appears, ask clinic staff to add it in Clinic staff view.",
      alarmClinic: "At the appointment time, the open patient page beeps and speaks the details for up to 10 minutes. The patient taps the stop button after listening.",
      alarmPatient: "Tap Enable alarm sound once and keep this page open. When it rings, listen to the details, then tap I heard the reminder. It rings for up to 10 minutes.",
      findClinic: "After confirming an upload, switch to Patient view, enter the phone number from the CSV, and tap Find appointments to preview the patient view.",
      findPatient: "Enter the phone number your clinic used, then tap Find appointments. This demo shares data only in this browser.",
      closed: "This prototype can ring only while the CareVoice page is open. Reminders while the app is closed need a secure server and an automated calling service.",
      data: "Demo appointments are stored in this browser only and do not sync to another device. Use fictional patient details.",
      login: "Use the Patient and Clinic staff buttons near the top to switch views. This prototype does not have separate sign-in accounts.",
      general: "I can help with appointment uploads, patient lookup, alarms, clinic contact, and follow-up alerts. I answer app-use questions, not medical questions.",
      listen: "Listening. Speak your question now.",
      noMic: "Voice input is not available in this browser. You can type your question instead.",
      micError: "I could not hear that. Check microphone permission or type your question.",
      voiceOn: "Voice replies: On",
      voiceOff: "Voice replies: Off",
      appOnly: "App help only. For health questions, contact your clinic.",
    },
    "ta-IN": {
      greetingPatient: "வணக்கம்! பேசியும் தட்டச்சு செய்தும் கேட்கலாம். சந்திப்பைக் கண்டுபிடிக்கவும், நினைவூட்டலைக் கேட்கவும், நிறுத்தவும், மருத்துவமனையைத் தொடர்புகொள்ளவும் உதவுவேன்.",
      greetingClinic: "வணக்கம்! பேசியும் தட்டச்சு செய்தும் கேட்கலாம். சந்திப்பு பட்டியல் பதிவேற்றம், நோயாளி தேடல், அலாரம், தொடர்ந்து தொடர்புகொள்வது ஆகியவற்றில் உதவுவேன்.",
      medical: "CareVoice பயன்பாட்டைப் பற்றி உதவுவேன்; மருத்துவ ஆலோசனை வழங்க முடியாது. மருத்துவமனை தொடர்பு அட்டையில் உள்ள எண்ணை அழைக்கவும்.",
      uploadClinic: "Clinic staff பகுதியில் சந்திப்பு CSV கோப்பைத் தேர்வு செய்யுங்கள். பெயர், வயது, மொழி, தொலைபேசி, தேதி, நேரம், கொண்டு வர வேண்டியவை என்ற பத்திகள் தேவை. சரிபார்த்த பிறகு உறுதிப்படுத்துங்கள்.",
      uploadPatient: "சந்திப்பு பட்டியலை மருத்துவமனை பணியாளர்கள் மட்டுமே பதிவேற்றுவார்கள். பிறகு அவர்கள் பயன்படுத்திய தொலைபேசி எண்ணை உள்ளிட்டு Find appointments என்பதைத் தட்டுங்கள்.",
      followup: "10 நிமிடங்களுக்குள் நோயாளி உறுதிப்படுத்தாவிட்டால், Clinic follow-up alerts பகுதியில் சந்திப்பு தோன்றும். பணியாளர்கள் அழைத்து, தொடர்ந்து தொடர்பை முடித்ததாகக் குறிக்கலாம்.",
      contactClinic: "Clinic staff பகுதியில் Clinic phone அட்டையில் எண்ணைச் சேமிக்கவும். பிறகு நோயாளிகள் Call clinic என்பதைத் தட்டலாம்.",
      contactPatient: "Clinic contact அட்டையில் உள்ள எண்ணை அழைக்கவும். எண் இல்லையெனில், Clinic staff பகுதியில் சேர்க்கச் சொல்லுங்கள்.",
      alarmClinic: "சந்திப்பு நேரத்தில் நோயாளியின் பக்கம் திறந்திருந்தால், 10 நிமிடங்கள் வரை ஒலி எழுப்பி விவரங்களைச் சொல்லும். கேட்ட பிறகு நோயாளி நிறுத்தும் பொத்தானைத் தட்டுவார்.",
      alarmPatient: "Enable alarm sound என்பதை ஒருமுறை தட்டி இந்தப் பக்கத்தைத் திறந்தே வைத்திருங்கள். ஒலி வந்ததும் விவரங்களைக் கேட்டு I heard the reminder என்பதைத் தட்டுங்கள். 10 நிமிடங்கள் வரை ஒலிக்கும்.",
      findClinic: "பதிவேற்றத்தை உறுதிப்படுத்திய பிறகு Patient view-க்கு மாறி, CSV-யில் உள்ள தொலைபேசி எண்ணை உள்ளிட்டு Find appointments என்பதைத் தட்டுங்கள்.",
      findPatient: "மருத்துவமனை பயன்படுத்திய தொலைபேசி எண்ணை உள்ளிட்டு Find appointments என்பதைத் தட்டுங்கள். இந்தச் சோதனை செயலியில் தரவு இந்த உலாவியில் மட்டுமே பகிரப்படும்.",
      closed: "CareVoice பக்கம் திறந்திருக்கும்போது மட்டுமே இந்தச் சோதனை அலாரம் ஒலிக்கும். செயலி மூடியிருந்தாலும் நினைவூட்ட, பாதுகாப்பான சேவையகமும் தானியங்கி அழைப்பு சேவையும் தேவை.",
      data: "சோதனை சந்திப்பு விவரங்கள் இந்த உலாவியில் மட்டுமே இருக்கும்; வேறு சாதனத்துடன் ஒத்திசைக்கப்படாது. கற்பனை நோயாளர் விவரங்களைப் பயன்படுத்துங்கள்.",
      login: "மேலே உள்ள Patient மற்றும் Clinic staff பொத்தான்களைப் பயன்படுத்தி பார்வையை மாற்றுங்கள். இந்தச் சோதனை செயலியில் தனித்தனி உள்நுழைவுகள் இல்லை.",
      general: "பட்டியல் பதிவேற்றம், நோயாளி தேடல், அலாரம், மருத்துவமனை தொடர்பு, தொடர்ந்து தொடர்புகொள்வது ஆகியவற்றில் உதவுவேன். செயலி பயன்பாட்டுக்கான உதவி மட்டுமே; மருத்துவ ஆலோசனை இல்லை.",
      listen: "கேட்கிறேன். உங்கள் கேள்வியைப் பேசுங்கள்.", noMic: "இந்த உலாவியில் குரல் உள்ளீடு இல்லை. கேள்வியைத் தட்டச்சு செய்யலாம்.", micError: "கேள்வியைக் கேட்க முடியவில்லை. மைக்ரோஃபோன் அனுமதியைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.", voiceOn: "குரல் பதில்: இயக்கம்", voiceOff: "குரல் பதில்: நிறுத்தம்", appOnly: "செயலி பயன்பாட்டுக்கான உதவி மட்டுமே. உடல்நலக் கேள்விகளுக்கு மருத்துவமனையைத் தொடர்புகொள்ளவும்.",
    },
    "hi-IN": {
      greetingPatient: "नमस्ते! बोलकर या लिखकर पूछें। मैं अपॉइंटमेंट ढूँढने, रिमाइंडर सुनने या रोकने और क्लिनिक से संपर्क करने में मदद कर सकता हूँ।",
      greetingClinic: "नमस्ते! बोलकर या लिखकर पूछें। मैं अपॉइंटमेंट सूची अपलोड, मरीज खोज, अलार्म और फॉलो-अप में मदद कर सकता हूँ।",
      medical: "मैं CareVoice ऐप चलाने में मदद कर सकता हूँ, स्वास्थ्य सलाह नहीं दे सकता। कृपया क्लिनिक संपर्क कार्ड पर दिए नंबर पर कॉल करें।",
      uploadClinic: "Clinic staff दृश्य में अपॉइंटमेंट CSV चुनें। इसमें name, age, language, phone, date, time और bring कॉलम होने चाहिए। पंक्तियाँ जाँचकर पुष्टि करें।",
      uploadPatient: "अपॉइंटमेंट सूची केवल क्लिनिक कर्मचारी अपलोड करते हैं। फिर क्लिनिक वाला फोन नंबर डालकर Find appointments दबाएँ।",
      followup: "यदि मरीज 10 मिनट में पुष्टि नहीं करता, तो अपॉइंटमेंट Clinic follow-up alerts में दिखेगा। कर्मचारी कॉल करके फॉलो-अप पूरा कर सकते हैं।",
      contactClinic: "Clinic staff दृश्य में Clinic phone कार्ड पर नंबर सेव करें। फिर मरीज Call clinic दबा सकते हैं।",
      contactPatient: "Clinic contact कार्ड से कॉल करें। नंबर न दिखे तो क्लिनिक कर्मचारी से Clinic staff दृश्य में जोड़ने को कहें।",
      alarmClinic: "अपॉइंटमेंट के समय मरीज का पेज खुला हो तो अलार्म 10 मिनट तक बजेगा और जानकारी बोलेगा। सुनने के बाद मरीज रोकने का बटन दबाता है।",
      alarmPatient: "Enable alarm sound एक बार दबाएँ और पेज खुला रखें। अलार्म पर जानकारी सुनें, फिर I heard the reminder दबाएँ। यह 10 मिनट तक बजेगा।",
      findClinic: "अपलोड की पुष्टि के बाद Patient view पर जाएँ, CSV वाला फोन नंबर डालें और मरीज का दृश्य देखने के लिए Find appointments दबाएँ।",
      findPatient: "क्लिनिक द्वारा इस्तेमाल किया गया फोन नंबर डालें और Find appointments दबाएँ। इस डेमो में डेटा इसी ब्राउज़र में साझा होता है।",
      closed: "यह डेमो तभी अलार्म बजा सकता है जब CareVoice पेज खुला हो। ऐप बंद होने पर रिमाइंडर के लिए सुरक्षित सर्वर और स्वचालित कॉल सेवा चाहिए।",
      data: "डेमो अपॉइंटमेंट इसी ब्राउज़र में सेव होते हैं और दूसरे डिवाइस से सिंक नहीं होते। मरीजों के लिए काल्पनिक जानकारी इस्तेमाल करें।",
      login: "दृश्य बदलने के लिए ऊपर Patient और Clinic staff बटन दबाएँ। इस डेमो में अलग-अलग लॉगिन खाते नहीं हैं।",
      general: "मैं अपॉइंटमेंट अपलोड, मरीज खोज, अलार्म, क्लिनिक संपर्क और फॉलो-अप में मदद करता हूँ। मैं ऐप के बारे में बताता हूँ, चिकित्सा सलाह नहीं देता।",
      listen: "सुन रहा हूँ। अपना सवाल बोलें।", noMic: "इस ब्राउज़र में आवाज़ से सवाल उपलब्ध नहीं है। आप लिखकर पूछ सकते हैं।", micError: "आवाज़ समझ नहीं आई। माइक्रोफ़ोन अनुमति जाँचें या लिखकर पूछें।", voiceOn: "आवाज़ में जवाब: चालू", voiceOff: "आवाज़ में जवाब: बंद", appOnly: "ऐप चलाने में सहायता। स्वास्थ्य संबंधी प्रश्नों के लिए अपने क्लिनिक से संपर्क करें।",
    },
    "te-IN": {
      greetingPatient: "నమస్కారం! మాట్లాడి లేదా టైప్ చేసి అడగండి. అపాయింట్‌మెంట్ కనుగొనడం, రిమైండర్ వినడం లేదా ఆపడం, క్లినిక్‌ను సంప్రదించడంలో సహాయం చేస్తాను.",
      greetingClinic: "నమస్కారం! మాట్లాడి లేదా టైప్ చేసి అడగండి. అపాయింట్‌మెంట్ జాబితా అప్‌లోడ్, రోగి శోధన, అలారం, ఫాలో-అప్‌లో సహాయం చేస్తాను.",
      medical: "CareVoice వాడటంలో సహాయం చేస్తాను, వైద్య సలహా ఇవ్వలేను. క్లినిక్ కాంటాక్ట్ కార్డ్‌లోని నంబర్‌కు కాల్ చేయండి.",
      uploadClinic: "Clinic staff వీక్షణలో అపాయింట్‌మెంట్ CSV ఎంచుకోండి. పేరు, వయస్సు, భాష, ఫోన్, తేదీ, సమయం, తీసుకురావాల్సినవి అనే కాలమ్‌లు ఉండాలి. పరిశీలించి నిర్ధారించండి.", uploadPatient: "అపాయింట్‌మెంట్ జాబితాను క్లినిక్ సిబ్బంది మాత్రమే అప్‌లోడ్ చేస్తారు. వారు ఉపయోగించిన ఫోన్ నంబర్‌ను నమోదు చేసి Find appointments నొక్కండి.",
      followup: "రోగి 10 నిమిషాల్లో స్పందించకపోతే Clinic follow-up alerts‌లో అపాయింట్‌మెంట్ కనిపిస్తుంది. సిబ్బంది కాల్ చేసి ఫాలో-అప్ పూర్తయిందని గుర్తించవచ్చు.", contactClinic: "Clinic staff‌లో Clinic phone కార్డ్‌లో నంబర్ సేవ్ చేయండి. తర్వాత రోగులు Call clinic నొక్కవచ్చు.", contactPatient: "Clinic contact కార్డ్‌లోని నంబర్‌కు కాల్ చేయండి. నంబర్ లేకపోతే సిబ్బందిని జోడించమని అడగండి.",
      alarmClinic: "అపాయింట్‌మెంట్ సమయంలో రోగి పేజీ తెరిచి ఉంటే, 10 నిమిషాల వరకు అలారం మోగి వివరాలు చెబుతుంది. విన్న తర్వాత రోగి ఆపు బటన్ నొక్కాలి.", alarmPatient: "Enable alarm sound‌ను ఒకసారి నొక్కి ఈ పేజీని తెరిచి ఉంచండి. అలారం వచ్చినప్పుడు వివరాలు విని I heard the reminder నొక్కండి. ఇది 10 నిమిషాల వరకు మోగుతుంది.",
      findClinic: "అప్‌లోడ్ నిర్ధారించిన తర్వాత Patient view‌కు మారి, CSVలోని ఫోన్ నంబర్‌ను నమోదు చేసి Find appointments నొక్కండి.", findPatient: "క్లినిక్ ఉపయోగించిన ఫోన్ నంబర్‌ను నమోదు చేసి Find appointments నొక్కండి. ఈ డెమోలో డేటా ఈ బ్రౌజర్‌లోనే ఉంటుంది.", closed: "CareVoice పేజీ తెరిచి ఉన్నప్పుడే ఈ డెమో అలారం మోగుతుంది. యాప్ మూసి ఉన్నప్పుడు రిమైండర్ కోసం సురక్షిత సర్వర్, ఆటోమేటెడ్ కాలింగ్ సేవ అవసరం.", data: "డెమో అపాయింట్‌మెంట్‌లు ఈ బ్రౌజర్‌లోనే నిల్వ ఉంటాయి; మరో పరికరానికి సమకాలీకరించబడవు. కల్పిత రోగి వివరాలు వాడండి.", login: "వీక్షణ మార్చడానికి పై Patient, Clinic staff బటన్‌లను ఉపయోగించండి. ఈ డెమోలో ప్రత్యేక లాగిన్ ఖాతాలు లేవు.", general: "అపాయింట్‌మెంట్ అప్‌లోడ్, రోగి శోధన, అలారం, క్లినిక్ సంప్రదింపు, ఫాలో-అప్‌లో సహాయం చేస్తాను. యాప్ వాడకం గురించి మాత్రమే; వైద్య సలహా కాదు.",
      listen: "వింటున్నాను. మీ ప్రశ్న చెప్పండి.", noMic: "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు. టైప్ చేయవచ్చు.", micError: "మీ మాట వినలేకపోయాను. మైక్రోఫోన్ అనుమతి చూడండి లేదా టైప్ చేయండి.", voiceOn: "వాయిస్ సమాధానాలు: ఆన్", voiceOff: "వాయిస్ సమాధానాలు: ఆఫ్", appOnly: "యాప్ వాడకం గురించి మాత్రమే. ఆరోగ్య ప్రశ్నలకు క్లినిక్‌ను సంప్రదించండి.",
    },
    "kn-IN": {
      greetingPatient: "ನಮಸ್ಕಾರ! ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ. ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಹುಡುಕಲು, ಜ್ಞಾಪನೆ ಕೇಳಲು ಅಥವಾ ನಿಲ್ಲಿಸಲು, ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.", greetingClinic: "ನಮಸ್ಕಾರ! ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ. ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಪಟ್ಟಿ ಅಪ್‌ಲೋಡ್, ರೋಗಿ ಹುಡುಕಾಟ, ಅಲಾರಂ ಮತ್ತು ಫಾಲೋ-ಅಪ್‌ಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ.",
      medical: "CareVoice ಬಳಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ; ವೈದ್ಯಕೀಯ ಸಲಹೆ ನೀಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕ ಕಾರ್ಡ್‌ನ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.", uploadClinic: "Clinic staff ದೃಶ್ಯದಲ್ಲಿ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ CSV ಆಯ್ಕೆಮಾಡಿ. name, age, language, phone, date, time, bring ಕಾಲಮ್‌ಗಳು ಬೇಕು. ಪರಿಶೀಲಿಸಿ ದೃಢೀಕರಿಸಿ.", uploadPatient: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಪಟ್ಟಿಯನ್ನು ಕ್ಲಿನಿಕ್ ಸಿಬ್ಬಂದಿ ಮಾತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡುತ್ತಾರೆ. ಅವರು ಬಳಸಿದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ Find appointments ಒತ್ತಿ.",
      followup: "ರೋಗಿ 10 ನಿಮಿಷಗಳಲ್ಲಿ ದೃಢೀಕರಿಸದಿದ್ದರೆ Clinic follow-up alerts‌ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ. ಸಿಬ್ಬಂದಿ ಕರೆ ಮಾಡಿ ಫಾಲೋ-ಅಪ್ ಮುಗಿದಿದೆ ಎಂದು ಗುರುತಿಸಬಹುದು.", contactClinic: "Clinic staff ದೃಶ್ಯದಲ್ಲಿರುವ Clinic phone ಕಾರ್ಡ್‌ನಲ್ಲಿ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿ. ರೋಗಿಗಳು ನಂತರ Call clinic ಒತ್ತಬಹುದು.", contactPatient: "Clinic contact ಕಾರ್ಡ್‌ನಿಂದ ಕರೆ ಮಾಡಿ. ಸಂಖ್ಯೆ ಇಲ್ಲದಿದ್ದರೆ ಸಿಬ್ಬಂದಿಗೆ ಸೇರಿಸಲು ಹೇಳಿ.",
      alarmClinic: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಸಮಯದಲ್ಲಿ ರೋಗಿಯ ಪುಟ ತೆರೆದಿದ್ದರೆ 10 ನಿಮಿಷಗಳವರೆಗೆ ಅಲಾರಂ ಬಾರಿಸಿ ವಿವರಗಳನ್ನು ಹೇಳುತ್ತದೆ. ಕೇಳಿದ ನಂತರ ರೋಗಿ ನಿಲ್ಲಿಸುವ ಗುಂಡಿ ಒತ್ತಬೇಕು.", alarmPatient: "Enable alarm sound ಒಮ್ಮೆ ಒತ್ತಿ ಪುಟವನ್ನು ತೆರೆದಿಡಿ. ಅಲಾರಂ ಬಂದಾಗ ವಿವರ ಕೇಳಿ I heard the reminder ಒತ್ತಿ. ಇದು 10 ನಿಮಿಷಗಳವರೆಗೆ ಬಾರಿಸುತ್ತದೆ.",
      findClinic: "ಅಪ್‌ಲೋಡ್ ದೃಢಪಡಿಸಿದ ನಂತರ Patient view‌ಗೆ ಬದಲಿಸಿ, CSVಯ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ Find appointments ಒತ್ತಿ.", findPatient: "ಕ್ಲಿನಿಕ್ ಬಳಸಿದ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ Find appointments ಒತ್ತಿ. ಈ ಡೆಮೊದಲ್ಲಿ ಡೇಟಾ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ.", closed: "CareVoice ಪುಟ ತೆರೆದಿರುವಾಗ ಮಾತ್ರ ಈ ಡೆಮೊ ಅಲಾರಂ ಬಾರಿಸುತ್ತದೆ. ಆ್ಯಪ್ ಮುಚ್ಚಿದಾಗ ಜ್ಞಾಪನೆಗೆ ಸುರಕ್ಷಿತ ಸರ್ವರ್ ಮತ್ತು ಸ್ವಯಂಚಾಲಿತ ಕರೆ ಸೇವೆ ಬೇಕು.", data: "ಡೆಮೊ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ; ಬೇರೆ ಸಾಧನಕ್ಕೆ ಸಿಂಕ್ ಆಗುವುದಿಲ್ಲ. ಕಲ್ಪಿತ ರೋಗಿ ವಿವರ ಬಳಸಿ.", login: "ದೃಶ್ಯ ಬದಲಿಸಲು ಮೇಲಿನ Patient ಮತ್ತು Clinic staff ಗುಂಡಿಗಳನ್ನು ಬಳಸಿ. ಈ ಡೆಮೊದಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಲಾಗಿನ್ ಖಾತೆಗಳಿಲ್ಲ.", general: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಅಪ್‌ಲೋಡ್, ರೋಗಿ ಹುಡುಕಾಟ, ಅಲಾರಂ, ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕ ಮತ್ತು ಫಾಲೋ-ಅಪ್‌ಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ಆ್ಯಪ್ ಬಳಕೆಗೆ ಮಾತ್ರ; ವೈದ್ಯಕೀಯ ಸಲಹೆ ಅಲ್ಲ.",
      listen: "ಕೇಳುತ್ತಿದ್ದೇನೆ. ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಹೇಳಿ.", noMic: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಲಭ್ಯವಿಲ್ಲ. ಟೈಪ್ ಮಾಡಬಹುದು.", micError: "ನಿಮ್ಮ ಮಾತು ಕೇಳಲಾಗಲಿಲ್ಲ. ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", voiceOn: "ಧ್ವನಿ ಉತ್ತರಗಳು: ಆನ್", voiceOff: "ಧ್ವನಿ ಉತ್ತರಗಳು: ಆಫ್", appOnly: "ಆ್ಯಪ್ ಬಳಕೆಗೆ ಮಾತ್ರ ಸಹಾಯ. ಆರೋಗ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕಿಸಿ.",
    },
    "ml-IN": {
      greetingPatient: "നമസ്കാരം! സംസാരിച്ചോ ടൈപ്പ് ചെയ്തോ ചോദിക്കാം. അപ്പോയിന്റ്മെന്റ് കണ്ടെത്താനും ഓർമ്മപ്പെടുത്തൽ കേൾക്കാനും നിർത്താനും ക്ലിനിക്കുമായി ബന്ധപ്പെടാനും സഹായിക്കാം.", greetingClinic: "നമസ്കാരം! സംസാരിച്ചോ ടൈപ്പ് ചെയ്തോ ചോദിക്കാം. അപ്പോയിന്റ്മെന്റ് പട്ടിക അപ്‌ലോഡ്, രോഗിയെ കണ്ടെത്തൽ, അലാറം, തുടർനടപടി എന്നിവയിൽ സഹായിക്കാം.",
      medical: "CareVoice ഉപയോഗിക്കാൻ സഹായിക്കാം; ആരോഗ്യ ഉപദേശം നൽകാനാവില്ല. ക്ലിനിക് കോൺടാക്റ്റ് കാർഡിലുള്ള നമ്പറിൽ വിളിക്കുക.", uploadClinic: "Clinic staff കാഴ്ചയിൽ അപ്പോയിന്റ്മെന്റ് CSV തിരഞ്ഞെടുക്കുക. name, age, language, phone, date, time, bring എന്നീ കോളങ്ങൾ വേണം. പരിശോധിച്ച് സ്ഥിരീകരിക്കുക.", uploadPatient: "അപ്പോയിന്റ്മെന്റ് പട്ടിക ക്ലിനിക് ജീവനക്കാർ മാത്രമാണ് അപ്‌ലോഡ് ചെയ്യുന്നത്. അവർ നൽകിയ ഫോൺ നമ്പർ നൽകി Find appointments അമർത്തുക.",
      followup: "രോഗി 10 മിനിറ്റിനകം സ്ഥിരീകരിച്ചില്ലെങ്കിൽ Clinic follow-up alerts-ൽ കാണിക്കും. ജീവനക്കാർ വിളിച്ച് തുടർനടപടി പൂർത്തിയാക്കാം.", contactClinic: "Clinic staff കാഴ്ചയിലെ Clinic phone കാർഡിൽ നമ്പർ സേവ് ചെയ്യുക. രോഗികൾക്ക് Call clinic അമർത്താം.", contactPatient: "Clinic contact കാർഡിലെ നമ്പറിൽ വിളിക്കുക. നമ്പർ ഇല്ലെങ്കിൽ ജീവനക്കാരോട് ചേർക്കാൻ പറയുക.",
      alarmClinic: "അപ്പോയിന്റ്മെന്റ് സമയത്ത് രോഗിയുടെ പേജ് തുറന്നിരിക്കുകയാണെങ്കിൽ 10 മിനിറ്റ് വരെ അലാറം മുഴങ്ങി വിവരങ്ങൾ പറയും. കേട്ട ശേഷം രോഗി നിർത്താനുള്ള ബട്ടൺ അമർത്തണം.", alarmPatient: "Enable alarm sound ഒരിക്കൽ അമർത്തി പേജ് തുറന്നുവെക്കുക. അലാറം മുഴങ്ങുമ്പോൾ വിവരങ്ങൾ കേട്ട് I heard the reminder അമർത്തുക. 10 മിനിറ്റ് വരെ മുഴങ്ങും.",
      findClinic: "അപ്‌ലോഡ് സ്ഥിരീകരിച്ച ശേഷം Patient view-ലേക്ക് മാറി CSVയിലെ ഫോൺ നമ്പർ നൽകി Find appointments അമർത്തുക.", findPatient: "ക്ലിനിക് നൽകിയ ഫോൺ നമ്പർ നൽകി Find appointments അമർത്തുക. ഈ ഡെമോയിൽ ഡാറ്റ ഈ ബ്രൗസറിൽ മാത്രമാണ്.", closed: "CareVoice പേജ് തുറന്നിരിക്കുമ്പോൾ മാത്രമേ ഈ ഡെമോ അലാറം മുഴങ്ങൂ. ആപ്പ് അടച്ചിരിക്കുമ്പോൾ ഓർമ്മപ്പെടുത്താൻ സുരക്ഷിത സെർവറും ഓട്ടോമാറ്റിക് കോൾ സേവനവും വേണം.", data: "ഡെമോ അപ്പോയിന്റ്മെന്റുകൾ ഈ ബ്രൗസറിൽ മാത്രമാണ്; മറ്റൊരു ഉപകരണത്തിലേക്ക് സിങ്ക് ചെയ്യില്ല. കൽപ്പിത രോഗിവിവരങ്ങൾ ഉപയോഗിക്കുക.", login: "കാഴ്ച മാറ്റാൻ മുകളിലെ Patient, Clinic staff ബട്ടണുകൾ ഉപയോഗിക്കുക. ഈ ഡെമോയിൽ പ്രത്യേക ലോഗിൻ അക്കൗണ്ടുകളില്ല.", general: "അപ്പോയിന്റ്മെന്റ് അപ്‌ലോഡ്, രോഗിയെ കണ്ടെത്തൽ, അലാറം, ക്ലിനിക് ബന്ധപ്പെടൽ, തുടർനടപടി എന്നിവയിൽ സഹായിക്കാം. ആപ്പ് ഉപയോഗത്തെക്കുറിച്ച് മാത്രം; ആരോഗ്യ ഉപദേശമല്ല.",
      listen: "കേൾക്കുന്നു. ചോദ്യം പറയൂ.", noMic: "ഈ ബ്രൗസറിൽ ശബ്ദ ഇൻപുട്ട് ലഭ്യമല്ല. ടൈപ്പ് ചെയ്യാം.", micError: "നിങ്ങളുടെ ചോദ്യം കേൾക്കാനായില്ല. മൈക്രോഫോൺ അനുമതി പരിശോധിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.", voiceOn: "ശബ്ദ മറുപടി: ഓൺ", voiceOff: "ശബ്ദ മറുപടി: ഓഫ്", appOnly: "ആപ്പ് ഉപയോഗ സഹായം മാത്രം. ആരോഗ്യ ചോദ്യങ്ങൾക്ക് ക്ലിനിക്കുമായി ബന്ധപ്പെടുക.",
    },
    "bn-IN": {
      greetingPatient: "নমস্কার! বলে বা লিখে জিজ্ঞাসা করুন। অ্যাপয়েন্টমেন্ট খোঁজা, রিমাইন্ডার শোনা বা থামানো এবং ক্লিনিকে যোগাযোগে সাহায্য করব।", greetingClinic: "নমস্কার! বলে বা লিখে জিজ্ঞাসা করুন। অ্যাপয়েন্টমেন্ট তালিকা আপলোড, রোগী খোঁজা, অ্যালার্ম ও ফলো-আপে সাহায্য করব।",
      medical: "CareVoice ব্যবহার করতে সাহায্য করতে পারি, চিকিৎসার পরামর্শ দিতে পারি না। ক্লিনিক যোগাযোগ কার্ডের নম্বরে ফোন করুন।", uploadClinic: "Clinic staff দৃশ্যে অ্যাপয়েন্টমেন্ট CSV বেছে নিন। name, age, language, phone, date, time, bring কলাম লাগবে। দেখে নিশ্চিত করুন।", uploadPatient: "শুধু ক্লিনিক কর্মীরা অ্যাপয়েন্টমেন্ট তালিকা আপলোড করেন। তাঁদের দেওয়া ফোন নম্বর লিখে Find appointments চাপুন।",
      followup: "রোগী ১০ মিনিটে নিশ্চিত না করলে Clinic follow-up alerts-এ দেখা যাবে। কর্মীরা ফোন করে ফলো-আপ সম্পন্ন করতে পারেন।", contactClinic: "Clinic staff দৃশ্যে Clinic phone কার্ডে নম্বর সংরক্ষণ করুন। রোগীরা Call clinic চাপতে পারবেন।", contactPatient: "Clinic contact কার্ডে থাকা নম্বরে ফোন করুন। নম্বর না থাকলে কর্মীদের যোগ করতে বলুন।",
      alarmClinic: "অ্যাপয়েন্টমেন্টের সময় রোগীর পেজ খোলা থাকলে ১০ মিনিট পর্যন্ত অ্যালার্ম বাজবে এবং তথ্য বলবে। শোনার পর রোগী থামানোর বোতাম চাপবেন।", alarmPatient: "Enable alarm sound একবার চাপুন এবং পেজ খোলা রাখুন। অ্যালার্ম বাজলে তথ্য শুনে I heard the reminder চাপুন। ১০ মিনিট পর্যন্ত বাজবে।",
      findClinic: "আপলোড নিশ্চিত করার পর Patient view-তে যান, CSV-র ফোন নম্বর লিখে Find appointments চাপুন।", findPatient: "ক্লিনিক যে ফোন নম্বর ব্যবহার করেছে সেটি লিখে Find appointments চাপুন। এই ডেমোতে তথ্য এই ব্রাউজারেই থাকে।", closed: "CareVoice পেজ খোলা থাকলেই এই ডেমো অ্যালার্ম বাজাতে পারে। অ্যাপ বন্ধ থাকলে রিমাইন্ডারের জন্য নিরাপদ সার্ভার ও স্বয়ংক্রিয় কল পরিষেবা দরকার।", data: "ডেমোর অ্যাপয়েন্টমেন্ট শুধু এই ব্রাউজারে থাকে, অন্য ডিভাইসে সিঙ্ক হয় না। কাল্পনিক রোগীর তথ্য ব্যবহার করুন।", login: "দৃশ্য বদলাতে উপরের Patient ও Clinic staff বোতাম ব্যবহার করুন। এই ডেমোতে আলাদা লগইন নেই।", general: "অ্যাপয়েন্টমেন্ট আপলোড, রোগী খোঁজা, অ্যালার্ম, ক্লিনিক যোগাযোগ ও ফলো-আপে সাহায্য করি। অ্যাপ ব্যবহারের সাহায্য, চিকিৎসার পরামর্শ নয়।",
      listen: "শুনছি। আপনার প্রশ্ন বলুন।", noMic: "এই ব্রাউজারে ভয়েস ইনপুট নেই। লিখে প্রশ্ন করতে পারেন।", micError: "আপনার কথা বুঝতে পারিনি। মাইক্রোফোন অনুমতি দেখুন বা লিখুন।", voiceOn: "কণ্ঠে উত্তর: চালু", voiceOff: "কণ্ঠে উত্তর: বন্ধ", appOnly: "অ্যাপ ব্যবহারের সাহায্য। স্বাস্থ্য প্রশ্নে ক্লিনিকে যোগাযোগ করুন।",
    },
    "mr-IN": {
      greetingPatient: "नमस्कार! बोलून किंवा टाइप करून विचारा. अपॉइंटमेंट शोधणे, स्मरणपत्र ऐकणे किंवा थांबवणे आणि क्लिनिकशी संपर्क करण्यात मदत करतो.", greetingClinic: "नमस्कार! बोलून किंवा टाइप करून विचारा. अपॉइंटमेंट यादी अपलोड, रुग्ण शोध, अलार्म आणि फॉलो-अपमध्ये मदत करतो.",
      medical: "CareVoice वापरण्यास मदत करतो; वैद्यकीय सल्ला देऊ शकत नाही. क्लिनिक संपर्क कार्डवरील क्रमांकावर फोन करा.", uploadClinic: "Clinic staff दृश्यात अपॉइंटमेंट CSV निवडा. name, age, language, phone, date, time, bring हे कॉलम आवश्यक आहेत. तपासून निश्चित करा.", uploadPatient: "अपॉइंटमेंट यादी फक्त क्लिनिक कर्मचारी अपलोड करतात. त्यांनी वापरलेला फोन क्रमांक टाकून Find appointments दाबा.",
      followup: "रुग्णाने १० मिनिटांत पुष्टी न केल्यास Clinic follow-up alerts मध्ये दिसेल. कर्मचारी फोन करून फॉलो-अप पूर्ण करू शकतात.", contactClinic: "Clinic staff दृश्यातील Clinic phone कार्डवर क्रमांक जतन करा. रुग्ण Call clinic दाबू शकतात.", contactPatient: "Clinic contact कार्डवरील क्रमांकावर फोन करा. क्रमांक नसेल तर कर्मचाऱ्यांना जोडण्यास सांगा.",
      alarmClinic: "अपॉइंटमेंटच्या वेळी रुग्णाचे पेज उघडे असल्यास १० मिनिटांपर्यंत अलार्म वाजेल आणि तपशील बोलेल. ऐकल्यावर रुग्ण थांबवण्याचे बटण दाबतो.", alarmPatient: "Enable alarm sound एकदा दाबा आणि पेज उघडे ठेवा. अलार्म वाजल्यावर तपशील ऐका आणि I heard the reminder दाबा. तो १० मिनिटांपर्यंत वाजेल.",
      findClinic: "अपलोड निश्चित केल्यानंतर Patient view वर जा, CSV मधील फोन क्रमांक टाका आणि Find appointments दाबा.", findPatient: "क्लिनिकने वापरलेला फोन क्रमांक टाकून Find appointments दाबा. या डेमोमध्ये माहिती याच ब्राउझरमध्ये असते.", closed: "CareVoice पेज उघडे असतानाच हा डेमो अलार्म वाजवू शकतो. अॅप बंद असताना स्मरणपत्रासाठी सुरक्षित सर्व्हर आणि स्वयंचलित कॉल सेवा लागेल.", data: "डेमो अपॉइंटमेंट या ब्राउझरमध्येच जतन होतात; दुसऱ्या उपकरणाशी सिंक होत नाहीत. काल्पनिक रुग्ण माहिती वापरा.", login: "दृश्य बदलण्यासाठी वरची Patient आणि Clinic staff बटणे वापरा. या डेमोमध्ये स्वतंत्र लॉगिन खाती नाहीत.", general: "अपॉइंटमेंट अपलोड, रुग्ण शोध, अलार्म, क्लिनिक संपर्क आणि फॉलो-अपमध्ये मदत करतो. अॅप वापरण्यासाठी मदत; वैद्यकीय सल्ला नाही.",
      listen: "ऐकत आहे. तुमचा प्रश्न बोला.", noMic: "या ब्राउझरमध्ये आवाजाने प्रश्न विचारता येत नाही. टाइप करून विचारा.", micError: "तुमचा आवाज ऐकू आला नाही. मायक्रोफोन परवानगी तपासा किंवा टाइप करा.", voiceOn: "आवाजातील उत्तरे: सुरू", voiceOff: "आवाजातील उत्तरे: बंद", appOnly: "अॅप वापरण्यासाठी मदत. आरोग्य प्रश्नांसाठी क्लिनिकशी संपर्क करा.",
    },
  };

  const HELP_SUGGESTIONS = {
    "en-IN": ["Appointments", "Alarm", "Contact clinic"],
    "ta-IN": ["சந்திப்புகள்", "அலாரம்", "மருத்துவமனை தொடர்பு"],
    "hi-IN": ["अपॉइंटमेंट", "अलार्म", "क्लिनिक संपर्क"],
    "te-IN": ["అపాయింట్‌మెంట్", "అలారం", "క్లినిక్ సంప్రదింపు"],
    "kn-IN": ["ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್", "ಅಲಾರಂ", "ಕ್ಲಿನಿಕ್ ಸಂಪರ್ಕ"],
    "ml-IN": ["അപ്പോയിന്റ്മെന്റ്", "അലാറം", "ക്ലിനിക് ബന്ധപ്പെടുക"],
    "bn-IN": ["অ্যাপয়েন্টমেন্ট", "অ্যালার্ম", "ক্লিনিকে যোগাযোগ"],
    "mr-IN": ["अपॉइंटमेंट", "अलार्म", "क्लिनिक संपर्क"],
  };
  const TRANSCRIPT_READY_COPY = {
    "en-IN": "I wrote what I heard in the box. Review or edit it, then tap Ask to send.",
    "ta-IN": "நீங்கள் பேசியதை பெட்டியில் எழுதியுள்ளேன். சரிபார்த்து அல்லது திருத்தி, Ask என்பதைத் தட்டி அனுப்புங்கள்.",
    "hi-IN": "आपकी बोली हुई बात बॉक्स में लिख दी है। जाँचें या बदलें, फिर भेजने के लिए Ask दबाएँ।",
    "te-IN": "మీరు మాట్లాడినది పెట్టెలో వ్రాశాను. చూసి లేదా సవరించి, పంపడానికి Ask నొక్కండి.",
    "kn-IN": "ನೀವು ಹೇಳಿದ್ದನ್ನು ಪೆಟ್ಟಿಗೆಯಲ್ಲಿ ಬರೆದಿದ್ದೇನೆ. ಪರಿಶೀಲಿಸಿ ಅಥವಾ ತಿದ್ದು, ಕಳುಹಿಸಲು Ask ಒತ್ತಿ.",
    "ml-IN": "നിങ്ങൾ പറഞ്ഞത് ബോക്സിൽ എഴുതി. പരിശോധിക്കുകയോ തിരുത്തുകയോ ചെയ്ത ശേഷം അയയ്ക്കാൻ Ask അമർത്തുക.",
    "bn-IN": "আপনি যা বলেছেন, তা বাক্সে লিখেছি। দেখে বা ঠিক করে পাঠাতে Ask চাপুন।",
    "mr-IN": "तुम्ही बोललेले मजकूर बॉक्समध्ये लिहिला आहे. तपासा किंवा बदला, मग पाठवण्यासाठी Ask दाबा.",
  };
  const SPEAKING_COPY = {
    "en-IN": "Speaking the reply…", "ta-IN": "பதிலைச் சொல்கிறேன்…", "hi-IN": "जवाब बोल रहा हूँ…", "te-IN": "సమాధానం చెబుతున్నాను…",
    "kn-IN": "ಉತ್ತರವನ್ನು ಹೇಳುತ್ತಿದ್ದೇನೆ…", "ml-IN": "മറുപടി പറയുകയാണ്…", "bn-IN": "উত্তর বলছি…", "mr-IN": "उत्तर बोलत आहे…",
  };
  const SPEECH_ERROR_COPY = {
    "en-IN": { unavailable: "Voice playback is not available in this browser. The reply is still shown as text.", error: "The device could not speak this reply. Use the speaker button to try again; check that a voice is available for the selected language." },
    "ta-IN": { unavailable: "இந்த உலாவியில் குரல் பதில் கிடைக்கவில்லை. பதில் எழுத்தாகக் காட்டப்பட்டுள்ளது.", error: "இந்தப் பதிலைச் சாதனத்தால் பேச முடியவில்லை. ஒலிபெருக்கி பொத்தானை மீண்டும் முயற்சி செய்து, தேர்ந்த மொழிக்கான குரல் உள்ளதா பார்க்கவும்." },
    "hi-IN": { unavailable: "इस ब्राउज़र में आवाज़ में जवाब उपलब्ध नहीं है। जवाब लिखकर दिखाया गया है।", error: "डिवाइस यह जवाब बोल नहीं पाया। स्पीकर बटन से फिर कोशिश करें और चुनी भाषा की आवाज़ उपलब्ध है या नहीं देखें।" },
    "te-IN": { unavailable: "ఈ బ్రౌజర్‌లో వాయిస్ సమాధానం అందుబాటులో లేదు. సమాధానం వచనంగా చూపించాం.", error: "ఈ సమాధానాన్ని పరికరం చెప్పలేకపోయింది. స్పీకర్ బటన్‌తో మళ్లీ ప్రయత్నించి, ఎంచుకున్న భాషకు వాయిస్ ఉందో చూడండి." },
    "kn-IN": { unavailable: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಉತ್ತರ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರವನ್ನು ಪಠ್ಯವಾಗಿ ತೋರಿಸಲಾಗಿದೆ.", error: "ಸಾಧನವು ಈ ಉತ್ತರವನ್ನು ಹೇಳಲಾಗಲಿಲ್ಲ. ಸ್ಪೀಕರ್ ಬಟನ್ ಒತ್ತಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ; ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆಯ ಧ್ವನಿ ಲಭ್ಯವಿದೆಯೇ ನೋಡಿ." },
    "ml-IN": { unavailable: "ഈ ബ്രൗസറിൽ ശബ്ദ മറുപടി ലഭ്യമല്ല. മറുപടി എഴുത്തായി കാണിച്ചിരിക്കുന്നു.", error: "ഈ മറുപടി ഉപകരണത്തിന് പറയാനായില്ല. സ്പീക്കർ ബട്ടൺ ഉപയോഗിച്ച് വീണ്ടും ശ്രമിക്കുക; തിരഞ്ഞെടുത്ത ഭാഷയിലെ ശബ്ദം ലഭ്യമാണോ പരിശോധിക്കുക." },
    "bn-IN": { unavailable: "এই ব্রাউজারে কণ্ঠে উত্তর দেওয়া যায় না। উত্তরটি লেখায় দেখানো হয়েছে।", error: "ডিভাইসটি এই উত্তর বলতে পারেনি। স্পিকার বোতামে আবার চেষ্টা করুন এবং নির্বাচিত ভাষার কণ্ঠ আছে কি না দেখুন।" },
    "mr-IN": { unavailable: "या ब्राउझरमध्ये आवाजातील उत्तर उपलब्ध नाही. उत्तर मजकूरात दाखवले आहे.", error: "डिव्हाइस हे उत्तर बोलू शकले नाही. स्पीकर बटणाने पुन्हा प्रयत्न करा आणि निवडलेल्या भाषेचा आवाज उपलब्ध आहे का ते तपासा." },
  };
  const REPLAY_LABELS = {
    "en-IN": "Read this reply aloud", "ta-IN": "இந்தப் பதிலை குரலில் கேளுங்கள்", "hi-IN": "यह जवाब आवाज़ में सुनें", "te-IN": "ఈ సమాధానాన్ని వాయిస్‌లో వినండి",
    "kn-IN": "ಈ ಉತ್ತರವನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ", "ml-IN": "ഈ മറുപടി ശബ്ദത്തിൽ കേൾക്കുക", "bn-IN": "এই উত্তরটি কণ্ঠে শুনুন", "mr-IN": "हे उत्तर आवाजात ऐका",
  };
  const VOICE_UI_COPY = {
    "en-IN": { choose: "Choose your language first.", ready: "Tap Start speaking and ask in this language. Review the words, then tap Ask.", input: "Recognized speech will appear here", start: "Start speaking", stop: "Stop listening", unsupported: "Speech recognition is unavailable here. Try Chrome or Edge, allow microphone access, or type your question.", denied: "Microphone access was blocked. Allow it for localhost in browser site settings, then reload.", noSpeech: "I did not hear speech. Tap Start speaking and try again.", network: "Speech recognition could not connect. Check your connection or type your question.", capture: "No microphone was found. Connect a microphone and try again.", failed: "I could not start the microphone. Check site permissions and try again." },
    "ta-IN": { choose: "முதலில் உங்கள் மொழியைத் தேர்வு செய்யுங்கள்.", ready: "இந்த மொழியில் பேச Start speaking என்பதைத் தட்டுங்கள். எழுத்தைச் சரிபார்த்து Ask தட்டுங்கள்.", input: "குரலில் அறிந்த சொற்கள் இங்கே வரும்", start: "பேசத் தொடங்கு", stop: "கேட்பதை நிறுத்து", unsupported: "இந்த உலாவியில் குரல் அறிதல் கிடைக்கவில்லை. Chrome அல்லது Edge பயன்படுத்துங்கள், மைக்ரோஃபோன் அனுமதி அளிக்கவும் அல்லது தட்டச்சு செய்யவும்.", denied: "மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி தள அமைப்புகளில் localhost-க்கு அனுமதி அளித்து மீண்டும் ஏற்றுங்கள்.", noSpeech: "குரல் கேட்கவில்லை. மீண்டும் பேசத் தொடங்குங்கள்.", network: "குரல் அறிதல் இணைக்கப்படவில்லை. இணையத்தைச் சரிபார்க்கவும் அல்லது தட்டச்சு செய்யவும்.", capture: "மைக்ரோஃபோன் கிடைக்கவில்லை. இணைத்து மீண்டும் முயற்சிக்கவும்.", failed: "மைக்ரோஃபோனைத் தொடங்க முடியவில்லை. தள அனுமதியைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்." },
    "hi-IN": { choose: "पहले अपनी भाषा चुनें।", ready: "इस भाषा में बोलने के लिए Start speaking दबाएँ। लिखे शब्द जाँचें, फिर Ask दबाएँ।", input: "पहचाने गए शब्द यहाँ दिखेंगे", start: "बोलना शुरू करें", stop: "सुनना रोकें", unsupported: "इस ब्राउज़र में वाक् पहचान उपलब्ध नहीं है। Chrome या Edge आज़माएँ, माइक्रोफ़ोन की अनुमति दें या लिखें।", denied: "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र की साइट सेटिंग में localhost को अनुमति दें और फिर से खोलें।", noSpeech: "आवाज़ नहीं मिली। Start speaking दबाकर फिर बोलें।", network: "वाक् पहचान कनेक्ट नहीं हो पाई। इंटरनेट जाँचें या लिखें।", capture: "माइक्रोफ़ोन नहीं मिला। उसे जोड़कर फिर कोशिश करें।", failed: "माइक्रोफ़ोन शुरू नहीं हुआ। साइट की अनुमति जाँचकर फिर कोशिश करें।" },
    "te-IN": { choose: "ముందుగా మీ భాషను ఎంచుకోండి.", ready: "ఈ భాషలో మాట్లాడటానికి Start speaking నొక్కండి. వచనాన్ని చూసి Ask నొక్కండి.", input: "గుర్తించిన మాటలు ఇక్కడ కనిపిస్తాయి", start: "మాట్లాడటం ప్రారంభించండి", stop: "వినడం ఆపండి", unsupported: "ఈ బ్రౌజర్‌లో మాట గుర్తింపు లేదు. Chrome లేదా Edge ప్రయత్నించండి, మైక్రోఫోన్ అనుమతించండి లేదా టైప్ చేయండి.", denied: "మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సైట్ సెట్టింగ్‌లలో localhost‌కు అనుమతించి మళ్లీ తెరవండి.", noSpeech: "మాట వినిపించలేదు. మళ్లీ Start speaking నొక్కండి.", network: "మాట గుర్తింపు కనెక్ట్ కాలేదు. ఇంటర్నెట్ చూడండి లేదా టైప్ చేయండి.", capture: "మైక్రోఫోన్ కనబడలేదు. కనెక్ట్ చేసి మళ్లీ ప్రయత్నించండి.", failed: "మైక్రోఫోన్ ప్రారంభం కాలేదు. సైట్ అనుమతులు చూసి మళ్లీ ప్రయత్నించండి." },
    "kn-IN": { choose: "ಮೊದಲು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.", ready: "ಈ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಲು Start speaking ಒತ್ತಿ. ಪಠ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ, ನಂತರ Ask ಒತ್ತಿ.", input: "ಗುರುತಿಸಿದ ಮಾತು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ", start: "ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ", stop: "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ", unsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತು ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. Chrome ಅಥವಾ Edge ಬಳಸಿ, ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", denied: "ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೈಟ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ localhost‌ಗೆ ಅನುಮತಿ ನೀಡಿ ಮತ್ತೆ ತೆರೆಯಿರಿ.", noSpeech: "ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ Start speaking ಒತ್ತಿ.", network: "ಮಾತು ಗುರುತಿಸುವಿಕೆ ಸಂಪರ್ಕವಾಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", capture: "ಮೈಕ್ರೋಫೋನ್ ಕಂಡುಬಂದಿಲ್ಲ. ಸಂಪರ್ಕಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", failed: "ಮೈಕ್ರೋಫೋನ್ ಪ್ರಾರಂಭವಾಗಲಿಲ್ಲ. ಸೈಟ್ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ." },
    "ml-IN": { choose: "ആദ്യം നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക.", ready: "ഈ ഭാഷയിൽ സംസാരിക്കാൻ Start speaking അമർത്തുക. എഴുത്ത് പരിശോധിച്ച ശേഷം Ask അമർത്തുക.", input: "തിരിച്ചറിഞ്ഞ വാക്കുകൾ ഇവിടെ കാണാം", start: "സംസാരിച്ച് തുടങ്ങുക", stop: "കേൾക്കുന്നത് നിർത്തുക", unsupported: "ഈ ബ്രൗസറിൽ ശബ്ദ തിരിച്ചറിയൽ ലഭ്യമല്ല. Chrome അല്ലെങ്കിൽ Edge ഉപയോഗിക്കുക, മൈക്രോഫോൺ അനുമതി നൽകുക, അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.", denied: "മൈക്രോഫോൺ അനുമതി തടഞ്ഞു. ബ്രൗസർ സൈറ്റ് ക്രമീകരണത്തിൽ localhost അനുവദിച്ച് വീണ്ടും തുറക്കുക.", noSpeech: "ശബ്ദം കേട്ടില്ല. വീണ്ടും Start speaking അമർത്തുക.", network: "ശബ്ദ തിരിച്ചറിയൽ കണക്റ്റ് ചെയ്തില്ല. ഇന്റർനെറ്റ് പരിശോധിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക.", capture: "മൈക്രോഫോൺ കണ്ടെത്തിയില്ല. ബന്ധിപ്പിച്ച് വീണ്ടും ശ്രമിക്കുക.", failed: "മൈക്രോഫോൺ തുടങ്ങാനായില്ല. സൈറ്റ് അനുമതി പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക." },
    "bn-IN": { choose: "প্রথমে আপনার ভাষা বেছে নিন।", ready: "এই ভাষায় বলতে Start speaking চাপুন। লেখা দেখে তারপর Ask চাপুন।", input: "চেনা কথাগুলি এখানে দেখা যাবে", start: "কথা বলা শুরু করুন", stop: "শোনা বন্ধ করুন", unsupported: "এই ব্রাউজারে কথা শনাক্তকরণ নেই। Chrome বা Edge ব্যবহার করুন, মাইক্রোফোনের অনুমতি দিন অথবা লিখুন।", denied: "মাইক্রোফোনের অনুমতি বন্ধ। ব্রাউজারের সাইট সেটিংসে localhost অনুমতি দিয়ে আবার খুলুন।", noSpeech: "কথা শোনা যায়নি। আবার Start speaking চাপুন।", network: "কথা শনাক্তকরণ সংযোগ করতে পারেনি। ইন্টারনেট দেখুন অথবা লিখুন।", capture: "মাইক্রোফোন পাওয়া যায়নি। সংযোগ করে আবার চেষ্টা করুন।", failed: "মাইক্রোফোন চালু হয়নি। সাইটের অনুমতি দেখে আবার চেষ্টা করুন।" },
    "mr-IN": { choose: "आधी तुमची भाषा निवडा.", ready: "या भाषेत बोलण्यासाठी Start speaking दाबा. मजकूर तपासा, मग Ask दाबा.", input: "ओळखलेले शब्द इथे दिसतील", start: "बोलायला सुरुवात करा", stop: "ऐकणे थांबवा", unsupported: "या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही. Chrome किंवा Edge वापरा, मायक्रोफोनची परवानगी द्या किंवा टाइप करा.", denied: "मायक्रोफोनची परवानगी नाकारली. ब्राउझर साइट सेटिंगमध्ये localhost ला परवानगी देऊन पुन्हा उघडा.", noSpeech: "आवाज ऐकू आला नाही. पुन्हा Start speaking दाबा.", network: "आवाज ओळख जोडता आली नाही. इंटरनेट तपासा किंवा टाइप करा.", capture: "मायक्रोफोन सापडला नाही. जोडून पुन्हा प्रयत्न करा.", failed: "मायक्रोफोन सुरू झाला नाही. साइटची परवानगी तपासून पुन्हा प्रयत्न करा." },
  };
  function selectedHelpLanguage() {
    return one("#helpLanguage")?.value || "";
  }

  function voiceUi(key) {
    const language = selectedHelpLanguage() || "en-IN";
    return VOICE_UI_COPY[language]?.[key] || VOICE_UI_COPY["en-IN"][key];
  }

  function updateVoiceControls() {
    const languageChosen = Boolean(selectedHelpLanguage());
    const mic = one("#helpMic");
    const input = one("#helpInput");
    const send = one("#helpSend");
    mic.disabled = !languageChosen;
    mic.classList.toggle("is-listening", Boolean(helpRecognition));
    one("#helpMicText").textContent = helpRecognition ? voiceUi("stop") : voiceUi("start");
    mic.setAttribute("aria-label", helpRecognition ? voiceUi("stop") : voiceUi("start"));
    input.disabled = !languageChosen;
    send.disabled = !languageChosen;
    input.placeholder = languageChosen ? voiceUi("input") : voiceUi("choose");
    many(".help-suggestion").forEach((button) => { button.disabled = !languageChosen; });
  }

  function helpText(key) {
    const lang = selectedHelpLanguage();
    return (HELP_COPY[lang] || HELP_COPY["en-IN"])[key]
      || HELP_COPY["en-IN"][key];
  }

  function appendHelpMessage(message, sender) {
    const bubble = document.createElement("div");
    bubble.className = "help-message from-" + sender;
    bubble.dataset.language = selectedHelpLanguage() || "en-IN";
    const text = document.createElement("span");
    text.className = "help-message-text";
    text.textContent = message;
    bubble.append(text);
    if (sender === "helper") {
      const replay = document.createElement("button");
      replay.className = "help-replay";
      replay.type = "button";
      replay.setAttribute("aria-label", REPLAY_LABELS[bubble.dataset.language] || REPLAY_LABELS["en-IN"]);
      replay.title = replay.getAttribute("aria-label");
      replay.textContent = "🔊";
      replay.addEventListener("click", () => speakHelpReply(message, true, bubble.dataset.language));
      bubble.append(replay);
    }
    one("#helpMessages").append(bubble);
    one("#helpMessages").scrollTop = one("#helpMessages").scrollHeight;
  }

  function helpGreeting() {
    return helpText(currentRole === "clinic" ? "greetingClinic" : "greetingPatient");
  }

  function refreshHelpGreeting() {
    const messages = many("#helpMessages .help-message");
    if (messages.length === 1 && messages[0].classList.contains("from-helper")) {
      messages[0].textContent = helpGreeting();
    }
  }

  function classifyApplicationQuestion(question) {
    const text = question.toLowerCase();
    const contains = (...words) => words.some((word) => text.includes(word));

    if (contains(
      "medical", "health", "doctor", "diagnos", "symptom", "medicine", "medication", "treatment", "prescription", "dosage", "pain", "fever", "sick",
      "மருத்துவ", "உடல்நலம்", "மருந்து", "வலி", "காய்ச்சல்", "நோய்",
      "स्वास्थ्य", "डॉक्टर", "दवा", "दर्द", "बुखार", "बीमार",
      "ఆరోగ్య", "వైద్య", "మందు", "నొప్పి", "జ్వరం",
      "ಆರೋಗ್ಯ", "ವೈದ್ಯ", "ಔಷಧ", "ನೋವು", "ಜ್ವರ",
      "ആരോഗ്യ", "ഡോക്ടർ", "മരുന്ന്", "വേദന", "പനി",
      "স্বাস্থ্য", "ডাক্তার", "ওষুধ", "ব্যথা", "জ্বর",
      "आरोग्य", "डॉक्टर", "औषध", "वेदना", "ताप",
    )) {
      return "medical";
    }

    if (contains("upload", "csv", "spreadsheet", "file", "columns", "பதிவேற்ற", "பதிவேற்று", "கோப்பு", "अपलोड", "चढ़ाएँ", "फ़ाइल", "అప్‌లోడ్", "ఎక్కించు", "ఫైలు", "ಅಪ್‌ಲೋಡ್", "ಹಾಕಿ", "ಫೈಲ್", "അപ്‌ലോഡ്", "കയറ്റുക", "ফাইল", "আপলোড", "अपलोड", "चढवा", "फाइल")) {
      return "upload";
    }

    if (contains(
      "no response",
      "missed",
      "follow up",
      "follow-up",
      "did not respond",
      "didn't respond",
      "does not respond",
      "doesn't respond",
      "don't respond",
      "not responding",
      "not acknowledged",
      "no acknowledgement",
      "unacknowledged", "பதில் வரவில்லை", "பதிலளிக்கவில்லை", "நினைவூட்டல் உறுதி", "पुष्टि नहीं", "जवाब नहीं", "जवाब नहीं दिया", "స్పందించలేదు", "సమాధానం రాలేదు", "ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲ", "ಉತ್ತರಿಸಲಿಲ್ಲ", "മറുപടി ഇല്ല", "പ്രതികരിച്ചില്ല", "সাড়া দেয়নি", "উত্তর দেয়নি", "प्रतिसाद नाही", "उत्तर दिले नाही",
    )) {
      return "followup";
    }

    if (contains("clinic number", "contact", "call", "phone number", "telephone", "தொலைபேசி", "அழை", "அழைக்க", "தொடர்பு", "फ़ोन", "कॉल", "संपर्क", "फोन नंबर", "ఫోన్", "కాల్", "సంప్రదించ", "ಫೋನ್", "ಕರೆ", "ಸಂಪರ್ಕ", "ഫോൺ", "വിളി", "ബന്ധപ്പെട", "ফোন", "কল", "যোগাযোগ", "संपर्क", "फोन", "कॉल")) {
      return "contact";
    }

    if (contains("alarm", "reminder", "ring", "stop", "acknowledge", "hear", "sound", "நினைவூட்ட", "அலாரம்", "நிறுத்த", "நினைவூட்டல்", "याद", "अलार्म", "रोक", "याद दिला", "గుర్తు", "ఆపండి", "అలారం", "ನೆನಪಿನ", "ಅಲಾರಂ", "ನಿಲ್ಲಿಸಿ", "ഓർമ്മപ്പെടുത്തൽ", "അലാറം", "നിർത്തുക", "রিমাইন্ডার", "বন্ধ", "স্মরণ", "अलार्म", "थांबवा", "आठवण")) {
      return "alarm";
    }

    if (contains("find", "see", "patient view", "my appointment", "appointments", "appointment", "கண்டுபிடி", "சந்திப்பு", "தேதி", "अपॉइंटमेंट", "ढूँढ", "तारीख", "సందర్శన", "అపాయింట్‌మెంట్", "వెతుకు", "ನೇಮಕಾತಿ", "ಹುಡುಕು", "അപ്പോയിന്റ്മെന്റ്", "കണ്ടെത്തുക", "অ্যাপয়েন্টমেন্ট", "খুঁজে", "তারিখ", "अपॉइंटमेंट", "भेट", "शोध")) {
      return "find";
    }

    if (contains("closed", "close", "background", "offline", "மூடிய", "பின்னணி", "बंद", "बैकग्राउंड", "మూసి", "ಹಿನ್ನೆಲೆ", "അടച്ച", "বন্ধ", "बंद")) {
      return "closed";
    }

    if (contains("data", "saved", "sync", "another device", "privacy", "தரவு", "சேமி", "डेटा", "सेव", "సమాచారం", "ಉಳಿಸು", "ഡാറ്റ", "সংরক্ষণ", "डेटा")) {
      return "data";
    }

    if (contains("login", "sign in", "role", "switch", "உள்நுழை", "மாற்று", "लॉगिन", "बदल", "లాగిన్", "ಬದಲಾಯಿಸಿ", "ലോഗിൻ", "লগইন", "बदला")) {
      return "login";
    }

    return "general";
  }

  function answerApplicationQuestion(question) {
    const intent = classifyApplicationQuestion(question);
    return answerIntent(intent);
  }

  function localizeHelpControls(message) {
    const controls = [
      ["Clinic staff view", appText("clinicStaff")],
      ["Find appointments", appText("findAppointments")],
      ["Enable alarm sound", appText("enableAlarm")],
      ["Call clinic", appText("callClinic")],
      ["Patient view", appText("patient")],
      ["Clinic staff", appText("clinicStaff")],
    ];
    return controls.reduce((text, [english, translated]) => text.replaceAll(english, translated), message);
  }

  function answerIntent(intent) {
    const lang = selectedHelpLanguage();
    const copy = HELP_COPY[lang] || HELP_COPY["en-IN"];
    if (intent === "upload") return copy[currentRole === "clinic" ? "uploadClinic" : "uploadPatient"] || HELP_COPY["en-IN"][currentRole === "clinic" ? "uploadClinic" : "uploadPatient"];
    if (intent === "contact") return copy[currentRole === "clinic" ? "contactClinic" : "contactPatient"] || HELP_COPY["en-IN"][currentRole === "clinic" ? "contactClinic" : "contactPatient"];
    if (intent === "alarm") return currentRole === "clinic"
      ? (REMINDER_COPY[lang]?.alarmClinic || REMINDER_COPY["en-IN"].alarmClinic)
      : appText("patientNotice", lang);
    if (intent === "closed") return appText("openPageNote", lang);
    if (intent === "find") return copy[currentRole === "clinic" ? "findClinic" : "findPatient"] || HELP_COPY["en-IN"][currentRole === "clinic" ? "findClinic" : "findPatient"];
    return copy[intent] || HELP_COPY["en-IN"][intent] || HELP_COPY["en-IN"].general;
  }

  function setHelpStatus(key) {
    one("#helpStatus").textContent = helpText(key);
  }

  function startHelpListening() {
    if (!selectedHelpLanguage()) {
      one("#helpStatus").textContent = voiceUi("choose");
      return;
    }
    if (helpRecognition) {
      helpRecognition.userStopped = true;
      helpRecognition.stop();
      return;
    }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      one("#helpStatus").textContent = voiceUi("unsupported");
      return;
    }
    const recognition = new Recognition();
    helpRecognition = recognition;
    recognition.lang = selectedHelpLanguage();
    recognition.continuous = false;
    recognition.interimResults = false;
    one("#helpMic").classList.add("is-listening");
    updateVoiceControls();
    setHelpStatus("listen");
    let heardQuestion = false;
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      heardQuestion = Boolean(transcript.trim());
      if (heardQuestion) {
        one("#helpInput").value = transcript.trim();
        one("#helpInput").focus();
        one("#helpStatus").textContent = TRANSCRIPT_READY_COPY[selectedHelpLanguage()] || TRANSCRIPT_READY_COPY["en-IN"];
      }
    };
    recognition.onerror = (event) => {
      recognition.errorCode = event.error;
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        one("#helpStatus").textContent = voiceUi("denied");
      } else if (event.error === "no-speech") {
        one("#helpStatus").textContent = voiceUi("noSpeech");
      } else if (event.error === "network") {
        one("#helpStatus").textContent = voiceUi("network");
      } else if (event.error === "audio-capture") {
        one("#helpStatus").textContent = voiceUi("capture");
      } else if (event.error !== "aborted") {
        one("#helpStatus").textContent = voiceUi("failed");
      }
    };
    recognition.onend = () => {
      one("#helpMic").classList.remove("is-listening");
      if (!heardQuestion && recognition.userStopped) {
        one("#helpStatus").textContent = voiceUi("ready");
      } else if (!heardQuestion && !["not-allowed", "service-not-allowed", "no-speech", "network", "audio-capture", "aborted"].includes(recognition.errorCode)) {
        one("#helpStatus").textContent = voiceUi("noSpeech");
      }
      helpRecognition = null;
      updateVoiceControls();
    };
    try { recognition.start(); } catch { helpRecognition = null; updateVoiceControls(); one("#helpStatus").textContent = voiceUi("failed"); }
  }

  function speakHelpReply(message, replayRequested = false, language = selectedHelpLanguage()) {
    if (!helpVoiceEnabled && !replayRequested) return;
    if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
      one("#helpStatus").textContent = SPEECH_ERROR_COPY[language]?.unavailable || SPEECH_ERROR_COPY["en-IN"].unavailable;
      return;
    }

    const synthesis = window.speechSynthesis;
    const voice = findSpeechVoice(language);
    if (!voice) {
      one("#helpStatus").textContent = appText("voiceMissing", language);
      return;
    }
    const utterance = new window.SpeechSynthesisUtterance(message);
    utterance.lang = language || "en-IN";
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.voice = voice;

    utterance.onstart = () => {
      one("#helpStatus").textContent = SPEAKING_COPY[utterance.lang] || SPEAKING_COPY["en-IN"];
    };
    utterance.onend = () => {
      one("#helpStatus").textContent = voiceUi("ready");
    };
    utterance.onerror = (event) => {
      if (event.error === "canceled" || event.error === "interrupted") return;
      one("#helpStatus").textContent = SPEECH_ERROR_COPY[utterance.lang]?.error || SPEECH_ERROR_COPY["en-IN"].error;
    };

    synthesis.cancel();
    one("#helpStatus").textContent = SPEAKING_COPY[utterance.lang] || SPEAKING_COPY["en-IN"];
    // Speak immediately in the click/change event so browsers that require a user gesture allow playback.
    synthesis.speak(utterance);
    if (synthesis.paused) synthesis.resume();
  }

  function openHelp() {
    one("#helpPanel").classList.remove("is-hidden");
    one("#helpToggle").setAttribute("aria-expanded", "true");
    if (selectedHelpLanguage()) beginHelpConversation();
    else one("#helpStatus").textContent = voiceUi("choose");
    refreshHelpSuggestions();
    one("#helpInput").focus();
  }

  function beginHelpConversation() {
    if (!selectedHelpLanguage()) return;
    if (!helpHasOpened) {
      appendHelpMessage(helpGreeting(), "helper");
      helpHasOpened = true;
      one("#helpStatus").textContent = voiceUi("ready");
      speakHelpReply(helpGreeting());
    } else {
      one("#helpStatus").textContent = voiceUi("ready");
    }
  }

  function closeHelp() {
    one("#helpPanel").classList.add("is-hidden");
    one("#helpToggle").setAttribute("aria-expanded", "false");
    one("#helpToggle").focus();
  }

  function submitHelpQuestion(question) {
    if (!selectedHelpLanguage()) {
      one("#helpStatus").textContent = voiceUi("choose");
      return;
    }
    const cleaned = String(question || "").trim().slice(0, 240);
    if (!cleaned) return;
    appendHelpMessage(cleaned, "user");
    const reply = localizeHelpControls(answerApplicationQuestion(cleaned));
    appendHelpMessage(reply, "helper");
    speakHelpReply(reply);
    if (!helpVoiceEnabled) one("#helpStatus").textContent = voiceUi("ready");
    one("#helpInput").value = "";
  }

  function handleHelpSubmit(event) {
    event.preventDefault();
    const input = one("#helpInput");
    const question = input.value;
    input.value = "";
    submitHelpQuestion(question);
  }

  function handleSuggestionClick(event) {
    const button = event.target.closest("[data-help-intent]");
    if (!button) return;
    const question = button.textContent;
    appendHelpMessage(question, "user");
    const reply = localizeHelpControls(answerIntent(button.dataset.helpIntent));
    appendHelpMessage(reply, "helper");
    speakHelpReply(reply);
    if (!helpVoiceEnabled) one("#helpStatus").textContent = voiceUi("ready");
  }

  function refreshHelpSuggestions() {
    const labels = HELP_SUGGESTIONS[selectedHelpLanguage()] || HELP_SUGGESTIONS["en-IN"];
    many(".help-suggestion").forEach((button, index) => {
      if (labels[index]) button.textContent = labels[index];
    });
  }

  function toggleHelpVoice() {
    helpVoiceEnabled = !helpVoiceEnabled;
    one("#helpVoiceToggle").setAttribute("aria-pressed", String(helpVoiceEnabled));
    one("#helpVoiceToggle").textContent = helpText(helpVoiceEnabled ? "voiceOn" : "voiceOff");
    if (!helpVoiceEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function listenToRecord(recordId) {
    const record = records.find((item) => item.id === recordId);
    if (record) speak(spokenReminder(record), appLanguage());
  }

  function handleLanguageChoice(event) {
    event.preventDefault();
    const chosenLanguage = one("#appLanguage").value;
    if (!LANGUAGES.some(([code]) => code === chosenLanguage)) return;
    one("#helpLanguage").value = chosenLanguage;
    localStorage.setItem(HELP_LANGUAGE_KEY, chosenLanguage);
    applyAppLanguage();
    render();
    one("#helpStatus").textContent = voiceUi("ready");
    speak(appText("welcome"), chosenLanguage);

    const returnTo = languageReturnScreen;
    languageReturnScreen = null;
    if (returnTo === "clinic" && staffAuthenticated && getStoredToken()) {
      setScreen("clinic");
    } else if (returnTo === "patient") {
      setScreen("patient");
    } else {
      openRolePicker();
    }
  }

  function setupEvents() {
    many(".role-choice").forEach((button) => button.addEventListener("click", showRoleClick));
    one("#enableAlarm").addEventListener("click", requestAlarmPermissions);
    one("#changeRole").addEventListener("click", openRolePicker);
    one("#settingsButton").addEventListener("click", openLanguageSettings);
    one("#shareApp").addEventListener("click", shareAppLink);
    one("#installApp").addEventListener("click", installApp);
    one("#roleBackToLanguage").addEventListener("click", openLanguageSettings);
    one("#staffLoginForm").addEventListener("submit", handleClinicLogin);
    one("#staffPasswordToggle").addEventListener("click", () => {
      const input = one("#staffPassword");
      const toggle = one("#staffPasswordToggle");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      toggle.textContent = show ? "Hide password" : "Show password";
      toggle.setAttribute("aria-pressed", String(show));
    });
    one("#staffLogout").addEventListener("click", () => {
      clearStoredToken();
      localStorage.removeItem(ROLE_KEY);
      staffAuthenticated = false;
      languageReturnScreen = null;
      currentRole = "patient";
      resetStaffLoginForm(true);
      openRolePicker();
    });
    one("#manualEntryToggle").addEventListener("click", () => one("#manualEntryForm").classList.toggle("is-hidden"));
    one("#manualEntryForm").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const status = one("#manualEntryStatus");
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        await apiRequest("/appointments", { method: "POST", body: JSON.stringify(data) });
        status.textContent = "Appointment saved.";
        form.reset();
        await loadClinicAppointments();
      } catch (err) {
        status.textContent = err.message;
      }
    });
    one("#staffLoginBack").addEventListener("click", () => {
      resetStaffLoginForm();
      openRolePicker();
    });
    one("#helpToggle").addEventListener("click", openHelp);
    one("#appLanguageForm").addEventListener("submit", handleLanguageChoice);
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      installPromptEvent = event;
      one("#installApp").classList.remove("is-hidden");
    });
    window.addEventListener("appinstalled", () => {
      installPromptEvent = null;
    });
    window.addEventListener("focus", checkForDueAppointments);
    window.addEventListener("pageshow", checkForDueAppointments);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") checkForDueAppointments();
    });
    one("#helpClose").addEventListener("click", closeHelp);
    one("#helpForm").addEventListener("submit", handleHelpSubmit);
    one(".help-suggestions").addEventListener("click", handleSuggestionClick);
    one("#helpMic").addEventListener("click", startHelpListening);
    one("#helpVoiceToggle").addEventListener("click", toggleHelpVoice);
    one("#helpLanguage").addEventListener("change", () => {
      const chosenLanguage = selectedHelpLanguage();
      if (chosenLanguage) {
        localStorage.setItem(HELP_LANGUAGE_KEY, chosenLanguage);
        one("#appLanguage").value = chosenLanguage;
        applyAppLanguage();
        render();
      }
      one("#helpVoiceToggle").textContent = helpText(helpVoiceEnabled ? "voiceOn" : "voiceOff");
      updateVoiceControls();
      refreshHelpSuggestions();
      refreshHelpGreeting();
      if (helpRecognition) {
        helpRecognition.userStopped = true;
        helpRecognition.abort();
        helpRecognition = null;
        updateVoiceControls();
      }
      if (chosenLanguage) {
        if (!helpHasOpened) beginHelpConversation();
        else {
          const messages = many("#helpMessages .help-message");
          if (messages.length === 1 && messages[0].classList.contains("from-helper")) speakHelpReply(helpGreeting());
          else one("#helpStatus").textContent = voiceUi("ready");
        }
      } else {
        one("#helpStatus").textContent = voiceUi("choose");
      }
    });
    one("#findAppointments").addEventListener("click", findPatientAppointments);
    one("#clinicContactForm").addEventListener("submit", saveClinicContact);
    patientPhone.addEventListener("keydown", (event) => {
      if (event.key === "Enter") findPatientAppointments();
    });
    patientPhone.addEventListener("change", renderPatientAppointments);
    uploadInput.addEventListener("change", (event) => {
      handleUpload(event.target.files[0]);
    });
    confirmUpload.addEventListener("click", confirmAppointments);
    one("#acknowledgeAlarm").addEventListener("click", acknowledgeAlarm);
    followupList.addEventListener("click", handleFollowupClick);
    patientAppointments.addEventListener("click", (event) => {
      const button = event.target.closest("[data-listen]");
      if (button) listenToRecord(button.dataset.listen);
    });
  }

  function initialize() {
    const savedHelpLanguage = localStorage.getItem(HELP_LANGUAGE_KEY);
    if (savedHelpLanguage && LANGUAGES.some(([code]) => code === savedHelpLanguage)) {
      one("#helpLanguage").value = savedHelpLanguage;
      one("#appLanguage").value = savedHelpLanguage;
      document.documentElement.lang = savedHelpLanguage;
    }
    setupEvents();
    applyAppLanguage();
    one("#helpStatus").textContent = selectedHelpLanguage() ? voiceUi("ready") : voiceUi("choose");
    patientPhone.value = localStorage.getItem(PHONE_KEY) || localStorage.getItem("carevoice_patient_phone_v1") || "";
    one("#currentTime").textContent = "--:--";
    formatClock(new Date());
    render();
    const savedRole = localStorage.getItem(ROLE_KEY);
    const stage = window.CareVoiceCore.firstUseStage(savedHelpLanguage, savedRole, LANGUAGES.map(([code]) => code));
    if (stage === "app" && savedRole === "patient") {
      showRole("patient");
    } else if (stage === "app" && savedRole === "clinic") {
      const existingToken = getStoredToken();
      if (existingToken) {
        openRolePicker();
        apiRequest("/auth/me")
          .then(async () => {
            staffAuthenticated = true;
            await loadClinicAppointments();
            setScreen("clinic");
          })
          .catch(() => {
            clearStoredToken();
            localStorage.removeItem(ROLE_KEY);
            staffAuthenticated = false;
            openRolePicker();
          });
      } else {
        localStorage.removeItem(ROLE_KEY);
        openRolePicker();
      }
    } else if (stage === "role") {
      openRolePicker();
    } else {
      openLanguageSettings();
    }
    if ("serviceWorker" in navigator && window.isSecureContext) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    setInterval(() => {
      formatClock(new Date());
      checkForDueAppointments();
    }, 1000);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices(); };
      try { window.speechSynthesis.getVoices(); window.speechSynthesis.resume(); } catch {}
    }
  }

  initialize();
})();




