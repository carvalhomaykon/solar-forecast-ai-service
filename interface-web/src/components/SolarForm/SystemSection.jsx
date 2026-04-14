import React from 'react';

const SystemSection = ({ handleChange }) => {
    const inverters = [
        "GROWATT", "GOODWE", "SUNGROW", "DEYE", "INTELBRAS", 
        "FOXESS", "SOFAR", "SOLIS", "APSYSTEMS"
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                <span className="text-xl">🔌</span>
                <h3 className="font-extrabold text-blue-900 uppercase tracking-tight text-sm">
                    Dados do Sistema
                </h3>
            </div>

            <div className="space-y-5">
                {/* Modelo do Inversor */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Marca do Inversor
                    </label>
                    <select 
                        name="inverter_model"
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all cursor-pointer appearance-none shadow-sm"
                    >
                        <option value="">Selecione a marca...</option>
                        {inverters.sort().map(i => (
                            <option key={i} value={i}>{i}</option>
                        ))}
                    </select>
                </div>

                {/* Potência kWp */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Potência Nominal (kWp)
                    </label>
                    <div className="relative group">
                        <input 
                            type="number" 
                            step="0.01" 
                            name="kwp" 
                            required
                            onChange={handleChange} 
                            placeholder="Ex: 5.50"
                            className="w-full p-3 pr-12 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">
                            kWp
                        </span>
                    </div>
                </div>

                {/* Consumo kWh */}
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Meta Mensal (kWh)
                    </label>
                    <div className="relative group">
                        <input 
                            type="number" 
                            name="kwh" 
                            onChange={handleChange}
                            required
                            placeholder="Ex: 600"
                            className="w-full p-3 pr-12 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all shadow-sm"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xs">
                            kWh
                        </span>
                    </div>
                    <p className="text-[10px] text-gray-400 ml-1 italic">
                        * Consumo médio mensal da fatura de energia.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SystemSection;