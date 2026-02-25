import { useState, useMemo } from "react";

export default function HomePage() {
  const [password, setPassword] = useState("");
  const [showModal, setShowModal] = useState(false);

  const rules = useMemo(() => [
    { text: "At least 8 characters", check: (p) => p.length >= 8 },
    { text: "Contains an uppercase letter", check: (p) => /[A-Z]/.test(p) },
    { text: "Contains a lowercase letter", check: (p) => /[a-z]/.test(p) },
    { text: "Contains a number", check: (p) => /[0-9]/.test(p) },
    { text: "Contains a special character (!@#$...)", check: (p) => /[^A-Za-z0-9]/.test(p) },
    { text: "Contains the word 'React'", check: (p) => p.includes("React") },
    { text: "Include today's year (2026)", check: (p) => p.includes("2026") },
    { text: "At least 12 characters", check: (p) => p.length >= 12 },
    { text: "Include an emoji 😎", check: (p) => /[\u{1F600}-\u{1F64F}]/u.test(p) },
    { text: "Must include a palindrome (like 'level')", check: (p) => /\b(\w)?(\w)?\w?\2\1\b/.test(p) },
    { text: "At least 16 characters", check: (p) => p.length >= 16 },
    { text: "Include a prime number (2,3,5,7…)", check: (p) => /\b(2|3|5|7|11|13|17|19)\b/.test(p) },
    { text: "Reverse a word from your password", check: (p) => {
        const words = p.split(/\s+/);
        return words.some(w => w === w.split('').reverse().join('') && w.length > 1);
      } 
    },
  ], []);

  const unlockedLevels = rules.reduce((count, rule, index) => {
    const allPreviousPassed = rules.slice(0, index).every((r) => r.check(password));
    return allPreviousPassed ? count + 1 : count;
  }, 0);

  const allPassed = rules.every((rule) => rule.check(password));

  // Show modal when password is valid
  if (allPassed && !showModal) {
    setShowModal(true);
  }

  // Reset game function
  const resetGame = () => {
    setPassword("");
    setShowModal(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-[550px]">
        <h1 className="text-3xl font-bold mb-4">🔥 Password Game</h1>

        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Type your password..."
          className="w-full border rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-lg"
        />

        <div className="space-y-3">
          {rules
            .slice(0, unlockedLevels)
            .reverse()
            .map((rule, index) => {
              const passed = rule.check(password);
              return (
                <div
                  key={index}
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    passed
                      ? "bg-green-50 border-green-400"
                      : "bg-red-50 border-red-400"
                  }`}
                >
                  <p className={`text-sm font-medium ${passed ? "text-green-700" : "text-red-600"}`}>
                    Level {unlockedLevels - index}: {rule.text}
                  </p>
                </div>
              );
            })}
        </div>

        {/* Success Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white rounded-2xl p-6 w-96 shadow-xl text-center">
              <h2 className="text-2xl font-bold text-green-700 mb-4">🎉 Success!</h2>
              <p className="mb-6">You completed all the password rules and mastered the game!</p>
              <button
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                onClick={resetGame}
              >
                Close & Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}