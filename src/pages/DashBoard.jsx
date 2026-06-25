import React from "react";
import CrypoCard from "../components/CrypoCard";

function DashBoard() {
  return (
    <>
      <div>
        <ul>
          <li>CryptoDash</li>
        </ul>
        <button>DashBoard</button>
      </div>
      <h1>Top cryptocurrencies</h1>
      <CrypoCard />
    </>
  );
}

export default DashBoard;
