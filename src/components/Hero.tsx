import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-metalwork.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/80 to-dark/60" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Metalmax<br />
            <span className="text-primary">Ferro & Alumínio</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
            A melhor serralheria de João Pessoa. Especialistas em coberturas, portões e estruturas metálicas de alta qualidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="xl"
              className="hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.03] transition-all duration-300"
              onClick={() => {
                window.open(
                  "https://wa.me/5583999999999?text=Olá! Quero solicitar um orçamento.",
                  "_blank"
                );
              }}
            >
              Solicitar Orçamento
            </Button>

            <Button
              size="xl"
              variant="outline"
              className="hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.03] transition-all duration-300"
              onClick={() =>
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver Trabalhos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
