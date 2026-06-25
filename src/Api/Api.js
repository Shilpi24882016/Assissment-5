import axios from "axios";

export const clientApi = axios.create({
  baseURL: "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd",
  headers: {
    "content-type": "application/json",
  },
});
