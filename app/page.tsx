'use client';

import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [level, setLevel] = useState('N5');
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    if (isSignUp) {
      // Ro'yxatdan o'tish
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setMessage(`Xatolik: ${error.message}`);
      } else if (data.user) {
        // Profilda yapon tili darajasini saqlash
        await supabase.from('profiles').insert([
          { id: data.user.id, email: email, japanese_level: level }
        ]);
        setMessage('Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Endi tizimga kiring.');
        setIsSignUp(false);
      }
    } else {
      // Tizimga kirish
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setMessage(`Xatolik: ${error.message}`);
      } else {
        setMessage('Tizimga muvaffaqiyatli kirdingiz!');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Nihongo Talk Trainer 🎌
        </h1>
        
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm text-black"
              placeholder="example@gmail.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Parol</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm text-black"
              placeholder="******"
            />
          </div>

          {isSignUp && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Yapon tili darajangiz</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm text-black"
              >
                <option value="N5">N5 (Boshlang'ich)</option>
                <option value="N4">N4 (O'rta-quyi)</option>
                <option value="N3">N3 (O'rta)</option>
                <option value="N2">N2 (Yuqori)</option>
                <option value="N1">N1 (Professional)</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 font-semibold"
          >
            {isSignUp ? "Ro'yxatdan o'tish" : "Kirish"}
          </button>
        </form>

        {message && <p className="mt-4 text-center text-sm font-semibold text-gray-600">{message}</p>}

        <div className="mt-4 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm text-blue-500 hover:underline"
          >
            {isSignUp ? "Akkountingiz bormi? Kirish" : "Akkountingiz yo'qmi? Ro'yxatdan o'ting"}
          </button>
        </div>
      </div>
    </div>
  );
}