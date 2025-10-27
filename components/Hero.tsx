"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background avec gradient */}
      <div className="absolute inset-0 gradient-blue-light opacity-50"></div>

      {/* Formes géométriques décoratives */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-32 h-32 bg-blue-300 rounded-full opacity-20 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 left-20 w-16 h-16 bg-blue-400 rounded-full opacity-20 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-16">
        <div className="text-center">
          {/* Photo de profil */}
          <div
            className={`mb-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
          >
            <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-gradient-blue p-1 shadow-2xl">
              <img
                src="/image.jpg"
                alt="Profile"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Titre principal */}
          <div
            className={`mb-6 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Saad <span className="text-primary">Larabi</span>
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-600 font-light">
              Développeur Full Stack
            </h2>
          </div>

          {/* Description */}
          <div
            className={`mb-8 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
              Passionné par le web et les technologies modernes. Spécialisé en
              React, Next.js, Laravel et Node.js. Toujours à la recherche de
              nouveaux défis techniques et créatifs.
            </p>
          </div>

          {/* Boutons d'action */}
          <div
            className={`mb-12 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "0.6s" }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => scrollToSection("#projets")}
                size="lg"
                className="gradient-blue text-white hover:opacity-90 transition-opacity px-8 py-3 text-lg"
              >
                Voir mes projets
              </Button>
              <Button
                onClick={() => scrollToSection("#contact")}
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white transition-colors px-8 py-3 text-lg"
              >
                Me contacter
              </Button>
            </div>
          </div>

          {/* Liens sociaux */}
          <div
            className={`mb-16 ${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "0.8s" }}
          >
            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/Saad90s"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-gray-700 hover:text-primary"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/in/larabi-saad"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-gray-700 hover:text-primary"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:saadlarabi.05@gmail.com"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-gray-700 hover:text-primary"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a
                href="tel:0763744143"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-gray-700 hover:text-primary"
              >
                <Phone className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Flèche de scroll */}
          <div
            className={`${isVisible ? "animate-fadeInUp" : "opacity-0"}`}
            style={{ animationDelay: "1s" }}
          >
            <button
              onClick={() => scrollToSection("#apropos")}
              className="animate-bounce text-primary hover:text-primary/80 transition-colors"
            >
              <ChevronDown className="w-8 h-8 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
