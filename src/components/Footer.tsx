// import { Instagram, Facebook, Mail } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-dark text-dark-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Metalmax</h3>
            <p className="text-gray-300 mb-4">
              Ferro & Alumínio - A melhor serralheria de João Pessoa
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/metalmaxferroalumnio/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
              >
                <FaInstagram className="w-5 h-5 text-white" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
              >
                <FaFacebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://wa.me/5583988599794?text=Olá!%20Gostaria%20de%20fazer%20um%20orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Serviços</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Coberturas de Alumínio</li>
              <li>Portões de Alumínio</li>
              <li>Portões Galvanizados</li>
              <li>Policarbonato</li>
              <li>Toldos</li>
              <li>Motores para Portões</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contato</h4>
            <ul className="space-y-2 text-gray-300">
              <li>João Pessoa, Paraíba</li>
              <li>(83) 9XXXX-XXXX</li>
              <li>contato@metalmax.com.br</li>
              <li className="mt-4">
                <span className="font-bold text-white">Seg-Sex:</span> 8h às 18h<br />
                <span className="font-bold text-white">Sábado:</span> 8h às 13h
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Metalmax Ferro & Alumínio. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
