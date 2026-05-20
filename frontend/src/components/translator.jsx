import React, { useState, useEffect } from "react";
import { translateText } from "../services/api";

function Translator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("auto");
  const [detected, setDetected] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [listening, setListening] = useState(false);
  const [confidence, setConfidence] = useState(0);

  const MAX_CHARS = 5000;

  // 🔥 AUTO TRANSLATE
  useEffect(() => {
    if (!text.trim()) {
      setResult("");
      return;
    }

    const timer = setTimeout(() => {
      handleTranslate();
    }, 500);

    return () => clearTimeout(timer);
  }, [text, lang]);

  // ⭐ FAVORITE
  const toggleFavorite = (index) => {
    setHistory((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, favorite: !item.favorite } : item,
      ),
    );
  };

  // 🌍 LANGUAGE LABELS (UPDATED)
  const languageLabels = {
    en: "English 🇺🇸",
    hi: "Hindi 🇮🇳",
    fr: "French 🇫🇷",
    de: "German 🇩🇪",
    es: "Spanish 🇪🇸",
    gu: "Gujarati 🇮🇳",
  };

  // 🎤 SPEECH LANGUAGE MAP (UPDATED)
  const speechLangMap = {
    en: "en-US",
    hi: "hi-IN",
    fr: "fr-FR",
    de: "de-DE",
    es: "es-ES",
    gu: "gu-IN",
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    // 🔥 send selected language
    if (lang !== "auto") {
      formData.append("lang_pair", lang);
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:8000/api/v1/file/upload-translate", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setResult(data.translated_text);
      setText(""); // ✅ better UX
    } catch (err) {
      console.error(err);
      setError("File translation failed");
    }

    setLoading(false);
  };

  // 🚀 TRANSLATE
  const handleTranslate = async () => {
    if (!text.trim() || text.length < 2) return;

    setLoading(true);
    setError("");

    try {
      const payload = lang === "auto" ? { text } : { text, lang_pair: lang };

      const res = await translateText(payload);

      setResult(res.data.translated_text);
      setDetected(res.data.detected_language || "");
      setConfidence(res.data.confidence_score || 0);

      // 🔥 SAVE HISTORY
      setHistory((prev) => [
        {
          text,
          result: res.data.translated_text,
          lang,
          favorite: false,
        },
        ...prev.slice(0, 9),
      ]);
    } catch (err) {
      console.error(err);
      setError("Translation failed. Please try again.");
    }

    setLoading(false);
  };

  // 🔄 SWAP
  const handleSwap = () => {
    if (!result || lang === "auto") return;

    const reversedLang = lang.split("-").reverse().join("-");
    setLang(reversedLang);

    const temp = text;
    setText(result);
    setResult(temp);
  };

  // 🧹 CLEAR
  const handleClear = () => {
    setText("");
    setResult("");
    setDetected("");
    setConfidence(0); // 🔥 ADD THIS
  };

  // ⌨️ ENTER SUBMIT
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleTranslate();
    }
  };

  const handleSpeak = () => {
    if (!result) return;

    const utterance = new SpeechSynthesisUtterance(result);

    const langCodeMap = {
      en: "en-US",
      hi: "hi-IN",
      fr: "fr-FR",
      de: "de-DE",
      es: "es-ES",
    };

    // detect target language
    let targetLang = "en";

    if (lang !== "auto") {
      targetLang = lang.split("-")[1];
    } else if (detected) {
      targetLang = detected === "en" ? "hi" : "en";
    }

    utterance.lang = langCodeMap[targetLang] || "en-US";

    speechSynthesis.speak(utterance);
  };

  // 🎤 VOICE INPUT (FIXED)
  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    const sourceLang = lang === "auto" ? "en" : lang.split("-")[0];
    recognition.lang = speechLangMap[sourceLang] || "en-US";

    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event) => {
      const speechText = event.results[0][0].transcript;
      setText(speechText);
    };

    recognition.onerror = () => setListening(false);

    recognition.start();
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
      {/* NAVBAR */}
      <div className="px-6 py-4 border-b border-gray-800 flex justify-between items-center">
        <h1 className="text-lg font-semibold tracking-wide">
          🌍 AI Translator
        </h1>

        {/* 🌍 UPDATED LANGUAGE SELECT */}
        <select
          className="bg-gray-900 border border-gray-700 px-3 py-1 rounded-md text-sm"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        >
          <option value="auto">Auto Detect</option>

          <option value="en-hi">EN → HI 🇮🇳</option>
          <option value="hi-en">HI → EN 🇮🇳</option>

          <option value="en-fr">EN → FR 🇫🇷</option>
          <option value="fr-en">FR → EN 🇫🇷</option>

          <option value="en-de">EN → DE 🇩🇪</option>
          <option value="de-en">DE → EN 🇩🇪</option>

          <option value="en-es">EN → ES 🇪🇸</option>
          <option value="es-en">ES → EN 🇪🇸</option>
          {/* 
          <option value="en-gu">EN → GU 🇮🇳</option>
          <option value="gu-en">GU → EN 🇮🇳</option> */}
        </select>
      </div>

      {/* MAIN */}
      <div className="flex flex-1">
        {/* SIDEBAR */}
        <div className="w-1/4 border-r border-gray-800 p-4 overflow-y-auto bg-[#020617]">
          <h2 className="text-sm text-gray-400 mb-2">⭐ Favorites</h2>

          {history.filter((i) => i.favorite).length === 0 ? (
            <p className="text-gray-600 text-sm mb-4">No favorites</p>
          ) : (
            history
              .filter((i) => i.favorite)
              .map((item, index) => (
                <div
                  key={"fav-" + index}
                  onClick={() => {
                    setText(item.text);
                    setResult(item.result);
                  }}
                  className="mb-2 p-2 rounded-lg bg-yellow-900/30 cursor-pointer"
                >
                  <p className="text-xs truncate">{item.text}</p>
                  <p className="text-sm truncate">{item.result}</p>
                </div>
              ))
          )}

          <h2 className="text-sm text-gray-400 mt-4 mb-2">History</h2>

          {history.map((item, index) => (
            <div key={index} className="mb-2 p-2 rounded-lg bg-gray-800">
              <div className="flex justify-between">
                <div
                  onClick={() => {
                    setText(item.text);
                    setResult(item.result);
                  }}
                  className="cursor-pointer flex-1"
                >
                  <p className="text-xs truncate">{item.text}</p>
                  <p className="text-sm truncate">{item.result}</p>
                </div>

                <button onClick={() => toggleFavorite(index)}>
                  {item.favorite ? "⭐" : "☆"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="w-1/2 p-6 flex flex-col">
          <input
            type="file"
            accept=".txt,.pdf"
            onChange={handleFileUpload}
            className="mb-3 text-sm"
          />
          <textarea
            className="flex-1 bg-transparent text-lg outline-none"
            placeholder="Type something..."
            value={text}
            onChange={(e) =>
              e.target.value.length <= MAX_CHARS && setText(e.target.value)
            }
            onKeyDown={handleKeyDown}
          />

          <button
            onClick={handleVoiceInput}
            className={`mt-2 px-4 py-2 rounded ${
              listening ? "bg-red-600" : "bg-gray-700"
            }`}
          >
            {listening ? "🎤 Listening..." : "🎤 Speak"}
          </button>

          <button
            onClick={handleTranslate}
            className="mt-4 bg-indigo-600 px-4 py-2 rounded"
          >
            {loading ? "Translating..." : "Translate"}
          </button>

          {error && <p className="text-red-400 mt-2">{error}</p>}
        </div>

        {/* OUTPUT */}
        <div className="w-1/2 p-6 flex flex-col">
          <div className="flex-1">
            {loading ? "Translating..." : result || "Output here..."}
          </div>

          {detected && (
            <div className="text-xs text-gray-400 mt-2">
              Detected: {languageLabels[detected] || detected}
            </div>
          )}

          {result && (
            <div
              className={`text-xs mt-1 ${
                confidence > 0.85
                  ? "text-green-400"
                  : confidence > 0.6
                    ? "text-yellow-400"
                    : "text-red-400"
              }`}
            >
              Confidence: {(confidence * 100).toFixed(2)}%
            </div>
          )}

          {result && (
            <div className="mt-4 flex gap-3 items-center">
              {/* 🔊 SPEAK BUTTON */}
              <button
                onClick={handleSpeak}
                className="bg-green-600 px-3 py-1 rounded hover:bg-green-500 transition"
              >
                🔊 Speak
              </button>

              <button onClick={() => navigator.clipboard.writeText(result)}>
                Copy
              </button>

              <button onClick={handleSwap}>🔄</button>

              <button onClick={handleClear}>Clear</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Translator;
