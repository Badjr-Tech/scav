"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { GameScore } from "@/components/GameScore";

type Submission = {
  submission: {
    id: number;
    answerText: string | null;
    photo_url: string | null;
    status: string;
  };
  player: {
    name: string;
  };
  question: {
    questionText: string;
  };
  team: {
    name: string;
  };
};

type Game = {
  id: number;
  name: string;
};

export default function AdminDashboardPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGameId, setSelectedGameId] = useState<number | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [pendingSubmissionsCount, setPendingSubmissionsCount] = useState(0);
  const [totalPointsGranted, setTotalPointsGranted] = useState(0);
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [showGameScore, setShowGameScore] = useState(false);

  useEffect(() => {
    if (selectedGameId) {
      fetch(`/api/admin/questions?gameId=${selectedGameId}`)
        .then((res) => res.json())
        .then((data) => setQuestions(data));
    }
  }, [selectedGameId]);

  useEffect(() => {
    fetch("/api/admin/games")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
      });
  }, []);

  useEffect(() => {
    if (selectedGameId) {
      fetch(`/api/admin/submissions?gameId=${selectedGameId}`)
        .then((res) => res.json())
        .then((data) => setSubmissions(data));

      fetch(`/api/admin/submissions/count?gameId=${selectedGameId}`)
        .then((res) => res.json())
        .then((data) => setPendingSubmissionsCount(data.count));

      fetch(`/api/admin/points/total?gameId=${selectedGameId}`)
        .then((res) => res.json())
        .then((data) => setTotalPointsGranted(data.totalPoints));
    }
  }, [selectedGameId]);

  return (
    <div className="flex min-h-screen flex-col items-center p-24">
      <h1 className="text-4xl font-bold mb-8 font-permanent-marker">Admin Dashboard</h1>

      <div className="w-full max-w-6xl mb-8 text-left">
        <h2 className="text-2xl font-bold mb-4">Platform Overview</h2>
        <p className="mb-2">This platform supports two primary user types:</p>
        <ul className="list-disc list-inside mb-4">
          <li><strong>Players:</strong> Participate in scavenger hunts by validating game codes, joining teams, submitting answers, and communicating via game-wide or team-specific chat.</li>
          <li><strong>Admins/Judges:</strong> Oversee games, manage users, teams, questions, and submissions. They can grade submissions, award points, and monitor chat communications.</li>
        </ul>
        <h3 className="text-xl font-bold mb-2">Key Functionality:</h3>
        <ul className="list-disc list-inside mb-4">
          <li><strong>Game Management:</strong> Create, configure, and manage multiple scavenger hunt games.</li>
          <li><strong>User & Team Management:</strong> Administer player accounts and team assignments.</li>
          <li><strong>Question & Submission Handling:</strong> Define questions, receive player submissions (text and photo), and facilitate grading.</li>
          <li><strong>Real-time Chat:</strong> Players can communicate within their game or team, while admins can monitor and participate in chats.</li>
          <li><strong>Scoring & Leaderboards:</strong> Track points, grade submissions, and display game scores.</li>
        </ul>
        <h3 className="text-xl font-bold mb-2">Platform Capabilities:</h3>
        <ul className="list-disc list-inside mb-4">
          <li><strong>Scalable Architecture:</strong> Built with Next.js, Drizzle ORM, and Supabase for robust performance.</li>
          <li><strong>Real-time Updates:</strong> Utilizes Supabase Realtime for instant chat and submission updates.</li>
          <li><strong>Authentication:</strong> Secure user authentication for both players and administrators.</li>
          <li><strong>Responsive Design:</strong> Optimized for various devices and screen sizes.</li>
        </ul>
      </div>


      <div className="w-full max-w-6xl mb-8">
        <label htmlFor="game-select" className="block text-lg font-medium mb-2">
          Select a game:
        </label>
        <select
          id="game-select"
          className="w-full bg-input text-[#476c2e] border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-ring"
          value={selectedGameId || ""}
          onChange={(e) => setSelectedGameId(Number(e.target.value))}
        >
          <option value="" disabled>
            Select a game
          </option>
          {games.map((game) => (
            <option key={game.id} value={game.id}>
              {game.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Submissions</h2>
          <p className="text-lg">Pending for grading: {pendingSubmissionsCount}</p>
          <Link href={selectedGameId ? `/admin/submissions?gameId=${selectedGameId}` : "/admin/submissions"}>
            <p className="text-primary hover:underline">Grade Submissions</p>
          </Link>
        </div>
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Games</h2>
          <Link href={selectedGameId ? `/admin/games?gameId=${selectedGameId}` : "/admin/games"}>
            <p className="text-primary hover:underline">Manage Games & Teams</p>
          </Link>
        </div>
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Users</h2>
          <Link href="/admin/users">
            <p className="text-primary hover:underline">Manage Users</p>
          </Link>
        </div>
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Points</h2>
          <p className="text-lg">Total granted: {totalPointsGranted}</p>
        </div>
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Game Score</h2>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => setShowGameScore(true)}
          >
            View Scores
          </button>
        </div>
        <div className="p-6 rounded-lg shadow-md" style={{ backgroundColor: "#7fab61" }}>
          <h2 className="text-2xl font-bold mb-4">Game Over</h2>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded"
            onClick={() => setShowGameScore(true)}
          >
            End Game & View Final Scores
          </button>
        </div>
      </div>
      {showGameScore && selectedGameId && (
        <GameScore
          gameId={selectedGameId}
          onClose={() => setShowGameScore(false)}
        />
      )}
    </div>
  );
}
