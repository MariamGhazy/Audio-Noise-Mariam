// // src/utils/quizScores.ts

// /**
//  * Storage schema in localStorage under key "quizScores":
//  * {
//  *   [topicId]: {
//  *     attempts: Array<{ score: number; total: number; date: string }>
//  *   }
//  * }
//  */

// // const LS_KEY = 'quizScores';

// type Attempt = { score: number; total: number; date: string };
// export type TopicScores = { attempts: Attempt[] };
// export type QuizScores = Record<string, TopicScores>;

// function readAll(): QuizScores {
//   try {
//     const raw = localStorage.getItem(LS_KEY);
//     if (!raw) return {};
//     const parsed = JSON.parse(raw);
//     return typeof parsed === 'object' && parsed ? parsed : {};
//   } catch {
//     return {};
//   }
// }

// function writeAll(all: QuizScores) {
//   try {
//     localStorage.setItem(LS_KEY, JSON.stringify(all));
//   } catch {}
// }

// /** Add one attempt for a topic */
// export function addAttempt(topicId: string, score: number, total: number, when = new Date()) {
//   const all = readAll();
//   const topic = all[topicId] ?? { attempts: [] };
//   topic.attempts.push({ score, total, date: when.toISOString() });
//   all[topicId] = topic;
//   writeAll(all);
// }

// /** Get all attempts for a topic */
// export function getTopicAttempts(topicId: string): Attempt[] {
//   const all = readAll();
//   return all[topicId]?.attempts ?? [];
// }

// /** Quick helpers for stats */
// export function getLastAttempt(topicId: string): Attempt | null {
//   const arr = getTopicAttempts(topicId);
//   return arr.length ? arr[arr.length - 1] : null;
// }

// export function getBestAttempt(topicId: string): Attempt | null {
//   const arr = getTopicAttempts(topicId);
//   if (!arr.length) return null;
//   return arr.reduce((best, a) => (a.score / a.total > (best.score / best.total) ? a : best));
// }

// /** Optional: wipe one topic or all (for debug/settings) */
// export function clearTopic(topicId: string) {
//   const all = readAll();
//   delete all[topicId];
//   writeAll(all);
// }

// export function clearAll() {
//   writeAll({});
// }
