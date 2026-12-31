import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "./api";

// Loads a path from the backend; reload() fetches it again
export default function useApi(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    apiFetch(path)
      .then(async (res) => {
        const body = await res.json();
        if (!res.ok) throw new Error(body.error);
        setData(body);
        setError("");
      })
      .catch((e) => setError(e.message));
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, reload };
}
