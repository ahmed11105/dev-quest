"use client";

import { useState, useCallback } from "react";
import { achievements as allAchievements } from "@/data/achievements";
import type { LocalProgress } from "@/lib/progress";
import { fireAchievementConfetti } from "@/lib/confetti";

const ACHIEVEMENTS_KEY = "devquest_achievements";

function getUnlocked(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const stored = localStorage.getItem(ACHIEVEMENTS_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
}

function saveUnlocked(ids: Set<string>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify([...ids]));
}

export function useAchievements() {
  const [toastQueue, setToastQueue] = useState<
    { title: string; description: string; icon: string }[]
  >([]);
  const [currentToast, setCurrentToast] = useState<{
    title: string;
    description: string;
    icon: string;
  } | null>(null);

  const checkAchievements = useCallback((progress: LocalProgress) => {
    const unlocked = getUnlocked();
    const newlyUnlocked: typeof toastQueue = [];

    for (const achievement of allAchievements) {
      if (unlocked.has(achievement.id)) continue;
      if (achievement.check(progress)) {
        unlocked.add(achievement.id);
        newlyUnlocked.push({
          title: achievement.title,
          description: achievement.description,
          icon: achievement.icon,
        });
      }
    }

    if (newlyUnlocked.length > 0) {
      saveUnlocked(unlocked);
      fireAchievementConfetti();

      // Queue toasts sequentially
      setToastQueue((prev) => [...prev, ...newlyUnlocked]);
      if (!currentToast && newlyUnlocked.length > 0) {
        setCurrentToast(newlyUnlocked[0]);
      }
    }
  }, [currentToast]);

  const dismissToast = useCallback(() => {
    setToastQueue((prev) => {
      const remaining = prev.slice(1);
      if (remaining.length > 0) {
        setCurrentToast(remaining[0]);
      } else {
        setCurrentToast(null);
      }
      return remaining;
    });
  }, []);

  return { currentToast, dismissToast, checkAchievements };
}

/** Get all achievements with unlock status (for display) */
export function getAllAchievements(): {
  achievement: (typeof allAchievements)[number];
  unlocked: boolean;
}[] {
  const unlocked = getUnlocked();
  return allAchievements.map((a) => ({
    achievement: a,
    unlocked: unlocked.has(a.id),
  }));
}
