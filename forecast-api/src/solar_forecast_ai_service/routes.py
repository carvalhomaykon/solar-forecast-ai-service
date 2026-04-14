from fastapi import APIRouter, status, HTTPException
from solar_forecast_ai_service.forecast import ForecastRequest, ForecastResponse
from solar_forecast_ai_service.forecast_service import generate_forecast
from solar_forecast_ai_service.nasa_power_service import NasaPowerService

router = APIRouter(prefix="/api/v1")

@router.post(path="/forecast", status_code=status.HTTP_201_CREATED)
def forecast_energy(data: ForecastRequest):
    prediction = generate_forecast(data)
    
    return prediction

@router.post("/test-nasa-data")
async def test_nasa_api(data: ForecastRequest):
    try:
        nasa_service = NasaPowerService(
            latitude=data.latitude, 
            longitude=data.longitude, 
            start_date=data.start_date, 
            end_date=data.end_date
        )
        
        # Busca os dados brutos
        raw_data = nasa_service.fetch_weather_data()
        
        # Extrai apenas a parte dos parâmetros para facilitar a leitura
        parameters = raw_data.get('properties', {}).get('parameter', {})
        
        return {
            "status": "success",
            "location": {"lat": data.latitude, "lon": data.longitude},
            "period": {"start": data.start_date, "end": data.end_date},
            "nasa_raw_response": parameters
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao acessar NASA: {str(e)}")