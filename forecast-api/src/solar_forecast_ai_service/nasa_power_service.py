import requests
from datetime import datetime

NASA_POWER_URL = "https://power.larc.nasa.gov/api/temporal/daily/point"

class NasaPowerService:
    def __init__(self, latitude: str, longitude: str, start_date: str, end_date: str):
        self.start_dt = datetime.strptime(start_date, "%d/%m/%Y").strftime("%Y%m%d")
        self.end_dt = datetime.strptime(end_date, "%d/%m/%Y").strftime("%Y%m%d")
        self.latitude = latitude
        self.longitude = longitude

    def fetch_weather_data(self) -> dict:
        params = {
            "parameters": "ALLSKY_SFC_SW_DWN,T2M,WS2M,RH2M",
            "community": "RE",
            "latitude": self.latitude,
            "longitude": self.longitude,
            "start": self.start_dt,
            "end": self.end_dt,
            "format": "JSON"
        }
        
        response = requests.get(NASA_POWER_URL, params=params, timeout=15)
        response.raise_for_status()
        
        return response.json()