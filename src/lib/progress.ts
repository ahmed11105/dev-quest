import { supabase } from "./supabase";

const STORAGE_KEY = "devquest_progress";
const ADMIN_KEY = "devquest_admin";
const ADMIN_MODE_KEY = "devquest_admin_mode";
const ADMIN_PASSWORD = "admin123";

export interface LocalProgress {
  totalXp: number;
  currentLevel: number;
  completedMissions: Record<string, boolean>; // "levelId-missionId" -> true
  completedBosses: Record<string, boolean>; // "levelId" -> true
  codeSubmissions: Record<string, string>; // "levelId-missionId" or "boss-levelId" -> code
  projectUrls: Record<string, string>; // "levelId" -> deployed project URL
  completedTutorials: Record<string, boolean>; // "levelId-missionId" -> true
}

function getDefaultProgress(): LocalProgress {
  return {
    totalXp: 0,
    currentLevel: 1,
    completedMissions: {},
    completedBosses: {},
    codeSubmissions: {},
    projectUrls: {},
    completedTutorials: {},
  };
}

// Admin helpers
export function loginAdmin(password: string): boolean {
  if (password !== ADMIN_PASSWORD) return false;
  if (typeof window !== "undefined") {
    localStorage.setItem(ADMIN_KEY, "true");
    localStorage.setItem(ADMIN_MODE_KEY, "normal"); // start in normal mode
  }
  return true;
}

export function logoutAdmin() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ADMIN_KEY);
  localStorage.removeItem(ADMIN_MODE_KEY);
}

export function isAdmin(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ADMIN_KEY) === "true";
}

export function getAdminMode(): "normal" | "admin" {
  if (typeof window === "undefined") return "normal";
  return (localStorage.getItem(ADMIN_MODE_KEY) as "normal" | "admin") || "normal";
}

export function setAdminMode(mode: "normal" | "admin") {
  if (typeof window === "undefined") return;
  localStorage.setItem(ADMIN_MODE_KEY, mode);
}

function getFullProgress(): LocalProgress {
  const progress: LocalProgress = {
    totalXp: 5000,
    currentLevel: 5,
    completedMissions: {},
    completedBosses: {},
    codeSubmissions: {},
    projectUrls: {},
    completedTutorials: {},
  };
  for (let level = 1; level <= 5; level++) {
    for (let mission = 1; mission <= 5; mission++) {
      progress.completedMissions[`${level}-${mission}`] = true;
      progress.completedTutorials[`${level}-${mission}`] = true;
    }
    progress.completedBosses[`${level}`] = true;
  }
  return progress;
}

// localStorage helpers
export function getLocalProgress(): LocalProgress {
  if (typeof window === "undefined") return getDefaultProgress();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return getDefaultProgress();
    const parsed = JSON.parse(stored);
    // Ensure newer fields exist for older localStorage data
    if (!parsed.projectUrls) parsed.projectUrls = {};
    if (!parsed.completedTutorials) parsed.completedTutorials = {};
    return parsed;
  } catch {
    return getDefaultProgress();
  }
}

