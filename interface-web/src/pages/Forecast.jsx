import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from "../components/About";
import SolarForm from "../components/SolarForm/SolarForm";
import SystemSolarImg from "../assets/system-solar.jpg"

function Forecast() {
    return (
        <>  
            <section className="relative bg-gradient-to-b from-blue-50 to-white pt-20 pb-32 overflow-hidden">
                <div className="container mx-auto px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        
                        <div className="lg:w-1/2 text-center lg:text-left z-10">
                            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-100 rounded-full">
                                Inteligência Artificial & Energia
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black mb-6 text-blue-950 leading-tight">
                                Seu Futuro Energético <br />
                                <span className="text-blue-600">Começa Aqui</span>
                            </h1>
                            <p className="text-lg md:text-xl mb-10 text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                Combine dados da NASA com nossa IA para obter informações precisas de geração solar e otimize seu retorno sobre o investimento.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <a 
                                    href="#prediction" 
                                    className="w-full sm:w-auto bg-yellow-400 text-blue-950 font-bold py-4 px-10 rounded-xl text-lg hover:bg-yellow-300 shadow-lg shadow-yellow-200 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 text-center"
                                >
                                    Calcular Predição
                                </a>
                                <a 
                                    href="#about" 
                                    className="w-full sm:w-auto bg-white text-blue-900 font-semibold py-4 px-10 rounded-xl text-lg border border-gray-200 hover:bg-gray-50 transition-all text-center"
                                >
                                    Saber Mais
                                </a>
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative flex justify-center">
                            {/* Círculo decorativo de fundo */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                            
                            <div className="relative group">
                                <img 
                                    src={SystemSolarImg} 
                                    alt="Painéis Solares" 
                                    className="rounded-3xl shadow-2xl transform transition duration-500 group-hover:scale-[1.02] max-w-full h-auto border-8 border-white"
                                />
                                {/* Badge Flutuante */}
                                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl hidden md:block">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-green-100 p-2 rounded-lg">
                                            <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                                        </div>
                                        <span className="text-sm font-bold text-gray-700">Previsão em Tempo Real</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section id="about" className="py-16 bg-white">
                <About/>
            </section>

            <section id="prediction" className="py-16 bg-white">
                <SolarForm/>
            </section>

            <Footer/>
        </>
    )
}

export default Forecast;