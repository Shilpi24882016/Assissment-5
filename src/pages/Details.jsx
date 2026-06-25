import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useParams } from "react-router-dom";
import { fetchData } from "../components/CrypoCard";

function Details() {
  const { id } = useParams();
  const { data } = useQuery({
    queryKey: ["cyroDeatails", id],
    queryFn: () => fetchData(id),
  });

  console.log(data);
  return (
    <>
      <div key={data?.data.id} style={{ border: "2px solid red" }}>
        <h1>{data?.data.name}</h1>
        <p>{data?.data.symbol}</p>
        <img src={data?.data.image} alt={data?.data.name} />
        <h2>${data?.data.current_price}</h2>
      </div>
    </>
  );
}

export default Details;
