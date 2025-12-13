from pydantic import BaseModel
from typing import List

class ForecastRequest(BaseModel):
    municipality: str
    kwp: float
    kwh: float
    inverter_model: str
    placa_amount: int
    placa_power: float
    start_date: str
    end_date: str

class ForecastResponse(BaseModel):
    predicted_energy: float
    unit: str = "kWh"
    data: str