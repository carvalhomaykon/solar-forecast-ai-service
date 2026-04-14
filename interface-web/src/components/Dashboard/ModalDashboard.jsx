import Graphics from "./Graphics";
import { jsonToCSV, downloadCSV } from "../../utils/csvExport";


const ModalDashboard = ({ data }) => {
    
    if (!data || !data.forecast || data.forecast.length === 0) {
        return <p className="text-center text-gray-500">Nenhum dado para exibir no gráfico.</p>;
    }
    
    const { summary } = data;
    
    // Lógica para cor do texto de performance
    const getPerformanceColor = (percent) => {
        if (percent >= 90) return "text-green-600";
        if (percent >= 70) return "text-yellow-600";
        return "text-red-600";
    };
    
    const handleExportCSV = () => {
        const data_export = data.forecast.map(item => ({
            date: item.date,
            previsao_kwh: item.previsao_kwh
        }));

        const csv = jsonToCSV(data_export);
        downloadCSV(csv, "previsao_solar.csv");
    };

    return (
        <div className="bg-gray-50 p-6 rounded-2xl shadow-lg border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-700 mb-4 px-2">Resumo da Previsão</h2>
        
            {/* Grid de Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            
                {/* Card: Média Predita */}
                <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
                    <p className="text-sm text-gray-500 font-medium">Média Prevista</p>
                    <p className="text-2xl font-bold text-gray-800">
                    {summary.average_prediction_kwh.toFixed(2)} <span className="text-sm font-normal">kWh/dia</span>
                    </p>
                </div>

                {/* Card: Meta Diária */}
                <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-gray-400">
                    <p className="text-sm text-gray-500 font-medium">Meta Esperada</p>
                    <p className="text-2xl font-bold text-gray-800">
                        {summary.daily_target_kwh.toFixed(2)} <span className="text-sm font-normal">kWh/dia</span>
                    </p>
                </div>

                {/* Card: Performance */}
                <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500">
                    <p className="text-sm text-gray-500 font-medium">Performance Estimada</p>
                    <p className={`text-2xl font-extrabold ${getPerformanceColor(summary.performance_percent)}`}>
                        {summary.performance_percent.toFixed(1)}%
                    </p>
                </div>
            </div>

            {/* Seção do Gráfico */}
            <div className="bg-white p-4 rounded-xl shadow-inner border border-gray-100">
                <h3 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">
                    Variação Diária da Geração
                </h3>
                <Graphics data={data.forecast} />
            </div>

            <div className="mt-8 flex justify-end">
                <button
                    onClick={handleExportCSV}
                    className="flex items-center gap-3 px-6 py-3 rounded-xl font-semibold text-white 
                    bg-gradient-to-r from-blue-600 to-blue-800 
                    hover:from-blue-700 hover:to-blue-900 
                    shadow-lg hover:shadow-xl 
                    transition-all duration-300 
                    hover:-translate-y-1 active:scale-95"
                >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 20h16" />
                </svg>

                    Exportar CSV
                </button>
            </div>
        </div>
    );
};

export default ModalDashboard;