import React, { useEffect, useState, useCallback } from 'react';
import './RhythmGame.css';

interface RhythmGameProps {
  targetBPM: number;
  requiredTaps: number;
  onTap: () => void;
  onComplete: () => void;
  taps: number[];
}

export const RhythmGame: React.FC<RhythmGameProps> = ({
  targetBPM,
  requiredTaps,
  onTap,
  onComplete,
  taps,
}) => {
  const [currentBPM, setCurrentBPM] = useState<number>(0);
  const [feedback, setFeedback] = useState<'too-slow' | 'too-fast' | 'perfect' | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (taps.length >= 2) {
      const lastTwoTaps = taps.slice(-2);
      const interval = lastTwoTaps[1] - lastTwoTaps[0];
      const bpm = Math.round(60000 / interval);
      setCurrentBPM(bpm);

      // Provide feedback
      const deviation = Math.abs(bpm - targetBPM);
      if (deviation <= 5) {
        setFeedback('perfect');
      } else if (bpm < targetBPM) {
        setFeedback('too-slow');
      } else {
        setFeedback('too-fast');
      }
    }

    setProgress((taps.length / requiredTaps) * 100);

    if (taps.length >= requiredTaps) {
      setTimeout(() => {
        onComplete();
      }, 500);
    }
  }, [taps, targetBPM, requiredTaps, onComplete]);

  const handleTap = useCallback(() => {
    onTap();
    // Haptic feedback if available
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  }, [onTap]);

  const getFeedbackText = () => {
    switch (feedback) {
      case 'perfect':
        return '✨ Отлично!';
      case 'too-slow':
        return '⬆️ Быстрее!';
      case 'too-fast':
        return '⬇️ Медленнее!';
      default:
        return 'Нажимайте в ритме';
    }
  };

  return (
    <div className="rhythm-game">
      <div className="rhythm-header">
        <div className="rhythm-info">
          <div className="rhythm-counter">
            <span className="counter-current">{taps.length}</span>
            <span className="counter-separator">/</span>
            <span className="counter-total">{requiredTaps}</span>
          </div>
          <div className="rhythm-label">Компрессий</div>
        </div>

        <div className="rhythm-bpm">
          <div className="bpm-value">{currentBPM}</div>
          <div className="bpm-label">уд/мин</div>
          <div className="bpm-target">Цель: {targetBPM}</div>
        </div>
      </div>

      <div className="rhythm-progress">
        <div
          className="rhythm-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className={`rhythm-feedback ${feedback || ''}`}>
        {getFeedbackText()}
      </div>

      <div className="rhythm-tap-area" onClick={handleTap}>
        <div className="tap-button">
          <div className="tap-pulse" />
          <div className="tap-icon">👊</div>
          <div className="tap-text">Нажать</div>
        </div>

        {/* Metronome Indicator */}
        <div className="metronome">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`metronome-beat ${
                taps.length % 4 === i ? 'active' : ''
              }`}
              style={{
                animationDelay: `${(i * 60) / targetBPM}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="rhythm-hint">
        💡 Держите ритм "Stayin' Alive"
      </div>
    </div>
  );
};
