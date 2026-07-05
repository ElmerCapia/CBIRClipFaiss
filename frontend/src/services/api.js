import axios from "axios";

const API_URL = "http://127.0.0.1:5000";

export async function analyzeImage(file) {
  const formData = new FormData();
  formData.append("image", file);

  const response = await axios.post(`${API_URL}/api/analyze`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export function getImageUrl(path) {
  return `${API_URL}/image?path=${encodeURIComponent(path)}`;
}