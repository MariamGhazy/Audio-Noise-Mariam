import type { RootState } from '../store';
import type { QuizScoresState } from '../store/quizScoresSlice';
import type { TopicsState } from '../store/topicsSlice';

export type UserRecord = {
  userName: string;
  topics: string;               // JSON.stringify()
  quizscore: string;            // JSON.stringify()
};

export type UserFile = UserRecord[];

// -------------------------
// LocalStorage implementation
// -------------------------
const USERS_KEY = 'AudioNoiseRemovalUsers.json';

function localStorageReadText(): string {
  const data = localStorage.getItem(USERS_KEY);
  return data ?? ''; // Return empty string if no data found
}

function localStorageWriteText(text: string): void {
  localStorage.setItem(USERS_KEY, text);
}

// -------------------------
// Unified read/write
// -------------------------
async function readTextPortable(): Promise<string> {
  if (!window) return ''; // SSR guard
  return localStorageReadText();
}

async function writeTextPortable(text: string): Promise<void> {
  if (!window) return; // SSR guard
  return localStorageWriteText(text);
}

// -------------------------
// Public API you already use
// -------------------------
export async function readUsersFile(): Promise<UserFile> {
  const txt = await readTextPortable();
  if (!txt || !txt.trim()) return [];
  try {
    const parsed = JSON.parse(txt);
    return Array.isArray(parsed) ? (parsed as UserFile) : [];
  } catch {
    // bad JSON → reset file
    await writeUsersFile([]);
    return [];
  }
}

export async function writeUsersFile(users: UserFile) {
  // console.log('Writing users file:', users);
  await writeTextPortable(JSON.stringify(users, null, 2));
}

export function buildUserRecord(userName: string, state: Pick<RootState, 'topics' | 'quizScores'>): UserRecord {
  // console.log('Building user record for:', userName);
  const topics = JSON.stringify(state.topics);
  const quizscore = JSON.stringify(state.quizScores);
  return { userName, topics, quizscore };
}

export async function ensureUserRecord(userName: string, initialTopics: TopicsState, initialQuizScores: QuizScoresState): Promise<UserRecord> {
  const users = await readUsersFile();
  let rec = users.find(u => u.userName === userName);
  if (!rec) {
    rec = { userName, topics: JSON.stringify(initialTopics), quizscore: JSON.stringify(initialQuizScores) };
    users.push(rec);
    await writeUsersFile(users);
  }
  return rec;
}
export async function updateUserName(userName: string, newUserName: string): Promise<UserRecord | null> {

  const users = await readUsersFile();

  const idx = users.findIndex(u => u.userName === userName);
  if (idx === -1) {
    console.log("User not found.");
    return null; // No user found to update
  }

  const userData = users[idx];

  // Remove the old record and update the user name
  users.splice(idx, 1);

  // Create new user data with the updated name
  const newUserData = { ...userData, userName: newUserName };

  // Push the updated user data back to the users array
  users.push(newUserData);

  // Write the updated array back to localStorage
  await writeUsersFile(users);
  // console.log('User name updated successfully in local storage.');

  return newUserData;
}

export async function readUserRecord(userName: string): Promise<UserRecord | null> {
  // console.log('Reading user record for:', userName);
  const users = await readUsersFile();
  const rec = users.find(u => u.userName === userName);
  return rec || null;
}


export async function upsertUserRecord(userName: string, rec: UserRecord) {
  // console.log('Upserting user record for:', userName);
  const users = await readUsersFile();
  const idx = users.findIndex(u => u.userName === userName);
  if (idx === -1) users.push(rec);
  else users[idx] = rec;
  await writeUsersFile(users);
}
