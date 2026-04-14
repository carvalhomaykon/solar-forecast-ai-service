const LocationSection = ({ formData, handleChange, getLocation, loadingLocation}) => {
    const citys = [
        "Belém", "Barcarena", "Ananindeua", "Castanhal", "Abaetetuba", "Vigia", "Marituba", "Salinópolis", "Santa Bárbara do Pará", "Santa Izabel"
    ];

    return (
        <>
            {/* Campo de Município - Ocupa a largura total da seção */}
            <div className="md:col-span-2 space-y-2">
                <label className="block text-blue-900 font-bold text-sm ml-1 uppercase tracking-wider">
                    Município de Instalação
                </label>
                <select 
                    name="municipality"
                    value={formData.municipality}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                >
                    <option value="">Selecione o município...</option>
                    {citys.sort().map(i => <option key={i} value={i}>{i}</option>)}
                </select>
            </div>

            {/* Subseção de Coordenadas - Agrupada visualmente */}
            <div className="md:col-span-2 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 mt-2">
                <div className="flex justify-between items-center mb-4">
                    <label className="text-blue-900 font-bold text-sm uppercase tracking-wider">
                        Coordenadas Geográficas
                    </label>
                    
                    {/* Botão GPS integrado ao grupo de coordenadas */}
                    <button 
                        type="button" 
                        onClick={getLocation}
                        disabled={loadingLocation}
                        className={`text-sm font-bold px-4 py-2 rounded-lg transition-all flex items-center gap-2 shadow-sm
                            ${loadingLocation 
                                ? "bg-blue-200 text-blue-500 cursor-not-allowed" 
                                : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"}`}
                    >
                        {loadingLocation ? (
                            <>
                                <svg className="animate-spin h-4 w-4 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Localizando...
                            </>
                        ) : (
                            <>📍 Usar GPS Atual</>
                        )}
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="block text-gray-500 text-xs font-bold ml-1 uppercase">Latitude</label>
                        <input 
                            type="text" 
                            name="latitude" 
                            value={formData.latitude}
                            required 
                            onChange={handleChange} 
                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-400 outline-none transition-all font-mono text-sm" 
                            placeholder="-1.509884" 
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-500 text-xs font-bold ml-1 uppercase">Longitude</label>
                        <input 
                            type="text" 
                            name="longitude" 
                            value={formData.longitude}
                            required 
                            onChange={handleChange} 
                            className="w-full p-3 border border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-blue-400 outline-none transition-all font-mono text-sm" 
                            placeholder="-48.619974" 
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default LocationSection;