import { useState, useEffect } from "react";

export function useBattles() {
  const [battles, setBattles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBattles = async () => {
      try {
        const response = await fetch("/api/battles");
        if (!response.ok) {
          throw new Error("Failed to fetch battles");
        }
        const data = await response.json();
        setBattles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBattles();
  }, []);

  const createBattle = async (battleData) => {
    try {
      const response = await fetch("/api/battles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(battleData),
      });

      if (!response.ok) {
        throw new Error("Failed to create battle");
      }

      const newBattle = await response.json();
      setBattles((prev) => [newBattle, ...prev]);
      return newBattle;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { battles, loading, error, createBattle };
}
