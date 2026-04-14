import React from 'react';

const DataSection = ({ handleChange }) => {

    const todayStr = new Date().toISOString().split("T")[0];

    return (
        <div className="md:col-span-2 space-y-4">
            {/* Cabeçalho da Seção */}
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100 mt-4">
                <span className="text-xl">📅</span>
                <h3 className="font-extrabold text-blue-900 uppercase tracking-tight text-sm">
                    Período da Previsão
                </h3>
            </div>

            {/* Container dos Inputs de Data */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Data de Início
                    </label>
                    <div className="relative">
                        <input 
                            type="date" 
                            name="start_date"
                            required
                            onChange={handleChange} 
                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer text-gray-700 font-medium" 
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="block text-gray-700 font-bold text-xs uppercase ml-1">
                        Data de Término
                    </label>
                    <div className="relative">
                        <input 
                            type="date" 
                            name="end_date" 
                            max={todayStr}
                            required
                            onChange={handleChange} 
                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer text-gray-700 font-medium" 
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DataSection;