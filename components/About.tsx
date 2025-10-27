'use client';

import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Shield, Code, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Formation ISTA NTIC',
      description: 'Diplômé en développement web full stack'
    },
    {
      icon: Shield,
      title: 'Certification Cybersécurité',
      description: 'Expertise en sécurité web et protection des données'
    },
    {
      icon: Code,
      title: 'Technologies Modernes',
      description: 'Maîtrise des frameworks et outils actuels'
    },
    {
      icon: Users,
      title: 'Esprit d\'équipe',
      description: 'Collaboration efficace et communication claire'
    }
  ];

  return (
    <section ref={sectionRef} id="apropos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre de section */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            À propos de moi
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Texte de présentation */}
          <div className={`${isVisible ? 'animate-fadeInLeft' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-6">
                Je m'appelle <strong className="text-primary">Saad Larabi</strong>, développeur full stack passionné par le web et les technologies modernes. Formé à l'ISTA NTIC Rabat, je maîtrise aussi bien le back-end que le front-end, avec une certification complémentaire en cybersécurité.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Curieux, rigoureux et motivé, je suis toujours à la recherche de nouveaux défis techniques et créatifs. Mon approche combine expertise technique et créativité pour créer des solutions web innovantes et performantes.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Que ce soit pour développer une application React moderne, concevoir une API robuste avec Laravel, ou sécuriser une infrastructure web, j'apporte une vision complète et des compétences polyvalentes à chaque projet.
              </p>
            </div>
          </div>

          {/* Points forts */}
          <div className={`${isVisible ? 'animate-fadeInRight' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <Card 
                  key={index} 
                  className="hover-lift border-0 shadow-md hover:shadow-xl transition-all duration-300"
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Statistiques */}
        <div className={`mt-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '2+', label: 'Années d\'expérience' },
              { number: '10+', label: 'Projets réalisés' },
              { number: '5+', label: 'Technologies maîtrisées' },
              { number: '100%', label: 'Satisfaction client' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;