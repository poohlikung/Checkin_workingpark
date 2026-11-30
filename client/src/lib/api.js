// library สำหรับ fetch data post data

import axios from "axios";
// url endpoint set
const API_URL = "http://localhost:3000";
// axios มา set url สำหรับใช้งานง่ายๆในครั้งถัดไป
const client = axios.create({
  baseURL: API_URL,
});
// นำ api มากำหนด get && post
export const api = {
  key: "value",
  async get(path) {
    // fn body
    const {data} = await client.get(path);
    return data;
  },
  async post(path, body) {
    // fn body
    const {data} = await client.post(path, body);
    return data;
  },
};

