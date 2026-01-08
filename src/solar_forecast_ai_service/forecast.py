from pydantic import BaseModel
from typing import List

class Forecast(BaseModel):
    municipality: str
    kwp: float
    radiation: float
    temperature: float
    speed_wind: float
    relative_humidity: float
    kwh: float
    inverter_model: str
    placa_amount: int
    placa_power: float
    start_date: str
    end_date: str

class ForecastRequest(BaseModel):
    municipality: str
    kwp: float
    kwh: float
    inverter_model: str
    placa_model: str
    placa_amount: int
    placa_power: float
    start_date: str
    end_date: str
    latitude: str
    longitude: str

class ForecastResponse(BaseModel):
    predicted_energy: float
    data: str