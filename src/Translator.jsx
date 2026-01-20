import React, { useState, useEffect } from "react";
import { MdContentCopy } from "react-icons/md";
import { IoIosChatbubbles } from "react-icons/io";
import { MdTranslate } from "react-icons/md";
import { FaEraser } from "react-icons/fa6";

export default function Translator() {
  const [text, setText] = useState(""); // input text
  const [selectLanguage, setSelectLanguage] = useState(""); // target language
  const [translatedText, setTranslatedText] = useState(""); // translated text
  const [languages, setLanguages] = useState([]); // selectable languages
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchdata() {
    if (!text.trim()) return;

    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${selectLanguage}&dt=t&q=${encodeURIComponent(
          text
        )}`
      );

      const data = await res.json();
      setTranslatedText(data[0][0][0]);
    } catch (err) {
      console.error("Translation error:", err);
      setTranslatedText("Error translating text");
    }
  }
  function copyToClipboard() {
    if (!translatedText) return;

    navigator.clipboard.writeText(translatedText);
    setCopied(true);
    setMessage("Text Copied");

    setTimeout(() => {
      setCopied(false);
      setMessage("");
    }, 2000);
  }

  function clearText() {
    setText("");
    setTranslatedText("");
  }

  useEffect(() => {
    async function fetchLanguages() {
      try {
        const res = await fetch("https://libretranslate.com/languages");
        const data = await res.json();
        setLanguages(data);
      } catch (err) {
        console.error("Error fetching languages", err);
      }
    }

    fetchLanguages();
  }, []);

  return (
    <div className="bg-gradient-to-br from-[#667eea] to-[#764ba2] min-h-screen flex items-center justify-center">
      <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">
  
        <div className="text-center mb-8">
          <div className="flex items-center  justify-around gap-4 mb-4">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-lg opacity-30"></div>
              <div className="relative p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-xl">
                <MdTranslate className="text-white text-3xl md:text-4xl" />
              </div>
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent">
                Universal Translator
              </h1>
              <p className="text-gray-600 mt-2">
                Break language barriers instantly
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 rounded-full border border-blue-100">
            <IoIosChatbubbles className="text-xl text-blue-500" />
            <span className="text-sm font-medium text-gray-700">
              Supports <span className="font-bold text-blue-600">100+</span>{" "}
              languages
            </span>
          </div>
        </div>

        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
            placeholder="Type something to translate..."
            className="w-full min-h-[120px] max-h-[300px] p-4 border border-gray-300 rounded-xl resize-none
             focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span className="absolute bottom-3 right-4 text-xs text-gray-400">
            {text.length} chars
          </span>
        </div>

        <select
          value={selectLanguage}
          onChange={(e) => setSelectLanguage(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg mt-4"
        >
          <option value="" disabled>
            Select language
          </option>

          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

        <button
          onClick={fetchdata}
          class="w-full mt-5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 
                       text-white font-semibold py-4 rounded-xl transition-all duration-300 transform 
                       hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl mb-6"
        >
          <div class="flex items-center justify-center gap-2">
            <MdTranslate className="text-white text-2xl" />

            <span class="text-lg">Translate Now</span>
          </div>
        </button>

        <div
          className="w-full relative h-[80px] mt-5 p-4
             border border-gray-300 rounded-xl
             bg-gray-50 overflow-y-auto whitespace-pre-wrap"
        >
          <button
            onClick={copyToClipboard}
            className="absolute bottom-1 right-1 text-s  px-2 py-1 
              text-gray-400 hover:text-gray-600 transition  "
          >
            {<MdContentCopy />}
          </button>

          {/* Translated text */}
          <div className="h-full overflow-y-auto whitespace-pre-wrap pr-10">
            {translatedText || "Translation will appear here..."}
          </div>
        </div>

        {message && (
          <div className=" relative">
            <span
              className="inline-block text-xs text-gray-600 bg-gray-200
                  absolute  right-0 top-1  px-3 py-1 rounded-full animate-fade"
            >
              {message}
            </span>
          </div>
        )}

        <button
          onClick={clearText}
          className="text-sm text-gray-500 hover:text-gray-700  mt-4"
        >
          <div className="flex items-center gap-0.5">
            <FaEraser />
            <span>Clear All</span>
          </div>
        </button>
      </div>
    </div>
  );
}
