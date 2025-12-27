// src/components/AuthGate.tsx
import React, { useState } from 'react';
import { useUser } from '../user/UserContext';
import {  ensureUserRecord } from '../file/userFile';
import { initialTopicsState } from '../store/topicsSlice';
import { initialQuizScoresState } from '../store/quizScoresSlice';
import { Console } from 'console';

const AuthGate: React.FC = () => {
  const { userName, setUserName } = useUser();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  console.log('AuthGate render, current userName:', userName);

  if (userName) return null; // already provided

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);
    const n = name.trim();
    if (!n) return;

    try {
      setSaving(true);
      // Ensure user record exists in OPFS immediately
      await ensureUserRecord(n, initialTopicsState, initialQuizScoresState);
      // Then set in-memory username; your useFileBackedUser hook will hydrate Redux
      setUserName(n);
    } catch (err) {
      console.error(err);
      setError('Could not create user file. Is this browser allowing file access (OPFS)?');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <form onSubmit={submit} className="bg-background border rounded-xl p-6 w-[360px] space-y-3 shadow-xl">
        <h3 className="text-lg font-semibold">Enter your name</h3>
        <input
          className="w-full border rounded-md px-3 py-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. ali"
          autoFocus
          disabled={saving}
        />
        <button
          className="w-full bg-primary text-primary-foreground rounded-md py-2 disabled:opacity-60"
          disabled={saving || !name.trim()}
          type="submit"
        >
          {saving ? 'Saving…' : 'Continue'}
        </button>
        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default AuthGate;
