import React, { useEffect, useState } from 'react';
import type { PatientCondition } from '../types/game';
import './PatientView.css';

interface PatientViewProps {
  condition: PatientCondition;
  onTap?: () => void;
  showHeartbeat?: boolean;
}

export const PatientView: React.FC<PatientViewProps> = ({
  condition,
  onTap,
  showHeartbeat = false,
}) => {
  const [pulseWaves, setPulseWaves] = useState<number[]>([]);

  useEffect(() => {
    if (condition.pulse && condition.heartRate > 0) {
      const interval = setInterval(() => {
        setPulseWaves(prev => [...prev, Date.now()]);
      }, 60000 / condition.heartRate);

      return () => clearInterval(interval);
    }
  }, [condition.pulse, condition.heartRate]);

  useEffect(() => {
    const cleanup = setInterval(() => {
      setPulseWaves(prev => prev.filter(time => Date.now() - time < 2000));
    }, 100);

    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="patient-view" onClick={onTap}>
      <div className="patient-container">
        {/* Patient Figure */}
        <div className={`patient-figure ${condition.consciousness === 'unconscious' ? 'unconscious' : ''}`}>
          {/* Head */}
          <div className="patient-head">
            <div className="patient-eyes">
              <div className={`eye ${condition.consciousness === 'unconscious' ? 'closed' : ''}`} />
              <div className={`eye ${condition.consciousness === 'unconscious' ? 'closed' : ''}`} />
            </div>
          </div>

          {/* Body */}
          <div className="patient-body">
            {/* Heart Area */}
            <div className="patient-heart-area">
              {showHeartbeat && (
                <div className={`heart-icon ${condition.pulse ? 'beating' : 'stopped'}`}>
                  ❤️
                </div>
              )}

              {/* Pulse Waves */}
              {condition.pulse && pulseWaves.map((time) => (
                <div
                  key={time}
                  className="pulse-wave"
                  style={{
                    animationDelay: `${(Date.now() - time) / 1000}s`,
                  }}
                />
              ))}
            </div>

            {/* Chest Compression Zone */}
            <div className="chest-zone">
              <div className="chest-marker" />
            </div>
          </div>

          {/* Breathing Indicator */}
          {condition.breathing && (
            <div className="breathing-indicator">
              <div className="breath-wave" />
            </div>
          )}
        </div>

        {/* Status Indicators */}
        <div className="patient-status">
          <div className={`status-item ${condition.consciousness === 'unconscious' ? 'critical' : 'normal'}`}>
            <span className="status-icon">🧠</span>
            <span className="status-label">
              {condition.consciousness === 'unconscious' ? 'Без сознания' : 'В сознании'}
            </span>
          </div>

          <div className={`status-item ${!condition.breathing ? 'critical' : 'normal'}`}>
            <span className="status-icon">💨</span>
            <span className="status-label">
              {condition.breathing ? 'Дышит' : 'Не дышит'}
            </span>
          </div>

          <div className={`status-item ${!condition.pulse ? 'critical' : 'normal'}`}>
            <span className="status-icon">❤️</span>
            <span className="status-label">
              {condition.pulse ? `${condition.heartRate} уд/мин` : 'Пульс отсутствует'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