export function saveLocalProgress(progress: LocalProgress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// Check if user is authenticated
export async function getUser() {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

// Load progress - from Supabase if logged in, localStorage otherwise
export async function loadProgress(): Promise<LocalProgress> {
  // Admin override — return everything unlocked
  if (isAdmin() && getAdminMode() === "admin") {
    return getFullProgress();
  }

  const user = await getUser();

  if (!user) {
    return getLocalProgress();
  }

  try {
    // Load profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    // Load mission progress
    const { data: missions } = await supabase
      .from("mission_progress")
      .select("*")
      .eq("user_id", user.id);

    // Load boss progress
    const { data: bosses } = await supabase
      .from("boss_progress")
      .select("*")
      .eq("user_id", user.id);

    const progress: LocalProgress = {
      totalXp: profile?.total_xp || 0,
      currentLevel: profile?.current_level || 1,
      completedMissions: {},
      completedBosses: {},
      codeSubmissions: {},
      projectUrls: {},
      completedTutorials: {},
    };

    // Load tutorial completions from localStorage (tutorials are client-side only)
    const localProgress = getLocalProgress();
    progress.completedTutorials = localProgress.completedTutorials || {};

    missions?.forEach((m) => {
      if (m.completed) {
        progress.completedMissions[`${m.level_id}-${m.mission_id}`] = true;
      }
      if (m.code_submission) {
        progress.codeSubmissions[`${m.level_id}-${m.mission_id}`] =
          m.code_submission;
      }
    });

    bosses?.forEach((b) => {
      if (b.completed) {
        progress.completedBosses[`${b.level_id}`] = true;
      }
      if (b.code_submission) {
        progress.codeSubmissions[`boss-${b.level_id}`] = b.code_submission;
      }
      if (b.project_url) {
        progress.projectUrls[`${b.level_id}`] = b.project_url;
      }
    });

    // Also save to localStorage as backup
    saveLocalProgress(progress);
    return progress;
  } catch {
    return getLocalProgress();
  }
}

// Complete a mission
export async function completeMission(
  levelId: number,
  missionId: number,
  code: string,
  xp: number
): Promise<LocalProgress> {
  const key = `${levelId}-${missionId}`;
  const progress = await loadProgress();

  // Already completed
  if (progress.completedMissions[key]) return progress;

  progress.completedMissions[key] = true;
  progress.codeSubmissions[key] = code;
  progress.totalXp += xp;

  // Check if level should advance
  const missionsInLevel = [1, 2, 3, 4, 5];
  const allMissionsComplete = missionsInLevel.every(
    (mid) => progress.completedMissions[`${levelId}-${mid}`]
  );
  if (allMissionsComplete && progress.completedBosses[`${levelId}`]) {
    progress.currentLevel = Math.max(progress.currentLevel, levelId + 1);
  }

  saveLocalProgress(progress);

  // Sync to Supabase if logged in
  const user = await getUser();
  if (user) {
    await supabase.from("mission_progress").upsert(
      {
        user_id: user.id,
        level_id: levelId,
        mission_id: missionId,
        completed: true,
        code_submission: code,
        xp_earned: xp,
        completed_at: new Date().toISOString(),
      },
      { onConflict: "user_id,level_id,mission_id" }
    );

    await supabase
      .from("profiles")
      .update({
        total_xp: progress.totalXp,
        current_level: progress.currentLevel,
      })
      .eq("id", user.id);
  }

  return progress;
}

// Complete a boss challenge
export async function completeBoss(
  levelId: number,
  code: string,
  xp: number
): Promise<LocalProgress> {
  const key = `${levelId}`;
  const progress = await loadProgress();

  if (progress.completedBosses[key]) return progress;

  progress.completedBosses[key] = true;
  progress.codeSubmissions[`boss-${key}`] = code;
  progress.totalXp += xp;

  // Check if level should advance
  const missionsInLevel = [1, 2, 3, 4, 5];
  const allMissionsComplete = missionsInLevel.every(
    (mid) => progress.completedMissions[`${levelId}-${mid}`]
  );
  if (allMissionsComplete) {
    progress.currentLevel = Math.max(progress.currentLevel, levelId + 1);
  }

  saveLocalProgress(progress);

  const user = await getUser();
  if (user) {
    await supabase.from("boss_progress").upsert(
      {
        user_id: user.id,
        level_id: levelId,
        completed: true,
        code_submission: code,
        xp_earned: xp,
        completed_at: new Date().toISOString(),
      },
      { onConflict: "user_id,level_id" }
    );

    await supabase
      .from("profiles")
      .update({
        total_xp: progress.totalXp,
        current_level: progress.currentLevel,
      })
      .eq("id", user.id);
  }

  return progress;
}

// Submit a portfolio project URL
export async function submitPortfolioProject(
  levelId: number,
  url: string,
  xp: number
): Promise<LocalProgress> {
  const key = `${levelId}`;
  const progress = await loadProgress();

  // Already submitted
  if (progress.projectUrls[key]) return progress;

  progress.projectUrls[key] = url;
  progress.totalXp += xp;

  saveLocalProgress(progress);

  const user = await getUser();
  if (user) {
    await supabase
      .from("boss_progress")
      .update({ project_url: url })
      .eq("user_id", user.id)
      .eq("level_id", levelId);

    await supabase
      .from("profiles")
      .update({ total_xp: progress.totalXp })
      .eq("id", user.id);
  }

  return progress;
}

// Sync localStorage progress to Supabase after login
export async function syncProgressToSupabase() {
  const user = await getUser();
  if (!user) return;

  const local = getLocalProgress();
  if (local.totalXp === 0) return; // Nothing to sync

  // Sync each completed mission
  for (const key of Object.keys(local.completedMissions)) {
    const [levelId, missionId] = key.split("-").map(Number);
    await supabase.from("mission_progress").upsert(
      {
        user_id: user.id,
        level_id: levelId,
        mission_id: missionId,
        completed: true,
        code_submission: local.codeSubmissions[key] || "",
        xp_earned: 100,
        completed_at: new Date().toISOString(),
      },
      { onConflict: "user_id,level_id,mission_id" }
    );
  }

  // Sync each completed boss
  for (const key of Object.keys(local.completedBosses)) {
    const levelId = Number(key);
    await supabase.from("boss_progress").upsert(
      {
        user_id: user.id,
        level_id: levelId,
        completed: true,
        code_submission: local.codeSubmissions[`boss-${key}`] || "",
        project_url: local.projectUrls[key] || null,
        xp_earned: 500,
        completed_at: new Date().toISOString(),
      },
      { onConflict: "user_id,level_id" }
    );
  }

  // Update profile
  await supabase
    .from("profiles")
    .update({
      total_xp: local.totalXp,
      current_level: local.currentLevel,
    })
    .eq("id", user.id);
}

// Complete a tutorial (stored in localStorage only, no XP)
export function completeTutorial(levelId: number, missionId: number) {
  const progress = getLocalProgress();
  progress.completedTutorials[`${levelId}-${missionId}`] = true;
  saveLocalProgress(progress);
}

// Validate code submission against required keywords
export function validateCode(code: string, keywords: string[]): boolean {
  return keywords.every((keyword) => code.includes(keyword));
}
