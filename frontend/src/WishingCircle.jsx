import React, { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:8000/api/messages';

export default function WishingCircle() {
  const [wishes, setWishes] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [showInput, setShowInput] = useState(true);
  const [showRipple, setShowRipple] = useState(false);
  const [hoveredStar, setHoveredStar] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    try {
      const response = await fetch(API_BASE);
      if (response.ok) {
        const data = await response.json();
        setWishes(data);
      }
    } catch (error) {
      console.error('Failed to fetch wishes:', error);
    }
  };

  const handleSubmit = async () => {
    if (!inputValue.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setShowRipple(true);

    try {
      const response = await fetch(API_BASE + '/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputValue,
          author: 'Anonymous'
        })
      });

      if (response.ok) {
        const newWish = await response.json();
        
        setTimeout(() => {
          setShowInput(false);
          setTimeout(() => {
            setWishes(prev => [...prev, newWish]);
            setInputValue('');
            setShowInput(true);
            setShowRipple(false);
            setIsSubmitting(false);
          }, 800);
        }, 600);
      } else {
        setShowRipple(false);
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Failed to submit wish:', error);
      setShowRipple(false);
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <>
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet"
      />
      <div className="wishing-container">
        <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @keyframes voidBreath {
          0%, 100% { 
            background-position: 0% 50%;
          }
          50% { 
            background-position: 100% 50%;
          }
        }

        .wishing-container {
          min-height: 100vh;
          background: linear-gradient(270deg, 
            #000000 0%, 
            #0a0015 20%, 
            #1a0033 40%, 
            #0d001a 60%, 
            #000000 80%,
            #000509 100%
          );
          background-size: 400% 400%;
          animation: voidBreath 40s ease infinite;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .void-particles {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          z-index: 0;
        }

        .void-particle {
          position: absolute;
          width: 1px;
          height: 1px;
          background: rgba(88, 101, 242, 0.3);
          animation: drift 60s linear infinite;
        }

        @keyframes drift {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }

        .star-field {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .star {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(147, 161, 255, 0.4);
          border-radius: 50%;
          cursor: pointer;
          animation: lonelyStar 8s ease-in-out infinite;
          box-shadow: 
            0 0 4px rgba(147, 161, 255, 0.2),
            0 0 8px rgba(147, 161, 255, 0.1);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          filter: blur(0.3px);
        }

        .star:hover {
          width: 6px;
          height: 6px;
          background: rgba(199, 210, 254, 0.9);
          box-shadow: 
            0 0 20px rgba(147, 161, 255, 0.6),
            0 0 40px rgba(147, 161, 255, 0.3),
            0 0 60px rgba(88, 101, 242, 0.2);
          animation: none;
          filter: blur(0px);
        }

        @keyframes lonelyStar {
          0%, 100% { 
            opacity: 0.2; 
            transform: scale(0.8);
          }
          50% { 
            opacity: 0.6; 
            transform: scale(1);
          }
        }

        .star-tooltip {
          position: absolute;
          background: rgba(10, 10, 25, 0.98);
          color: rgba(199, 210, 254, 0.85);
          padding: 12px 20px;
          border-radius: 4px;
          font-size: 13px;
          font-family: 'Georgia', serif;
          font-style: italic;
          pointer-events: none;
          z-index: 1000;
          white-space: nowrap;
          max-width: 400px;
          overflow: hidden;
          text-overflow: ellipsis;
          border: 1px solid rgba(88, 101, 242, 0.2);
          box-shadow: 
            0 8px 32px rgba(0, 0, 0, 0.8),
            inset 0 1px 0 rgba(147, 161, 255, 0.1);
          transform: translate(-50%, -120%);
          letter-spacing: 0.3px;
          line-height: 1.6;
        }

        .input-container {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 40px 20px;
        }

        .wishing-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 500px;
          height: 500px;
          border: 1px solid rgba(88, 101, 242, 0.15);
          border-radius: 50%;
          box-shadow: 
            0 0 80px rgba(88, 101, 242, 0.1),
            inset 0 0 80px rgba(88, 101, 242, 0.05);
          animation: ring-pulse 8s ease-in-out infinite;
          z-index: 2;
        }

        @keyframes ring-pulse {
          0%, 100% { 
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.3;
            border-color: rgba(88, 101, 242, 0.15);
          }
          50% { 
            transform: translate(-50%, -50%) scale(1.02);
            opacity: 0.5;
            border-color: rgba(88, 101, 242, 0.25);
          }
        }

        .ring-ripple {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 500px;
          height: 500px;
          border: 2px solid rgba(147, 161, 255, 0.6);
          border-radius: 50%;
          animation: ripple 2s ease-out;
          z-index: 3;
        }

        @keyframes ripple {
          0% {
            width: 500px;
            height: 500px;
            opacity: 0.8;
            border-width: 2px;
          }
          100% {
            width: 1200px;
            height: 1200px;
            opacity: 0;
            border-width: 0px;
          }
        }

        .wish-input {
          background: rgba(10, 10, 25, 0.6);
          border: 1px solid rgba(88, 101, 242, 0.2);
          color: rgba(199, 210, 254, 0.9);
          padding: 18px 32px;
          border-radius: 2px;
          font-size: 15px;
          font-family: 'Georgia', serif;
          width: 100%;
          max-width: 600px;
          outline: none;
          transition: all 0.4s ease;
          box-shadow: 
            0 4px 32px rgba(0, 0, 0, 0.5),
            inset 0 1px 0 rgba(147, 161, 255, 0.05);
          letter-spacing: 0.5px;
          font-style: italic;
        }

        .wish-input::placeholder {
          color: rgba(147, 161, 255, 0.3);
          font-style: italic;
        }

        .wish-input:focus {
          border-color: rgba(88, 101, 242, 0.4);
          background: rgba(10, 10, 25, 0.8);
          box-shadow: 
            0 4px 48px rgba(88, 101, 242, 0.2),
            inset 0 1px 0 rgba(147, 161, 255, 0.1);
        }

        .submit-wish {
          background: transparent;
          border: 1px solid rgba(88, 101, 242, 0.3);
          color: rgba(147, 161, 255, 0.8);
          padding: 12px 48px;
          border-radius: 2px;
          font-size: 13px;
          font-family: 'Georgia', serif;
          cursor: pointer;
          margin-top: 24px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
          font-weight: 400;
          letter-spacing: 2px;
          text-transform: lowercase;
        }

        .submit-wish:hover:not(:disabled) {
          background: rgba(88, 101, 242, 0.08);
          border-color: rgba(88, 101, 242, 0.5);
          color: rgba(199, 210, 254, 0.95);
          box-shadow: 
            0 8px 32px rgba(88, 101, 242, 0.3),
            inset 0 1px 0 rgba(147, 161, 255, 0.1);
        }

        .submit-wish:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .fade-in {
          animation: fadeIn 1.2s ease-in;
        }

        .fade-out {
          animation: fadeOut 1.5s ease-out forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
            transform: translateY(-60px);
          }
        }

        .title {
          color: rgba(147, 161, 255, 0.5);
          font-size: 28px;
          margin-bottom: 60px;
          text-shadow: 0 0 40px rgba(88, 101, 242, 0.2);
          font-weight: 300;
          font-family: 'Georgia', serif;
          letter-spacing: 8px;
          text-transform: lowercase;
          line-height: 1.8;
        }

        .subtitle {
          color: rgba(147, 161, 255, 0.25);
          font-size: 12px;
          margin-top: -50px;
          margin-bottom: 50px;
          font-family: 'Georgia', serif;
          font-style: italic;
          letter-spacing: 1px;
          opacity: 0.6;
        }
      `}</style>

      <div className="void-particles">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="void-particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 60}s`,
              animationDuration: `${40 + Math.random() * 40}s`
            }}
          />
        ))}
      </div>

      <div className="wishing-ring"></div>
      
      {showRipple && <div className="ring-ripple" data-testid="ring-ripple"></div>}

      <div className="star-field" data-testid="star-field">
        {wishes.map((wish, index) => {
          const angle = (index / wishes.length) * Math.PI * 2;
          const radius = 200 + (index % 3) * 100;
          const x = 50 + Math.cos(angle) * (radius / 10);
          const y = 50 + Math.sin(angle) * (radius / 10);
          
          return (
            <div
              key={wish.id}
              className="star"
              data-testid="star"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                animationDelay: `${index * 0.5}s`
              }}
              onMouseEnter={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHoveredStar({
                  message: wish.message,
                  x: rect.left + rect.width / 2,
                  y: rect.top
                });
              }}
              onMouseLeave={() => setHoveredStar(null)}
            />
          );
        })}
      </div>

      {hoveredStar && (
        <div
          className="star-tooltip"
          data-testid="star-tooltip"
          style={{
            left: `${hoveredStar.x}px`,
            top: `${hoveredStar.y}px`
          }}
        >
          {hoveredStar.message}
        </div>
      )}

      <div className={`input-container ${showInput ? 'fade-in' : 'fade-out'}`}>
        {showInput && (
          <>
            <h1 className="title">the wishing circle</h1>
            <p className="subtitle">we are all just dust, reaching for distant light</p>
            <div>
              <input
                type="text"
                className="wish-input"
                data-testid="wish-input"
                placeholder="whisper into the void... perhaps someone will hear"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isSubmitting}
              />
              <div>
                <button
                  type="button"
                  className="submit-wish"
                  data-testid="submit-wish"
                  onClick={handleSubmit}
                  disabled={isSubmitting || !inputValue.trim()}
                >
                  release into darkness
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
    </>
  );
}