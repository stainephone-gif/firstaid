import { useState, useEffect, useCallback } from 'react';
import type { GameState, GameScenario, ActionItem } from '../types/game';

export const useGameState = (scenario: GameScenario) => {
  const [gameState, setGameState] = useState<GameState>(() => ({
    phase: 'intro',
    score: 0,
    maxScore: scenario.actions.length * 100,
    actions: scenario.actions.map(action => ({
      ...action,
      completed: false,
      accuracy: 0,
    })) as ActionItem[],
    currentActionIndex: 0,
    timeElapsed: 0,
    mistakes: 0,
    patientCondition: scenario.initialPatientCondition,
  }));

  const [rhythmTaps, setRhythmTaps] = useState<number[]>([]);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (gameState.phase === 'action' && startTime === null) {
      setStartTime(Date.now());
    }
  }, [gameState.phase, startTime]);

  useEffect(() => {
    if (gameState.phase === 'action') {
      const interval = setInterval(() => {
        setGameState(prev => ({
          ...prev,
          timeElapsed: prev.timeElapsed + 1,
        }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState.phase]);

  const startGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      phase: 'assessment',
    }));
  }, []);

  const startAction = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      phase: 'action',
    }));
  }, []);

  const handleTap = useCallback(() => {
    const now = Date.now();
    setRhythmTaps(prev => [...prev, now]);
  }, []);

  const calculateRhythmAccuracy = useCallback((taps: number[], targetBPM: number): number => {
    if (taps.length < 2) return 0;

    const intervals = [];
    for (let i = 1; i < taps.length; i++) {
      intervals.push(taps[i] - taps[i - 1]);
    }

    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
    const actualBPM = 60000 / avgInterval;
    const deviation = Math.abs(actualBPM - targetBPM);
    const accuracy = Math.max(0, 100 - (deviation / targetBPM) * 100);

    return Math.round(accuracy);
  }, []);

  const completeAction = useCallback((optionId?: string) => {
    const currentAction = gameState.actions[gameState.currentActionIndex];

    let accuracy = 100;
    let isCorrect = true;

    // Check if option selection is correct
    if (optionId && currentAction.options) {
      const option = currentAction.options.find(opt => opt.id === optionId);
      isCorrect = option?.correct ?? false;
      accuracy = isCorrect ? 100 : 0;
    }

    // Calculate rhythm accuracy for CPR compressions
    if (currentAction.type === 'rhythm' && currentAction.targetBPM) {
      accuracy = calculateRhythmAccuracy(rhythmTaps, currentAction.targetBPM);
      setRhythmTaps([]);
    }

    const pointsEarned = Math.round((accuracy / 100) * 100);

    setGameState(prev => {
      const updatedActions = [...prev.actions];
      updatedActions[prev.currentActionIndex] = {
        ...updatedActions[prev.currentActionIndex],
        completed: true,
        accuracy,
      };

      const isLastAction = prev.currentActionIndex >= prev.actions.length - 1;
      const newPhase = isLastAction ? 'complete' : 'feedback';

      return {
        ...prev,
        actions: updatedActions,
        score: prev.score + pointsEarned,
        mistakes: isCorrect ? prev.mistakes : prev.mistakes + 1,
        phase: newPhase,
      };
    });
  }, [gameState.currentActionIndex, gameState.actions, rhythmTaps, calculateRhythmAccuracy]);

  const nextAction = useCallback(() => {
    setGameState(prev => {
      const nextIndex = prev.currentActionIndex + 1;
      if (nextIndex >= prev.actions.length) {
        return {
          ...prev,
          phase: 'complete',
        };
      }
      return {
        ...prev,
        currentActionIndex: nextIndex,
        phase: 'action',
      };
    });
  }, []);

  const restartGame = useCallback(() => {
    setGameState({
      phase: 'intro',
      score: 0,
      maxScore: scenario.actions.length * 100,
      actions: scenario.actions.map(action => ({
        ...action,
        completed: false,
        accuracy: 0,
      })) as ActionItem[],
      currentActionIndex: 0,
      timeElapsed: 0,
      mistakes: 0,
      patientCondition: scenario.initialPatientCondition,
    });
    setRhythmTaps([]);
    setStartTime(null);
  }, [scenario]);

  return {
    gameState,
    rhythmTaps,
    startGame,
    startAction,
    handleTap,
    completeAction,
    nextAction,
    restartGame,
  };
};
