import { useState, useEffect } from "react";

export default function useFetch(url, options = null) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        setError(null);
        async function hacerFetch() {
            try {
                const res = await fetch(url, { ...options });
                if (!res.ok) throw new Error("Error en la solicitud");
                const result = await res.json();
                setData(result);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        if (url) hacerFetch();
    }, [url]);

    return { data, loading, error };
}
