"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const Page = () => {
  const paragraphs = [
    "Music influences emotions, memory, and creativity in profound ways. Listening to melodies can reduce stress, inspire focus, or bring joy. Across cultures, rhythms and instruments unite people, communicating feelings words alone often cannot express effectively.",

    "Travel broadens perspectives by exposing individuals to diverse cultures, traditions, and lifestyles. Meeting new people and experiencing different environments encourages empathy, adaptability, and curiosity, fostering personal growth while building unforgettable memories and meaningful connections.",

    "Healthy communication is vital for strong relationships, whether personal or professional. Listening attentively, expressing thoughts clearly, and respecting differences allow trust to grow, resolve conflicts peacefully, and strengthen bonds that last through both challenges and success.",

    "Failure is often misunderstood as the opposite of success, yet it is actually an essential part of learning. Each mistake provides valuable lessons, shaping resilience, improving skills, and preparing us for bigger opportunities ahead.",

    "Exercise supports not only physical fitness but also mental well-being. Regular activity improves cardiovascular health, strengthens muscles, boosts energy levels, and reduces stress, helping individuals live longer, healthier lives filled with confidence and vitality.",

    "Innovation flourishes when curiosity meets persistence. Breakthroughs rarely happen instantly; they result from trial, error, and creative thinking. Inventors and thinkers who embrace challenges ultimately create solutions that redefine industries and improve human experiences worldwide.",

    "Leadership is not about control but about service. A great leader motivates others, encourages collaboration, and empowers individuals to reach their full potential, creating environments where teams grow stronger and accomplish remarkable results together.",

    "Time management determines productivity and focus in daily life. Prioritizing essential tasks, setting realistic goals, and eliminating distractions allow individuals to achieve balance, reduce stress, and maintain consistent progress toward meaningful long-term achievements and growth.",

    "Kindness has the power to transform interactions, relationships, and communities. Small gestures, such as offering help or speaking kindly, inspire positivity, strengthen bonds, and encourage others to spread compassion, creating a ripple effect of good.",

    "Education builds the foundation for opportunity, innovation, and empowerment. Beyond formal schooling, lifelong learning shapes critical thinking, problem-solving, and adaptability, enabling individuals to navigate challenges and contribute meaningfully to society, communities, and their personal aspirations.",

    "Learning JavaScript requires patience, practice, and experimentation. Beginners often face difficulties with asynchronous programming, scope, closures, and debugging, but with persistence, these challenges transform into valuable lessons that help build strong problem-solving abilities over time.",

    "Technology shapes our daily lives in countless ways, from smartphones and laptops to artificial intelligence systems that process vast amounts of data. Each advancement changes how we work, interact, and solve complex challenges in society and business.",

    "A balanced routine involves taking care of physical health, nurturing emotional well-being, and continuing personal development. Maintaining discipline with consistent habits helps achieve long-term goals while finding joy in small victories along the journey of growth.",

    "Nature demonstrates resilience and balance in extraordinary ways. Plants adapt to harsh climates, animals survive through cooperation, and ecosystems thrive on harmony. Observing these processes teaches us patience, creativity, and determination when facing personal struggles and challenges.",

    "Reading regularly strengthens imagination, improves vocabulary, and builds empathy by exposing us to diverse perspectives. Books encourage curiosity, provide knowledge, and inspire innovative ideas that shape how we think, solve problems, and contribute to meaningful conversations.",

    "Teamwork is essential in modern environments where projects require collaboration, trust, and effective communication. Shared goals motivate individuals to contribute their strengths while respecting others, creating synergy that produces better outcomes than solitary efforts could achieve alone.",

    "History teaches us valuable lessons about resilience, mistakes, and triumphs. By examining past struggles, cultural movements, and innovations, we gain insights that help us avoid repeating failures while applying strategies that once proved successful in building progress.",

    "Continuous learning helps us adapt to an ever-changing world. Technology, industries, and skills evolve quickly, making curiosity and persistence essential qualities. People who dedicate time to growth unlock opportunities that shape careers and enrich lives with fulfillment.",

    "Creativity thrives when individuals allow themselves to experiment without fear of failure. Mistakes often reveal unexpected solutions, and curiosity fuels exploration, leading to innovation. This mindset encourages resilience while nurturing imagination in every stage of personal development.",

    "Discipline bridges the gap between goals and accomplishments. Motivation might fade, but consistent effort, routines, and focus create progress. Small actions, performed daily, compound over time, producing results that transform dreams into achievements worth celebrating and remembering."
  ];


  const [ParagraphAssigned, setParagraphAssigned] = useState("");
  const [ParagraphTyped, setParagraphTyped] = useState("");
  const [isAllCorrect, setisAllCorrect] = useState(false);

  const [isTimerStarted, setisTimerStarted] = useState(false);
  const [Time, setTime] = useState(0);
  const [BestWPM, setBestWPM] = useState(null);

  const ref = useRef(null);

  const assignParagraph = () => {
    const random = Math.floor(Math.random() * paragraphs.length);
    setParagraphAssigned(paragraphs[random]);
    setParagraphTyped("");
    setisTimerStarted(false);
    setisAllCorrect(false);
    setTime(0);
    clearInterval(ref.current);
    ref.current = null;
  };

  useEffect(() => {
    const wpm = localStorage.getItem('wpm') || 0
    setBestWPM(wpm)
    assignParagraph();
  }, []);

  const startTimer = () => {
    if (ref.current) return;
    ref.current = setInterval(() => {
      setTime((p) => p + 1);
    }, 1000);
  };

  useEffect(() => {
    if (!ParagraphTyped) return;

    if (!isTimerStarted) {
      startTimer();
      setisTimerStarted(true);
    }

    if (ParagraphTyped.length === ParagraphAssigned.length) {
      setisAllCorrect(true);
      clearInterval(ref.current);
      ref.current = null;
    }
  }, [ParagraphTyped]);

  // cleanup on unmount
  useEffect(() => {
    return () => clearInterval(ref.current);
  }, []);

  const calculateResults = () => {
    const totalChars = ParagraphAssigned.length;
    const typedChars = ParagraphTyped.length;
    let correctChars = 0;

    for (let i = 0; i < typedChars; i++) {
      if (ParagraphAssigned[i] === ParagraphTyped[i]) correctChars++;
    }

    const mistakes = typedChars - correctChars;
    const accuracy = ((correctChars / totalChars) * 100).toFixed(2);
    const wordsTyped = ParagraphTyped.trim().split(/\s+/).length || 0;
    const wpm = Time > 0 ? ((wordsTyped / Time) * 60).toFixed(2) : 0;

    if (isAllCorrect) {
      if (!BestWPM || wpm > BestWPM) {
        setBestWPM(wpm)
        localStorage.setItem('wpm',wpm)
      };
    }

    return { totalChars, typedChars, correctChars, mistakes, accuracy, wordsTyped, wpm };
  };

  const { totalChars, correctChars, mistakes, accuracy, wordsTyped, wpm } =
    calculateResults();

  return (
    <div className="p-6 max-w-4xl mx-auto text-gray-200">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-sm md:text-xl font-bold text-blue-400">Typing Speed Test</h1>
        <div className="flex gap-4 items-center">
          <p className="font-semibold">{Time}s</p>
          <button
            onClick={assignParagraph}
            className="bg-gray-900 rounded-xl px-5 py-2 font-semibold text-xs md:text-sm border border-gray-700 hover:bg-gray-700 transition"
          >
            New Test
          </button>
        </div>
      </div>

      {/* Paragraph */}
      <motion.div
        className="bg-[#ffffff12] rounded-xl border border-gray-800 p-4 mb-4 text-lg md:text-xl leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {ParagraphAssigned.split("").map((itm, idx) => (
          <span
            key={idx}
            className={
              ParagraphTyped.length > idx
                ? ParagraphAssigned[idx] === ParagraphTyped[idx]
                  ? "text-gray-100"
                  : "text-red-500"
                : "text-gray-500"
            }
          >
            {
              ParagraphTyped.length > idx ? ParagraphAssigned[idx] === " " ? ParagraphTyped[idx] !== " " ? "-" : " " : itm : itm
            }
          </span>
        ))}
      </motion.div>

      {/* Typing Box */}
      <textarea
        placeholder="Start typing here..."
        value={ParagraphTyped}
        onChange={(e) => {
          if (ParagraphTyped.length >= ParagraphAssigned.length) return;
          setParagraphTyped(e.target.value);
        }}
        className="bg-[#ffffff12] w-full min-h-[8rem] rounded-xl border border-gray-800 p-3 text-lg md:text-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Live Stats */}
      {isTimerStarted && !isAllCorrect && (
        <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm md:text-base">
          <div className="p-3 bg-gray-800 rounded-lg">
            <b>WPM</b>
            <p>{wpm}</p>
          </div>
          <div className="p-3 bg-gray-800 rounded-lg">
            <b>Accuracy</b>
            <p>{accuracy}%</p>
          </div>
          <div className="p-3 bg-gray-800 rounded-lg">
            <b>Mistakes</b>
            <p>{mistakes}</p>
          </div>
        </div>
      )}

      {/* Final Results */}
      {isAllCorrect && (
        <motion.div
          className="mt-6 bg-[#ffffff12] rounded-xl border border-gray-800 p-6 text-lg md:text-xl text-gray-200"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h2 className="text-2xl font-bold mb-4 text-green-400">
            Test Completed!
          </h2>
          <ul className="space-y-2">
            <li><b>Time Taken:</b> {Time} seconds</li>
            <li><b>Words Typed:</b> {wordsTyped}</li>
            <li><b>WPM:</b> {wpm}</li>
            <li><b>Total Characters:</b> {totalChars}</li>
            <li><b>Correct Characters:</b> {correctChars}</li>
            <li><b>Mistakes:</b> {mistakes}</li>
            <li><b>Accuracy:</b> {accuracy}%</li>
            {BestWPM && <li><b> Best WPM:</b> {BestWPM}</li>}
          </ul>
          <button
            onClick={assignParagraph}
            className="mt-4 p-3 px-6 rounded-xl cursor-pointer text-sm font-semibold bg-blue-600 hover:bg-blue-500 transition"
          >
            Play Again
          </button>
        </motion.div>
      )}
      <div className="font-semibold text-gray-700 z-30 fixed right-6 bottom-6">
        Developed By Prajwal Neupane.
      </div>
    </div>
  );
};

export default Page;
