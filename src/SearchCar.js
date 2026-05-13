import { useState } from "react";

const SearchCar = () => {
    let [query, setQuery] = useState("");
    let [result, setResult] = useState([]);

    const handleSearch = () => {
        let data = JSON.parse(localStorage.getItem("cars")) || [];

        let filtered = data.filter((car) =>
            car.car.toLowerCase().includes(query.toLowerCase())
        );

        setResult(filtered);
    };

    return (
        <>
            <h1>Search a Car</h1>

            <input
                type="text"
                placeholder="Enter car name"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <button onClick={handleSearch}>Search</button>

            <hr />

            {result.map((c) => (
                <div key={c.id}>
                    <h2>{c.car}</h2>
                    <p>{c.car_model}</p>
                    <p>{c.car_color}</p>
                    <p>{c.car_model_year}</p>
                    <p>{c.price}</p>
                    <hr />
                </div>
            ))}
        </>
    );
};

export default SearchCar;