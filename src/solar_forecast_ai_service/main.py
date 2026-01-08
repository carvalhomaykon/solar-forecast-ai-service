from fastapi import FastAPI
from solar_forecast_ai_service.routes import router as forecast_energy

app = FastAPI(
    title="Solar Forecast AI Service",
    description="API de previsão de energia solar utilizando IA",
    version="1.0.0"
)

app.include_router(forecast_energy)

@app.get("/")
def read_root():
    return {"status": "ok legal"}