import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { hydrateTopicsState, initialTopicsState } from '../store/topicsSlice';
import { initialQuizScoresState, QuizScoresState } from '../store/quizScoresSlice';
import { hydrateQuizScores } from '../store/quizScoresSlice';
import { buildUserRecord, ensureUserRecord, upsertUserRecord, updateUserName } from '../file/userFile';
import type { RootState } from '../store';

function debounce<T extends (...a: any) => any>(fn: T, ms: number) {
  let t: any;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

export function useFileBackedUser() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s);
  const userName = useAppSelector((s) => s.user.userName);
  const hydratedRef = useRef(false);
  const prevUserRef = useRef<string | null>(null);

  // initial load / create from OPFS
  useEffect(() => {
    if (!userName || prevUserRef.current === userName) return;

    (async () => {
      // If previous username exists, migrate data
      if (prevUserRef.current && prevUserRef.current !== userName) {
        const oldRec = await updateUserName(prevUserRef.current, userName);
        console.log('Migrated old user to new username:', oldRec);
      }

      const rec = await ensureUserRecord(userName, initialTopicsState, initialQuizScoresState);
      try {
        dispatch(hydrateTopicsState(JSON.parse(rec.topics)));
      } catch {
        dispatch(hydrateTopicsState(initialTopicsState));
      }
      dispatch(hydrateQuizScores(JSON.parse(rec.quizscore)));

      hydratedRef.current = true;
      prevUserRef.current = userName; // update previous username
    })();
  }, [userName, dispatch]);

  // autosave to file when redux changes
  useEffect(() => {
    if (!userName) return;

    const save = debounce(async (s: RootState) => {
      if (!hydratedRef.current) return;
      const rec = buildUserRecord(userName, s);
      await upsertUserRecord(userName, rec);
    }, 350);

    save(state);
  }, [userName, state]);
}
