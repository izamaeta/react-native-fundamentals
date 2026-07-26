import React, { useState } from 'react';

const QUESTIONS = [
  {
    id: 1,
    question: "React'te state yönetimi için hangi hook kullanılır?",
    answers: ["useEffect", "useState", "useContext", "useRef"],
    correctAnswer: 1,
    explanation: "useState hook'u, React component'lerinde state (durum) yönetimi için kullanılır. Component'in yeniden render olmasını sağlayan dinamik veri tutmaya yarar."
  },
  {
    id: 2,
    question: "JSX nedir?",
    answers: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript XHTML"],
    correctAnswer: 0,
    explanation: "JSX (JavaScript XML), React'te kullanılan ve JavaScript içinde HTML benzeri kod yazmamızı sağlayan bir syntax extension'dır."
  },
  {
    id: 3,
    question: "Component'ler arası veri aktarımı için ne kullanılır?",
    answers: ["State", "Props", "Hooks", "Events"],
    correctAnswer: 1,
    explanation: "Props (properties), React'te parent component'ten child component'e veri aktarımı için kullanılır. Component'leri yeniden kullanılabilir yapar."
  },
  {
    id: 4,
    question: "React'te liste render ederken hangi prop zorunludur?",
    answers: ["id", "index", "key", "value"],
    correctAnswer: 2,
    explanation: "key prop'u, React'in liste elemanlarını verimli bir şekilde takip edebilmesi ve güncelleyebilmesi için gereklidir. Her eleman için unique olmalıdır."
  },
  {
    id: 5,
    question: "Conditional rendering için hangi JavaScript operatörü sık kullanılır?",
    answers: ["&&", "||", "??", "Hepsi"],
    correctAnswer: 3,
    explanation: "Conditional rendering için && (ve), || (veya), ?? (nullish coalescing) ve ternary (?:) operatörleri kullanılabilir. Duruma göre hepsi tercih edilebilir."
  }
];

function QuestionCard({ question, onAnswerClick, selectedAnswer, showResult, onContinue }) {
  return (
    <div className="question-card">
      <h2 className="question-title">{question.question}</h2>
      <div className="answers-container">
        {question.answers.map((answer, index) => {
          let buttonClass = "answer-btn";
          
          if (showResult) {
            if (index === question.correctAnswer) {
              buttonClass += " correct";
            } else if (index === selectedAnswer) {
              buttonClass += " incorrect";
            }
          }
          
          return (
            <button
              key={index}
              className={buttonClass}
              onClick={() => onAnswerClick(index)}
              disabled={showResult}
            >
              {answer}
            </button>
          );
        })}
      </div>
      
      {showResult && (
        <>
          <div className="explanation">
            <strong>💡 Açıklama:</strong> {question.explanation}
          </div>
          <button className="continue-btn" onClick={onContinue}>
            Devam Et →
          </button>
        </>
      )}
    </div>
  );
}

