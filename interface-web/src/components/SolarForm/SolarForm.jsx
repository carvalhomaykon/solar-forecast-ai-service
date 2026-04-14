import React, { useState } from 'react';
import LocationSection from './LocationSection';
import SystemSection from './SystemSection';
import ModuleSection from './ModuleSection'
import DataSection from './DateSection';
import { postForecast } from '../../services/SolarForecast';
import Modal from '../Modal';
import ModalDashboard from '../Dashboard/ModalDashboard';

const SolarForm = () => {

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);

  const [formData, setFormData] = useState({
    municipality: '',
    kwp: 0,
    kwh: 0,
    inverter_model: '',
    placa_model: '',
    placa_amount: 0,
    placa_power: 0,
    start_date: '',
    end_date: '',
    latitude: '',
    longitude: ''
  });

  const [loadingLocation, setLoadingLocation] = useState(false);

  const validateForm = () => {
    // Destruturação dos valores do estado
    const { 
      municipality, kwp, kwh, inverter_model, placa_model, 
      placa_amount, placa_power, start_date, end_date, latitude, longitude 
    } = formData;

    // 1. Verificar campos obrigatórios (Strings e Seleções)
    // Usamos .trim() para evitar que o usuário envie apenas espaços em branco
    if (
      !municipality?.trim() || 
      !inverter_model?.trim() || 
      !placa_model?.trim() || 
      !start_date || 
      !end_date || 
      !latitude || 
      !longitude
    ) {
      alert("⚠️ Por favor, preencha todos os campos obrigatórios.");
      return false;
    }

    // 2. Verificar valores numéricos
    // Convertemos para Number explicitamente para garantir a comparação
    if (
      Number(kwp) <= 0 || 
      Number(kwh) <= 0 || 
      Number(placa_amount) <= 0 || 
      Number(placa_power) <= 0
    ) {
      alert("⚠️ Os valores de potência, consumo e quantidade devem ser maiores que zero.");
      return false;
    }

    // 3. Validação de Datas
    const start = new Date(start_date);
    const end = new Date(end_date);
    const today = new Date();
    
    // Zeramos as horas para comparar apenas o dia (Ano, Mês, Dia)
    today.setHours(0, 0, 0, 0);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    if (start > end) {
      alert("📅 A data de início não pode ser posterior à data de término.");
      return false;
    }

    // A NASA geralmente demora de 2 a 4 dias para consolidar os dados. 
    // Validar se 'end' é menor que hoje garante que não busquemos dados inexistentes.
    if (end >= today) {
      alert("📅 A data final deve ser anterior ao dia de hoje para garantir a disponibilidade dos dados históricos.");
      return false;
    }

    return true; // Se passar por tudo, retorna verdadeiro
  };

  const getLocation = () => {
    setLoadingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            latitude: position.coords.latitude.toFixed(6),
            longitude: position.coords.longitude.toFixed(6)
          }));
          setLoadingLocation(false);
        },
        (error) => {
          alert("Erro ao obter localização. Digite manualmente.");
          setLoadingLocation(false);
        }
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    const formatDate = (dateString) => {
      if (!dateString) return "";
      const [year, month, day] = dateString.split("-");
      return `${day}/${month}/${year}`;
    };

    const dataToSubmit = {
      ...formData,
      kwp: parseFloat(formData.kwp),
      kwh: parseFloat(formData.kwh),
      placa_amount: parseInt(formData.placa_amount),
      placa_power: parseFloat(formData.placa_power),
      start_date: formatDate(formData.start_date),
      end_date: formatDate(formData.end_date),
    }
    
    try {
      const response = await postForecast(dataToSubmit);
      console.log("Resultado da Predição:", response.data);
      setPredictionResult(response.data);
      setIsModalOpen(true);
    } catch (error) {
      console.error("Erro na chamada da API:", error);
      alert("Erro ao conectar com o servidor.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="container mx-auto px-4">
        {/* Título com estilo consistente com a Hero Section */}
        <div className="text-center mb-12">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Calculadora Inteligente</span>
          <h2 className="text-4xl font-black text-blue-950 mt-2">Nova Predição Solar</h2>
          <div className="h-1.5 w-20 bg-yellow-400 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Card do Formulário com bordas suaves e sombra profunda */}
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-10 rounded-3xl shadow-[0_20px_50px_rgba(8,_112,_184,_0.1)] border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Grid Principal */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <LocationSection
                formData={formData} 
                handleChange={handleChange} 
                getLocation={getLocation} 
                loadingLocation={loadingLocation}
              />

              <SystemSection
                handleChange={handleChange}
              />

              <ModuleSection
                handleChange={handleChange}
              />

              <DataSection
                handleChange={handleChange}
              />
            </div>

            {/* Botão de Ação Reestilizado */}
            <div className="pt-4">
              <button 
                type="submit"
                disabled={isSubmitting}
                className={`w-full font-extrabold py-4 rounded-2xl shadow-xl transition-all duration-300 flex items-center justify-center gap-3 text-lg
                ${isSubmitting 
                  ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                  : 'bg-green-600 hover:bg-green-700 text-white hover:-translate-y-1 active:scale-[0.98] shadow-green-200'}`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-6 w-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processando Dados...
                  </>
                ) : (
                  <>
                    <span>Calcular Eficiência Solar</span>
                    <span className="text-xl">⚡</span>
                  </>
                )}
              </button>
              <p className="text-center text-gray-400 text-xs mt-4">
                * Utilizamos dados de satélite da NASA POWER para maior precisão.
              </p>
            </div>
          </form>
        </div>
      </div>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={"Dashboard de Predição"}
      >
        <ModalDashboard data={predictionResult} />
      </Modal>
    </>
  );
};

export default SolarForm;