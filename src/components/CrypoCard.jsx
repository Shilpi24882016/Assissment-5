import React from "react";
import { useQuery } from "@tanstack/react-query";
import { clientApi } from "../Api/Api";
import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";

export const fetchData = async () => {
  const res = await clientApi.get();
  return res;
};
function CrypoCard() {
  const query = useQuery({ queryKey: ["cryptoData"], queryFn: fetchData });
  const { data, isError, isLoading } = query;

  if (isError) {
    <h1>Error</h1>;
  }
  if (isLoading) {
    <h1>Loding...</h1>;
  }

  return (
    <>
      <div>
        {data?.data.map((item) => (
          <div key={item.id} style={{ border: "2px solid red" }}>
            <h1>{item.name}</h1>
            <p>{item.symbol}</p>
            <img src={item.image} alt={item.name} />
            <h2>${item.current_price}</h2>
            <Link to={`/crypo/details/${item.id}`}>button</Link>
          </div>
        ))}
        <Outlet />
      </div>
    </>
  );
}

export default CrypoCard;
