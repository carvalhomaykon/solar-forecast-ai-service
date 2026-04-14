from fastapi import FastAPI
from solar_forecast_ai_service.routes import router as forecast_energy
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Solar Forecast AI Service",
    description="API de previsão de energia solar utilizando IA",
    version="1.0.0"
)

app.include_router(forecast_energy)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok legal"}