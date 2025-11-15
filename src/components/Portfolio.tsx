import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import galleryGate1 from "@/assets/gallery-gate-1.jpg";
import galleryCover1 from "@/assets/gallery-cover-1.jpg";
import galleryGate2 from "@/assets/gallery-gate-2.jpg";
import galleryAwning1 from "@/assets/gallery-awning-1.jpg";
import galleryGate3 from "@/assets/gallery-gate-3.jpg";
import galleryRailing1 from "@/assets/gallery-railing-1.jpg";
import galleryCarport1 from "@/assets/gallery-carport-1.jpg";
import galleryGate4 from "@/assets/gallery-gate-4.jpg";
import galleryWindow1 from "@/assets/gallery-window-1.jpg";
import galleryPergola1 from "@/assets/gallery-pergola-1.jpg";
import galleryStorefront1 from "@/assets/gallery-storefront-1.jpg";
import galleryAwning2 from "@/assets/gallery-awning-2.jpg";

const portfolioImages = [
  { src: galleryGate1, alt: "Portão de alumínio com design geométrico moderno" },
  { src: galleryCover1, alt: "Cobertura de policarbonato azul translúcido" },
  { src: galleryGate2, alt: "Portão de garagem em alumínio" },
  { src: galleryAwning1, alt: "Toldo de entrada residencial" },
  { src: galleryGate3, alt: "Portão automático com motor" },
  { src: galleryRailing1, alt: "Guarda-corpo de varanda em ferro" },
  { src: galleryCarport1, alt: "Cobertura de garagem para múltiplos veículos" },
  { src: galleryGate4, alt: "Portão decorativo em alumínio branco e azul" },
  { src: galleryWindow1, alt: "Grades de janela com design moderno" },
  { src: galleryPergola1, alt: "Pérgola de aço para área externa" },
  { src: galleryStorefront1, alt: "Fachada comercial em alumínio" },
  { src: galleryAwning2, alt: "Toldo retrátil listrado azul e branco" },
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Trabalhos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Confira alguns dos projetos realizados com excelência e dedicação
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {portfolioImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border-2 border-border hover:border-primary transition-all duration-300">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 md:-left-12" />
            <CarouselNext className="right-0 md:-right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};
