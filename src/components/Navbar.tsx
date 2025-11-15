import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <img 
              src="/metalma-logo.png" 
              alt="Metalmax Logo"
              className="w-[120px] h-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setIsOpen(false);
              }}
              className="relative px-3 py-1.5 rounded-lg bg-primary text-white
                         font-medium transition-all duration-300
                         hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 hover:scale-105"
            >
              Início
            </button>

            <button
              onClick={() => scrollToSection("portfolio")}
              className="relative px-3 py-1.5 rounded-lg bg-primary text-white
                         font-medium transition-all duration-300
                         hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 hover:scale-105"
            >
              Trabalhos
            </button>

            <a
              href="https://wa.me/5583999999999?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-primary text-white rounded-xl font-medium
                        hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 hover:scale-105
                        transition-all duration-300"
            >
              Contato
            </a>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label="Abrir menu mobile"
          >
            {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 bg-white border-t border-gray-200">
            <div className="flex flex-col gap-4 px-2">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setIsOpen(false);
                }}
                className="px-3 py-2 rounded-lg bg-blue-600 text-white text-center
                           font-medium transition-all duration-300
                           hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                Início
              </button>

              <button
                onClick={() => {
                  scrollToSection("portfolio");
                  setIsOpen(false);
                }}
                className="px-3 py-2 rounded-lg bg-blue-600 text-white text-center
                           font-medium transition-all duration-300
                           hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 hover:scale-[1.02]"
              >
                Trabalhos
              </button>

              <Button
                onClick={() => {
                  window.open(
                    "https://wa.me/5583999999999?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20um%20or%C3%A7amento.",
                    "_blank"
                  );
                  setIsOpen(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl
                          hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.03]
                          transition-all duration-300"
              >
                Contato
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