function ResultsScreen({ score, totalQuestions, onRestart }) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  return (
    <div className="results-screen">
      <h1 className="results-title">Quiz Tamamlandı! 🎉</h1>
      <div className="score-display">
        <p className="score-text">You scored {score} out of {totalQuestions}!</p>
        <p className="percentage">Başarı Oranı: {percentage}%</p>
      </div>
      <button className="restart-btn" onClick={onRestart}>
        Restart Quiz
      </button>
    </div>
  );
}

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerClick = (selectedIndex) => {
    if (showResult) return;
    
    const currentQuestion = QUESTIONS[currentQuestionIndex];
    
    setSelectedAnswer(selectedIndex);
    setShowResult(true);
  
    if (selectedIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleContinue = () => {
    if (currentQuestionIndex + 1 < QUESTIONS.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsQuizComplete(false);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="app-title">QuickQuiz 🧠</h1>

        {!isQuizComplete ? (
          <>
            <div className="progress">
              Soru {currentQuestionIndex + 1} / {QUESTIONS.length}
            </div>
            <QuestionCard
              question={QUESTIONS[currentQuestionIndex]}
              onAnswerClick={handleAnswerClick}
              selectedAnswer={selectedAnswer}
              showResult={showResult}
              onContinue={handleContinue}
            />
          </>
        ) : (
          <ResultsScreen
            score={score}
            totalQuestions={QUESTIONS.length}
            onRestart={handleRestart}
          />
        )}
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .app::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: moveBackground 20s linear infinite;
        }

        @keyframes moveBackground {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        .container {
          background: white;
          border-radius: 20px;
          padding: 40px;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 1;
        }

        .app-title {
          text-align: center;
          color: #667eea;
          margin-bottom: 30px;
          font-size: 2.5em;
          animation: glow 2s ease-in-out infinite;
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(102, 126, 234, 0.5),
                         0 0 20px rgba(102, 126, 234, 0.3);
          }
          50% {
            text-shadow: 0 0 20px rgba(102, 126, 234, 0.8),
                         0 0 30px rgba(102, 126, 234, 0.5),
                         0 0 40px rgba(102, 126, 234, 0.3);
          }
        }

        .progress {
          text-align: center;
          color: #666;
          margin-bottom: 20px;
          font-size: 1.1em;
          font-weight: 500;
          position: relative;
          padding: 10px;
        }

        .progress::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 3px;
          background: linear-gradient(90deg, #667eea, #764ba2, #667eea);
          background-size: 200% 100%;
          animation: shimmer 2s linear infinite;
          border-radius: 2px;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        .question-card {
          animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .question-title {
          color: #333;
          margin-bottom: 30px;
          font-size: 1.5em;
          line-height: 1.5;
        }

        .answers-container {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .answer-btn {
          background: #f8f9fa;
          border: 2px solid #e9ecef;
          border-radius: 12px;
          padding: 18px 24px;
          font-size: 1.1em;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
          color: #333;
          font-weight: 500;
          position: relative;
          overflow: hidden;
        }

        .answer-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(102, 126, 234, 0.1);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .answer-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .answer-btn:hover {
          background: #667eea;
          color: white;
          border-color: #667eea;
          transform: translateX(5px) scale(1.02);
        }

        .answer-btn:disabled {
          cursor: not-allowed;
        }

        .answer-btn:disabled:hover {
          transform: none;
        }

        .answer-btn.correct {
          background: #d4edda;
          border-color: #28a745;
          border-width: 3px;
          color: #155724;
          animation: correctPulse 0.6s ease-out;
        }

        @keyframes correctPulse {
          0% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(40, 167, 69, 0.7);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 0 10px rgba(40, 167, 69, 0);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(40, 167, 69, 0);
          }
        }

        .answer-btn.incorrect {
          background: #f8d7da;
          border-color: #dc3545;
          border-width: 3px;
          color: #721c24;
          animation: shake 0.5s ease-out;
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-10px);
          }
          75% {
            transform: translateX(10px);
          }
        }

        .answer-btn:active {
          transform: scale(0.98);
        }

        .explanation {
          margin-top: 25px;
          padding: 20px;
          background: #e7f3ff;
          border-left: 4px solid #667eea;
          border-radius: 8px;
          color: #333;
          line-height: 1.6;
          animation: slideDown 0.4s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .explanation strong {
          color: #667eea;
          display: block;
          margin-bottom: 8px;
        }

        .continue-btn {
          width: 100%;
          margin-top: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          background-size: 200% 200%;
          color: white;
          border: none;
          border-radius: 12px;
          padding: 16px 30px;
          font-size: 1.1em;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: slideDown 0.4s ease-out, gradientShift 3s ease infinite;
          position: relative;
          overflow: hidden;
        }

        @keyframes gradientShift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .continue-btn::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .continue-btn:hover::after {
          width: 300px;
          height: 300px;
        }

        .continue-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .continue-btn:active {
          transform: translateY(0) scale(0.98);
        }

        .results-screen {
          text-align: center;
          animation: fadeIn 0.5s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .results-title {
          color: #667eea;
          margin-bottom: 30px;
          font-size: 2em;
        }

        .score-display {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 30px;
          margin-bottom: 30px;
        }

        .score-text {
          font-size: 1.8em;
          color: #333;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .percentage {
          font-size: 1.3em;
          color: #667eea;
          font-weight: 600;
        }

        .restart-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          background-size: 200% 200%;
          color: white;
          border: none;
          border-radius: 12px;
          padding: 18px 40px;
          font-size: 1.2em;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: gradientShift 3s ease infinite;
          position: relative;
          overflow: hidden;
        }

        .restart-btn::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .restart-btn:hover::after {
          width: 300px;
          height: 300px;
        }

        .restart-btn:hover {
          transform: translateY(-2px) scale(1.05);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.5);
        }

        .restart-btn:active {
          transform: translateY(0) scale(0.98);
        }

        @media (max-width: 600px) {
          .container {
            padding: 25px;
          }

          .app-title {
            font-size: 2em;
          }

          .question-title {
            font-size: 1.2em;
          }

          .answer-btn {
            padding: 15px 20px;
            font-size: 1em;
          }
        }
      `}</style>
    </div>
  );
}