import { DoorClosed, Fence, Home, Cog, Shield, Sun } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Home,
    title: "Coberturas de Alumínio",
    description: "Coberturas resistentes e elegantes para sua residência ou empresa."
  },
  {
    icon: DoorClosed,
    title: "Portões de Alumínio",
    description: "Portões modernos com design personalizado e alta durabilidade."
  },
  {
    icon: Shield,
    title: "Portões Galvanizados",
    description: "Máxima proteção contra corrosão e intempéries."
  },
  {
    icon: Sun,
    title: "Policarbonato",
    description: "Coberturas translúcidas com proteção UV e alta resistência."
  },
  {
    icon: Fence,
    title: "Toldos",
    description: "Soluções em toldos fixos e retráteis para áreas externas."
  },
  {
    icon: Cog,
    title: "Motores para Portões",
    description: "Automação de portões com tecnologia de ponta e garantia."
  }
];

export const Services = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas em serralheria para projetos residenciais e comerciais
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="border-2 hover:border-primary transition-all duration-300 hover:shadow-xl"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
