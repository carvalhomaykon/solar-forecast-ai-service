import pandas as pd
import joblib
from datetime import datetime, timedelta
from solar_forecast_ai_service.nasa_power_service import NasaPowerService
from solar_forecast_ai_service.forecast import ForecastRequest
from pathlib import Path

# --- RESOLUÇÃO DINÂMICA DE CAMINHO ---
# Isso garante que ele ache o arquivo independente de onde você chame o terminal
BASE_DIR = Path(__file__).resolve().parent
MODELO_PATH = BASE_DIR / "modelo_fotovoltaico.pkl"

# --- CARREGAMENTO SEGURO ---
try:
    if not MODELO_PATH.exists():
        raise FileNotFoundError(f"Arquivo do modelo não encontrado em: {MODELO_PATH}")
    
    model = joblib.load(MODELO_PATH)
    print("✅ Modelo carregado com sucesso!")
except Exception as e:
    print(f"❌ Erro ao carregar o modelo: {e}")
    # Definimos como None para não travar a inicialização do FastAPI, 
    # mas você saberá o erro exato no log
    model = None

# Ordem exata das colunas usada no df_treated do seu treinamento
FEATURES_ORDER = [
    "Municipio", 
    "Potência (kWp)", 
    "Radiação Solar (kWh/m²)", 
    "Temperatura (°C)", 
    "Velocidade Vento (m/s)", 
    "Umidade Relativa (%)",
    "Desempenho", 
    "Sistema Kwh", 
    "Modelo Inversor", 
    "Quant. de Placa",
    "Modelo", 
    "Potência Placa", 
    "month", 
    "dayofyear", 
    "dayofweek"
]

def generate_forecast(dataRequest: ForecastRequest):
    nasa_service = NasaPowerService(
        dataRequest.latitude, 
        dataRequest.longitude, 
        dataRequest.start_date, 
        dataRequest.end_date
    )

    nasa_raw_data = nasa_service.fetch_weather_data()
    params = nasa_raw_data['properties']['parameter']
    
    dates_info = extract_info_date(dataRequest.start_date, dataRequest.end_date)

    # 3. Mapeia os dados da NASA para cada dia solicitado
    rows_to_predict = []
    for date_obj in dates_info:
        # Formata a data para a chave da NASA (YYYYMMDD)
        nasa_key = datetime.strptime(date_obj['date'], "%d/%m/%Y").strftime("%Y%m%d")
        
        row = {
            "Municipio": str(dataRequest.municipality),
            "Potência (kWp)": float(dataRequest.kwp),
            "Radiação Solar (kWh/m²)": float(params['ALLSKY_SFC_SW_DWN'].get(nasa_key, 0)),
            "Temperatura (°C)": float(params['T2M'].get(nasa_key, 0)),
            "Velocidade Vento (m/s)": float(params['WS2M'].get(nasa_key, 0)),
            "Umidade Relativa (%)": float(params['RH2M'].get(nasa_key, 0)),
            "Desempenho": "100.0",
            "Sistema Kwh": float(dataRequest.kwh),
            "Modelo Inversor": str(dataRequest.inverter_model),
            "Quant. de Placa": int(dataRequest.placa_amount),
            "Modelo": str(dataRequest.placa_model),
            "Potência Placa": int(dataRequest.placa_power),
            "month": int(date_obj['month']),
            "dayofyear": int(date_obj['dayofyear']),
            "dayofweek": int(date_obj['dayofweek'])
        }

        rows_to_predict.append(row)

    # 4. Cria o DataFrame e garante a ordem das colunas
    df_input = pd.DataFrame(rows_to_predict)
    df_input = df_input[FEATURES_ORDER]

    # 5. Verificação de segurança e Predição
    if model is None:
        return {"error": "Modelo não está carregado no servidor."}

    try:
        predictions = model.predict(df_input)
        
        # 6. Organiza o retorno final
        results = []
        for i, date_obj in enumerate(dates_info):
            results.append({
                "date": date_obj['date'],
                "previsao_kwh": round(float(predictions[i]), 2),
                "dados_entrada": {
                    "municipio": rows_to_predict[i]["Municipio"],
                    "radiacao": rows_to_predict[i]["Radiação Solar (kWh/m²)"],
                    "temp": rows_to_predict[i]["Temperatura (°C)"]
                }
            })
        return results
    except Exception as e:
        print(f"❌ Erro durante a predição: {e}")
        return {"error": str(e), "debug_info": "Verifique se as colunas e tipos coincidem com o treino."}

def extract_info_date(start_date, end_date):
    format_str = "%d/%m/%Y"
    current_date = datetime.strptime(start_date, format_str)
    close_date = datetime.strptime(end_date, format_str)

    list_dates = []
    while current_date <= close_date:
        list_dates.append({
            "date": current_date.strftime(format_str),
            "month": current_date.month,
            "dayofyear": current_date.timetuple().tm_yday,
            "dayofweek": current_date.weekday()
        })
        current_date += timedelta(days=1)
    return list_dates