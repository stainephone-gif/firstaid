import React from 'react';
import type { GameScenario } from '../types/game';
import { useGameState } from '../hooks/useGameState';
import { Button } from './Button';
import { PatientView } from './PatientView';
import { RhythmGame } from './RhythmGame';
import './GameScreen.css';

interface GameScreenProps {
  scenario: GameScenario;
}

export const GameScreen: React.FC<GameScreenProps> = ({ scenario }) => {
  const {
    gameState,
    rhythmTaps,
    startGame,
    startAction,
    handleTap,
    completeAction,
    nextAction,
    restartGame,
  } = useGameState(scenario);

  const currentAction = gameState.actions[gameState.currentActionIndex];

  // Intro Phase
  if (gameState.phase === 'intro') {
    return (
      <div className="game-screen intro-screen">
        <div className="intro-content animate-fadeIn">
          <div className="intro-icon">🚨</div>
          <h1 className="intro-title text-gradient">{scenario.title}</h1>
          <p className="intro-description">{scenario.description}</p>

          <div className="intro-badge">
            <span className="badge-label">Сложность:</span>
            <span className={`badge-value ${scenario.difficulty}`}>
              {scenario.difficulty === 'beginner' && '🟢 Начальный'}
              {scenario.difficulty === 'intermediate' && '🟡 Средний'}
              {scenario.difficulty === 'advanced' && '🔴 Продвинутый'}
            </span>
          </div>

          <div className="intro-stats">
            <div className="stat-item">
              <span className="stat-value">{scenario.actions.length}</span>
              <span className="stat-label">Действий</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">~5</span>
              <span className="stat-label">Минут</span>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={startGame}
          >
            Начать тренировку
          </Button>

          <div className="intro-tip">
            💡 Совет: Включите звук для лучшего погружения
          </div>
        </div>
      </div>
    );
  }

  // Assessment Phase
  if (gameState.phase === 'assessment') {
    return (
      <div className="game-screen assessment-screen">
        <div className="assessment-content animate-slideUp">
          <div className="scene-header">
            <h2>Оценка ситуации</h2>
            <p>Изучите состояние пострадавшего</p>
          </div>

          <PatientView
            condition={gameState.patientCondition}
            showHeartbeat={true}
          />

          <div className="assessment-info glass-effect">
            <h3>Что вы видите?</h3>
            <ul className="condition-list">
              <li className={gameState.patientCondition.consciousness === 'unconscious' ? 'critical' : ''}>
                {gameState.patientCondition.consciousness === 'unconscious'
                  ? '⚠️ Пострадавший без сознания'
                  : '✓ Пострадавший в сознании'}
              </li>
              <li className={!gameState.patientCondition.breathing ? 'critical' : ''}>
                {gameState.patientCondition.breathing
                  ? '✓ Дыхание присутствует'
                  : '⚠️ Дыхание отсутствует'}
              </li>
              <li className={!gameState.patientCondition.pulse ? 'critical' : ''}>
                {gameState.patientCondition.pulse
                  ? `✓ Пульс ${gameState.patientCondition.heartRate} уд/мин`
                  : '⚠️ Пульс не прощупывается'}
              </li>
            </ul>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={startAction}
          >
            Начать оказание помощи
          </Button>
        </div>
      </div>
    );
  }

  // Action Phase
  if (gameState.phase === 'action' && currentAction) {
    return (
      <div className="game-screen action-screen">
        <div className="action-header">
          <div className="action-progress">
            <span className="progress-text">
              Действие {gameState.currentActionIndex + 1} из {gameState.actions.length}
            </span>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((gameState.currentActionIndex + 1) / gameState.actions.length) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="action-timer">
            <span className="timer-icon">⏱️</span>
            <span className="timer-value">{gameState.timeElapsed}s</span>
          </div>
        </div>

        <div className="action-content">
          <div className="action-title-card glass-effect">
            <h2>{currentAction.title}</h2>
            <p>{currentAction.description}</p>
          </div>

          {/* Rhythm Action (CPR Compressions) */}
          {currentAction.type === 'rhythm' && currentAction.targetBPM && (
            <RhythmGame
              targetBPM={currentAction.targetBPM}
              requiredTaps={currentAction.requiredTaps || 30}
              onTap={handleTap}
              onComplete={() => completeAction()}
              taps={rhythmTaps}
            />
          )}

          {/* Tap/Hold/Sequence Actions */}
          {(currentAction.type === 'tap' || currentAction.type === 'hold' || currentAction.type === 'sequence' || currentAction.type === 'drag') && (
            <div className="options-container">
              {currentAction.options?.map(option => (
                <button
                  key={option.id}
                  className="option-button glass-effect"
                  onClick={() => completeAction(option.id)}
                >
                  <span className="option-text">{option.label}</span>
                  <span className="option-arrow">→</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Feedback Phase
  if (gameState.phase === 'feedback' && currentAction) {
    const accuracy = currentAction.accuracy || 0;
    const isGoodAccuracy = accuracy >= 70;

    return (
      <div className="game-screen feedback-screen">
        <div className="feedback-content animate-fadeIn">
          <div className={`feedback-icon ${isGoodAccuracy ? 'success' : 'warning'}`}>
            {isGoodAccuracy ? '✅' : '⚠️'}
          </div>

          <h2 className="feedback-title">
            {isGoodAccuracy ? 'Отлично!' : 'Можно лучше'}
          </h2>

          <div className="accuracy-display">
            <div className="accuracy-circle">
              <svg viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--bg-tertiary)"
                  strokeWidth="8"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--secondary)"
                  strokeWidth="8"
                  strokeDasharray={`${accuracy * 2.51}, 251`}
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="accuracy-value">{accuracy}%</div>
            </div>
          </div>

          <div className="feedback-message glass-effect">
            <p>{currentAction.options?.find(opt => opt.correct)?.feedback}</p>
          </div>

          <div className="score-earned">
            <span className="score-label">Получено очков:</span>
            <span className="score-value">+{Math.round((accuracy / 100) * 100)}</span>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={nextAction}
          >
            Продолжить
          </Button>
        </div>
      </div>
    );
  }

  // Complete Phase
  if (gameState.phase === 'complete') {
    const scorePercentage = Math.round((gameState.score / gameState.maxScore) * 100);
    const rating = scorePercentage >= 90 ? '🌟🌟🌟' : scorePercentage >= 70 ? '🌟🌟' : '🌟';

    return (
      <div className="game-screen complete-screen">
        <div className="complete-content animate-fadeIn">
          <div className="complete-icon animate-pulse">🎉</div>

          <h1 className="complete-title text-gradient">Тренировка завершена!</h1>

          <div className="rating-display">
            <div className="rating-stars">{rating}</div>
            <div className="rating-score">{scorePercentage}%</div>
          </div>

          <div className="stats-grid">
            <div className="stat-card glass-effect">
              <div className="stat-icon">⏱️</div>
              <div className="stat-value">{gameState.timeElapsed}s</div>
              <div className="stat-label">Время</div>
            </div>

            <div className="stat-card glass-effect">
              <div className="stat-icon">✅</div>
              <div className="stat-value">{gameState.actions.length - gameState.mistakes}</div>
              <div className="stat-label">Верно</div>
            </div>

            <div className="stat-card glass-effect">
              <div className="stat-icon">❌</div>
              <div className="stat-value">{gameState.mistakes}</div>
              <div className="stat-label">Ошибок</div>
            </div>

            <div className="stat-card glass-effect">
              <div className="stat-icon">🏆</div>
              <div className="stat-value">{gameState.score}</div>
              <div className="stat-label">Очков</div>
            </div>
          </div>

          <div className="educational-section">
            <h3>📚 Узнайте больше</h3>
            {scenario.educationalContent.map((content, index) => (
              <details key={index} className="educational-item glass-effect">
                <summary>{content.title}</summary>
                <p>{content.content}</p>
              </details>
            ))}
          </div>

          <div className="complete-actions">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={restartGame}
            >
              Пройти снова
            </Button>
            <Button
              variant="ghost"
              size="lg"
              fullWidth
              onClick={() => window.location.reload()}
            >
              Главное меню
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
