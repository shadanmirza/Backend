import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:3000"
})

export function hasLiveBackend() {
  return Boolean(true)
}

export async function getData(problem) {
  const response = await api.post("/invoke", {problem})

  return response
}