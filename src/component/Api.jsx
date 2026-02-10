import React, { useEffect, useState } from "react";
import data from "../data.json";

function Api() {

  const [food, setFood] = useState([]);

  useEffect(() => {
    setFood(data.food);
  }, []);

  return (
    <div className=" flex  sm:gap-5 gap-2">
      {food.map((item) => (
        <div key={item.id} className="border sm:min-w-[140px] md:min-w-[200px] lg:min-w-[250px] sm:min-h-[150px] md:h-[300px] lg:h-[350px] w-[80px] h-[100px] p-3 rounded-lg shadow">

          <img
            src={item.img}
            alt={item.name}
            className="w-full sm:h-[100%] h-[100%]  rounded"
          />
        </div>
      ))}
    </div>
  );
}

export default Api;
