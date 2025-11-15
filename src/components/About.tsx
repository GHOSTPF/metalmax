import { Award, Shield, Clock } from "lucide-react";

export const About = () => {
  return (
    <section className="py-20 bg-dark text-dark-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Sobre a Metalmax
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              A Metalmax é referência em João Pessoa quando o assunto é serralheria de qualidade. 
              Atuamos no mercado oferecendo soluções completas em estruturas metálicas, 
              coberturas e portões, sempre com foco na excelência e satisfação do cliente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Confiança</h3>
              <p className="text-gray-300">
                Profissionais qualificados e experientes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Qualidade</h3>
              <p className="text-gray-300">
                Materiais de primeira linha e acabamento impecável
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Compromisso</h3>
              <p className="text-gray-300">
                Prazos respeitados e atendimento personalizado
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
