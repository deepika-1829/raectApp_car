import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";


const ViewCar = () => {

    let [car, setCar] = useState([]);
     const location = useLocation();

    useEffect(() => {

        let data = JSON.parse(localStorage.getItem("cars")) || [];
        setCar(data);

    }, [location]);

     const loadCars = () => {
        let data = JSON.parse(localStorage.getItem("cars")) || [];
        setCar(data);
    };
     useEffect(() => {
        loadCars();
    }, []);
     const removeCar = (id) => {
        let data = JSON.parse(localStorage.getItem("cars")) || [];

        let updated = data.filter((car) => car.id !== id);

        localStorage.setItem("cars", JSON.stringify(updated));

        loadCars(); 
    };

    return (
        <>
            {
                car.map((c) => (
                    <div key={c.id}>
                        <h2>{c.car}</h2>
                        <p>{c.car_model}</p>
                        <p>{c.car_color}</p>
                        <p>{c.car_model_year}</p>
                        <p>{c.price}</p>
                        <hr />
                         <button onClick={() => removeCar(c.id)}>
                        Remove
                    </button>
                    </div>
                ))
            }
        </>
    )
}

export default ViewCar;