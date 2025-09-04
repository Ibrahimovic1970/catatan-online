// src/hooks/useFetch.js
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'api-notes';

function readFromStorage() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : []; // Pastikan selalu array
}

function writeToStorage(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
}

export function useFetch(url, options) {
    const [data, setData] = useState([]); // ✅ Default array
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = () => {
            try {
                setLoading(true);
                const result = readFromStorage(); // Sudah pasti array
                setData(result);
            } catch (err) {
                setError('Gagal membaca data');
                setData([]); // Fallback
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const mutate = async (newData, method = 'POST') => {
        try {
            setLoading(true);
            const currentData = readFromStorage();

            let result = [];

            if (method === 'POST') {
                result = [newData, ...currentData];
            } else if (method === 'PUT') {
                result = newData;
            } else if (method === 'DELETE') {
                result = currentData.filter((item) => item.id !== newData.id);
            }

            const saved = writeToStorage(result);
            setData(saved);
            return saved;
        } catch (err) {
            setError('Gagal menulis data');
        } finally {
            setLoading(false);
        }
    };

    return { data, loading, error, mutate };
}