// Lightweight client-side UI translations. The selected language is saved in
// this browser, so it remains selected while navigating between app pages.
(() => {
  const translations = {
    hi: {
      Diagnose: "निदान", Webcam: "वेबकैम", History: "इतिहास", Models: "मॉडल",
      "Log out": "लॉग आउट", "Log in": "लॉग इन", "Sign up": "साइन अप",
      Language: "भाषा", "Pomegranate Disease Prediction": "अनार रोग पहचान",
      "Upload a leaf or fruit photo to check for common pomegranate diseases.": "अनार के आम रोगों की जाँच के लिए पत्ती या फल की तस्वीर अपलोड करें।",
      "Choose images": "तस्वीरें चुनें",
      "Choose images or drop them here": "तस्वीरें चुनें या यहाँ छोड़ें",
      "PNG, JPG, or WebP · 16 MB total request limit": "PNG, JPG या WebP · कुल अनुरोध सीमा 16 MB",
      "Choose image": "तस्वीर चुनें", Diagnose: "निदान",
      "Confidence is low — try a clearer, closer photo.": "विश्वास कम है — स्पष्ट और नज़दीकी तस्वीर आज़माएँ।",
      "Show Grad-CAM heatmap": "Grad-CAM हीटमैप दिखाएँ",
      "Suggested treatment": "सुझाया गया उपचार",
      "All predictions": "सभी भविष्यवाणियाँ",
      "Estimated severity": "अनुमानित गंभीरता",
      "Educational demo — not a substitute for advice from a certified agronomist.": "यह शैक्षिक डेमो है — प्रमाणित कृषि विशेषज्ञ की सलाह का विकल्प नहीं।",
      "Webcam Diagnose": "वेबकैम से निदान",
      "Point your camera at a pomegranate leaf or fruit and capture a frame.": "कैमरे को अनार की पत्ती या फल की ओर करके तस्वीर लें।",
      "Capture & Diagnose": "तस्वीर लें और निदान करें",
      "Create an account": "खाता बनाएँ",
      "Optional — lets you save history, download PDF reports, and flag corrections.": "वैकल्पिक — इतिहास सहेजें, PDF रिपोर्ट डाउनलोड करें और सुधार भेजें।",
      Username: "उपयोगकर्ता नाम", Password: "पासवर्ड",
      "Already have an account?": "पहले से खाता है?", "No account?": "खाता नहीं है?",
      "continue as a guest": "अतिथि के रूप में जारी रखें",
      "Your history": "आपका इतिहास", "saved prediction": "सहेजी गई भविष्यवाणी",
      "No predictions yet — go": "अभी तक कोई भविष्यवाणी नहीं — जाएँ",
      "diagnose a photo": "तस्वीर का निदान करें", "Download PDF": "PDF डाउनलोड करें",
      "Corrected to:": "सुधार करके:", "Model versions": "मॉडल संस्करण",
      "Every training run is kept. Pick which one the app actually serves.": "हर प्रशिक्षण रन सहेजा जाता है। चुनें कि ऐप किस मॉडल का उपयोग करे।",
      "No trained model versions yet. Run": "अभी कोई प्रशिक्षित मॉडल नहीं है। चलाएँ",
      active: "सक्रिय", "Make active": "सक्रिय करें", "Log in": "लॉग इन",
      "Sign up": "साइन अप"
    },
    kn: {
      Diagnose: "ರೋಗ ಪತ್ತೆ", Webcam: "ವೆಬ್‌ಕ್ಯಾಮ್", History: "ಇತಿಹಾಸ", Models: "ಮಾದರಿಗಳು",
      "Log out": "ಲಾಗ್ ಔಟ್", "Log in": "ಲಾಗಿನ್", "Sign up": "ಸೈನ್ ಅಪ್",
      Language: "ಭಾಷೆ", "Pomegranate Disease Prediction": "ದಾಳಿಂಬೆ ರೋಗ ಪತ್ತೆ",
      "Upload a leaf or fruit photo to check for common pomegranate diseases.": "ದಾಳಿಂಬೆಯ ಸಾಮಾನ್ಯ ರೋಗಗಳನ್ನು ಪರೀಕ್ಷಿಸಲು ಎಲೆ ಅಥವಾ ಹಣ್ಣಿನ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.",
      "Choose images": "ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      "Choose images or drop them here": "ಚಿತ್ರಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಬಿಡಿ",
      "PNG, JPG, or WebP · 16 MB total request limit": "PNG, JPG ಅಥವಾ WebP · ಒಟ್ಟು ವಿನಂತಿ ಮಿತಿ 16 MB",
      "Choose image": "ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ", Diagnose: "ರೋಗ ಪತ್ತೆ",
      "Confidence is low — try a clearer, closer photo.": "ವಿಶ್ವಾಸ ಕಡಿಮೆ ಇದೆ — ಸ್ಪಷ್ಟವಾದ, ಹತ್ತಿರದ ಚಿತ್ರ ಪ್ರಯತ್ನಿಸಿ.",
      "Show Grad-CAM heatmap": "Grad-CAM ಹೀಟ್‌ಮ್ಯಾಪ್ ತೋರಿಸಿ",
      "Suggested treatment": "ಶಿಫಾರಸು ಮಾಡಿದ ಚಿಕಿತ್ಸೆ",
      "All predictions": "ಎಲ್ಲಾ ಭವಿಷ್ಯವಾಣಿಗಳು",
      "Estimated severity": "ಅಂದಾಜು ತೀವ್ರತೆ",
      "Educational demo — not a substitute for advice from a certified agronomist.": "ಇದು ಶೈಕ್ಷಣಿಕ ಮಾದರಿ — ಪ್ರಮಾಣೀಕೃತ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
      "Webcam Diagnose": "ವೆಬ್‌ಕ್ಯಾಮ್ ಮೂಲಕ ರೋಗ ಪತ್ತೆ",
      "Point your camera at a pomegranate leaf or fruit and capture a frame.": "ದಾಳಿಂಬೆ ಎಲೆ ಅಥವಾ ಹಣ್ಣಿನತ್ತ ಕ್ಯಾಮೆರಾ ತೋರಿಸಿ ಚಿತ್ರ ಸೆರೆಹಿಡಿಯಿರಿ.",
      "Capture & Diagnose": "ಚಿತ್ರ ಸೆರೆಹಿಡಿದು ರೋಗ ಪತ್ತೆಮಾಡಿ",
      "Create an account": "ಖಾತೆ ರಚಿಸಿ",
      "Optional — lets you save history, download PDF reports, and flag corrections.": "ಐಚ್ಛಿಕ — ಇತಿಹಾಸ ಉಳಿಸಲು, PDF ವರದಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಮತ್ತು ತಿದ್ದುಪಡಿಗಳನ್ನು ಸೂಚಿಸಲು.",
      Username: "ಬಳಕೆದಾರ ಹೆಸರು", Password: "ಪಾಸ್‌ವರ್ಡ್",
      "Already have an account?": "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?", "No account?": "ಖಾತೆ ಇಲ್ಲವೇ?",
      "continue as a guest": "ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ",
      "Your history": "ನಿಮ್ಮ ಇತಿಹಾಸ", "saved prediction": "ಉಳಿಸಿದ ಭವಿಷ್ಯವಾಣಿ",
      "No predictions yet — go": "ಇನ್ನೂ ಯಾವುದೇ ಭವಿಷ್ಯವಾಣಿ ಇಲ್ಲ — ಹೋಗಿ",
      "diagnose a photo": "ಫೋಟೋವನ್ನು ಪತ್ತೆಮಾಡಿ", "Download PDF": "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
      "Corrected to:": "ತಿದ್ದುಪಡಿ ಮಾಡಿದ್ದು:", "Model versions": "ಮಾದರಿ ಆವೃತ್ತಿಗಳು",
      "Every training run is kept. Pick which one the app actually serves.": "ಪ್ರತಿ ತರಬೇತಿ ರನ್ ಉಳಿಸಲಾಗುತ್ತದೆ. ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುವ ಮಾದರಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      "No trained model versions yet. Run": "ಇನ್ನೂ ತರಬೇತಿ ಪಡೆದ ಮಾದರಿ ಇಲ್ಲ. ಚಲಾಯಿಸಿ",
      active: "ಸಕ್ರಿಯ", "Make active": "ಸಕ್ರಿಯಗೊಳಿಸಿ"
    }
  };

  const picker = document.getElementById("language-picker");
  if (!picker) return;

  const savedLanguage = localStorage.getItem("pomopredict-language") || "en";
  picker.value = translations[savedLanguage] ? savedLanguage : "en";

  function applyLanguage(language) {
    const dictionary = translations[language] || {};
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (language === "en") element.textContent = key;
      else if (dictionary[key]) element.textContent = dictionary[key];
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      element.setAttribute("aria-label", language === "en" ? key : (dictionary[key] || key));
    });
    localStorage.setItem("pomopredict-language", language);
  }

  picker.addEventListener("change", () => applyLanguage(picker.value));
  applyLanguage(picker.value);
})();
