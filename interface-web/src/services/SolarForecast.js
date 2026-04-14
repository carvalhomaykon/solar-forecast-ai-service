import axios from "axios";

export async function postForecast(data) {
    const response = await axios.post('http://127.0.0.1:8000/api/v1/forecast', data);

    return response;
}