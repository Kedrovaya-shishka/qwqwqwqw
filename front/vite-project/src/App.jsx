import { useEffect, useState } from "react";

export default function App() {
    const [data, setData] = useState([]);

    const loadData = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/main');
            const rows = await res.json();
            if (Array.isArray(rows)) {
                setData(rows);
            }
        } catch (err) {
            console.error('Ошибка:', err);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    return (
        <div>
            <h1>Данные из БД</h1>
            <button onClick={loadData}>Обновить данные</button>
            {data.map((item) => (
                <ul key={item.id}>
                    <li>{item.name}</li>
                    <li>{item.phone}</li>
                </ul>
            ))}
        </div>
    );
}