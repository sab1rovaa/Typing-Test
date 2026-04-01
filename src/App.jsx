import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const TEXT_BANK = [
  "React foydalanuvchi interfeyslarini yaratish uchun eng mashhur kutubxonadir.",
  "Dasturlashni o'rganish sabr va doimiy harakatni talab qiladigan jarayon.",
  "Zamonaviy texnologiyalar hayotimizni tubdan o'zgartirib yubormoqda.",
  "Frontend dasturchi bo'lish uchun HTML, CSS va JavaScriptni yaxshi bilish shart."
];

function App() {
  const [targetText, setTargetText] = useState(TEXT_BANK[0]);
  const [userInput, setUserInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(30); // 30 soniyalik taymer
  const [isActive, setIsActive] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Taymerni boshqarish
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      calculateResult();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startTest = () => {
    setIsActive(true);
    setIsFinished(false);
    setTimeLeft(30);
    setUserInput("");
    setWpm(0);
    setTargetText(TEXT_BANK[Math.floor(Math.random() * TEXT_BANK.length)]);
  };

  const calculateResult = () => {
    setIsActive(false);
    setIsFinished(true);
    const words = userInput.trim().split(/\s+/).length;
    setWpm(words * 2); // 30 soniya bo'lgani uchun 2 ga ko'paytiramiz (1 daqiqaga hisoblash uchun)
  };

  const handleInput = (e) => {
    if (!isActive && !isFinished) setIsActive(true);
    setUserInput(e.target.value);
  };

  return (
    <div className="typing-game fade-in">
      <div className="stats-header">
        <div className={`timer ${timeLeft < 10 ? 'urgent' : ''}`}>
          ⏱ {timeLeft}s
        </div>
        <h1>Typing Speed Test</h1>
      </div>

      <div className="text-container">
        {targetText.split("").map((char, index) => {
          let className = "char";
          if (index < userInput.length) {
            className += userInput[index] === char ? " correct" : " incorrect";
          }
          return <span key={index} className={className}>{char}</span>;
        })}
      </div>

      <textarea
        value={userInput}
        onChange={handleInput}
        disabled={isFinished || (timeLeft === 0)}
        placeholder="Yozishni boshlang, taymer avtomatik ishga tushadi..."
        className="typing-area"
      />

      {isFinished && (
        <div className="results-overlay">
          <div className="result-card">
            <h2>Natija: <span className="highlight">{wpm} WPM</span></h2>
            <p>Siz 30 soniyada {userInput.length} ta belgi yozdingiz.</p>
            <button className="retry-btn" onClick={startTest}>Qayta urinish</button>
          </div>
        </div>
      )}

      {!isActive && !isFinished && (
        <button className="start-btn" onClick={startTest}>Boshlash</button>
      )}
    </div>
  );
}

export default App;