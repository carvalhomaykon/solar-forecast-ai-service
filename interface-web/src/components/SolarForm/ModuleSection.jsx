import React from 'react';

const ModuleSection = ({ handleChange }) => {
    const plates = [
        "JINKO", "TSUN", "ASTRONERGY", "HANERSUN", "INTELBRAS", "SUNOVA", 
        "CANADIAN", "RISEN", "JA SOLAR", "DAH", "RESUN", "TRINA", 
        "GOODWE", "RENESOLA", "LONGI"
    ];

    return (
        <div className="space-y-6">
            {/* Cabeçalho da Seção */}
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                <span className="text-xl">☀️</span>
                <h3 className="font-extrabold text-blue-900 uppercase tracking-tight text-sm">
                    Módulos (Placas)
                </h3>
            </div>

            <div className="space-y-5">
                {/* Modelo da Placa */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Marca dos Módulos
                    </label>
                    <select 
                        name="placa_model"
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all cursor-pointer appearance-none shadow-sm"
                    >
                        <option value="">Selecione a fabricante...</option>
                        {plates.sort().map(i => (
                            <option key={i} value={i}>{i}</option>
                        ))}
                    </select>
                </div>

                {/* Potência das Placas */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Potência Unitária (W)
                    </label>
                    <div className="relative">
                        <input 
                            type="number" 
                            name="placa_power" 
                            required
                            onChange={handleChange} 
                            placeholder="Ex: 550"
                            className="w-full p-3 pr-12 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">
                            W
                        </span>
                    </div>
                </div>

                {/* Quantidade de Placas */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Quantidade total
                    </label>
                    <div className="relative">
                        <input 
                            type="number" 
                            name="placa_amount"
                            required
                            onChange={handleChange} 
                            placeholder="Ex: 10"
                            className="w-full p-3 pr-12 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">
                            Unid.
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModuleSection;