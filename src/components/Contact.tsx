import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { FaInstagram } from "react-icons/fa";

export const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
  };

  return (
    <section id="contato" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Entre em Contato
            </h2>
            <p className="text-xl text-muted-foreground">
              Solicite um orçamento sem compromisso
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Fale Conosco</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input 
                    placeholder="Seu nome"
                    required
                    className="border-2"
                  />
                </div>
                <div>
                  <Input 
                    type="email"
                    placeholder="Seu e-mail"
                    required
                    className="border-2"
                  />
                </div>
                <div>
                  <Input 
                    type="tel"
                    placeholder="Seu telefone"
                    required
                    className="border-2"
                  />
                </div>
                <div>
                  <Textarea 
                    placeholder="Descreva seu projeto..."
                    rows={5}
                    required
                    className="border-2 resize-none"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                >
                  Enviar Mensagem
                </Button>
              </form>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Informações</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Localização</h4>
                      <p className="text-muted-foreground">
                        João Pessoa, Paraíba
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Telefone</h4>
                      <p className="text-muted-foreground">
                        (83) 9XXXX-XXXX
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <FaInstagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">Instagram</h4>
                      <p className="text-muted-foreground">
                        @metalmaxferroalumnio
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/10 border-2 border-primary rounded-lg p-6">
                <h4 className="font-bold text-lg mb-2">Horário de Atendimento</h4>
                <p className="text-muted-foreground">
                  Segunda a Sexta: 8h às 18h<br />
                  Sábado: 8h às 13h
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
