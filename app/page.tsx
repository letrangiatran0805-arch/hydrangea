"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type SaveEntry = {
  amount: number;
  date: string;
};

export default function Home() {
  const [amount, setAmount] = useState("");
  const [saved, setSaved] = useState(false);
  const [entries, setEntries] = useState<SaveEntry[]>([]);
  const [developerMode, setDeveloperMode] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("hydrangea-data");
    if (data) {
      setEntries(JSON.parse(data));
    }

    const mode = localStorage.getItem("developer-mode");
    if (mode) {
      setDeveloperMode(mode === "true");
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("hydrangea-data", JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem(
      "developer-mode",
      developerMode.toString()
    );
  }, [developerMode]);

  const flowerStage = useMemo(() => {
    const total = entries.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    if (total < 200000) return 1;
    if (total < 500000) return 2;
    if (total < 1000000) return 3;
    if (total < 2000000) return 4;
    return 5;
  }, [entries]);

  const weeklyUnlocked = useMemo(() => {
    if (entries.length === 0) return false;

    if (developerMode) {
      return entries.length % 7 === 0;
    }

    const first = new Date(entries[0].date);
    const today = new Date();

    const diff =
      (today.getTime() - first.getTime()) /
      (1000 * 60 * 60 * 24);

    return diff >= 7;
  }, [entries, developerMode]);

  const weeklyTotal = useMemo(() => {
    return entries.reduce((a, b) => a + b.amount, 0);
  }, [entries]);

  function saveMoney() {
    if (!amount) return;

    const value = Number(amount);

    if (value <= 0) return;

    setEntries([
      ...entries,
      {
        amount: value,
        date: new Date().toISOString(),
      },
    ]);

    setAmount("");
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  }

  const flower = ["🌱", "🌿", "🌸", "💠", "🪻"][flowerStage - 1];

  return (
    <main className="min-h-screen bg-[#FAF8F3] flex flex-col items-center justify-center px-6 relative overflow-hidden">

      <motion.div
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.05, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
        }}
        className="absolute w-[420px] h-[420px] rounded-full bg-[#FFF7D8] blur-3xl"
      />

      <motion.div
        animate={{
          rotate: [0, 1.5, -1.5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="relative z-10"
      >
        <div className="w-56 h-72 rounded-b-[70px] rounded-t-[35px] border-4 border-white/80 bg-white/30 backdrop-blur-xl shadow-2xl flex items-center justify-center">

          <motion.div
            animate={{
              scale: saved ? 1.1 : 1,
            }}
            transition={{
              duration: 0.4,
            }}
            className="text-7xl"
          >
            {flower}
          </motion.div>

        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 text-3xl font-bold text-gray-700 text-center"
      >
        Blooming Hydrangea
      </motion.h1>

      <p className="text-gray-500 mt-3 text-center max-w-sm">
        How much would you like to save today?
      </p>

      <input
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        type="number"
        placeholder="0"
        className="mt-8 w-full max-w-xs rounded-full bg-white px-6 py-4 text-center text-2xl outline-none shadow-lg"
      />

      <motion.button
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={saveMoney}
        className="mt-6 rounded-full bg-[#BFD8E6] px-10 py-4 text-lg font-semibold text-gray-700 shadow-xl"
      >
        🌸 Put into Jar
      </motion.button>

      {saved && (
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          className="mt-8 rounded-3xl bg-white px-8 py-5 shadow-xl text-center"
        >
          <p className="font-semibold text-green-600">
            ✓ Saved successfully.
          </p>

          <p className="mt-2 text-gray-600">
            🌸 Your hydrangea bloomed a little today.
          </p>
        </motion.div>
      )}

      {weeklyUnlocked && (
        <button className="mt-8 rounded-full bg-[#D7C7F2] px-8 py-4 shadow-xl font-semibold text-gray-700">
          🌸 Weekly Reflection
        </button>
      )}

      <div className="mt-10 flex items-center gap-3">
        <span className="text-sm text-gray-500">
          Developer Mode
        </span>

        <input
          type="checkbox"
          checked={developerMode}
          onChange={() =>
            setDeveloperMode(!developerMode)
          }
        />
      </div>

      {weeklyUnlocked && (
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-xl w-full max-w-md">

          <h2 className="text-2xl font-bold text-center">
            Weekly Reflection
          </h2>

          <div className="mt-6 space-y-3 text-gray-700">

            <p>
              Weekly Total Saved
            </p>

            <p className="text-3xl font-bold">
              {weeklyTotal.toLocaleString()} ₫
            </p>

            <p className="pt-3">
              Saving Days
            </p>

            <p className="text-3xl font-bold">
              {entries.length}
            </p>

            <p className="pt-6 text-gray-500 leading-7">
              You took another small step this week.
              <br />
              Every little saving matters.
            </p>

          </div>
        </div>
      )}

    </main>
  );
}