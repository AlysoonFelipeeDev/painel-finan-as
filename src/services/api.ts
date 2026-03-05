import axios from "axios";

export const api = axios.create({
    baseURL: "https://69a8c27e32e2d46caf446402.mockapi.io/transactions"
})