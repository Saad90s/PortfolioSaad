'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, Code, Smartphone, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Projects = () => {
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

  // Correction : projects doit être un tableau d'objets, pas un tableau contenant un tableau
  const projects = [
    {
      "title": "CHÊNECHAR",
      "description": "Une plateforme innovante de vente de charbon de bois premium. Solution e-commerce moderne qui révolutionne l'approvisionnement en combustible naturel avec une interface élégante et une expérience utilisateur optimisée.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "E-commerce",
      "icon": "🔥",
      "github": "https://github.com/Saad90s/chenechar",
      "demo": "https://chenechar.vercel.app/",
      "featured": true
    },
    {
      "title": "The 7Med Circle",
      "description": "Communauté dynamique dédiée au développement personnel et à la motivation. Plateforme interactive qui rassemble des individus passionnés par l'amélioration continue et l'entraide mutuelle dans un environnement bienveillant.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "Communauté",
      "icon": "🌟",
      "github": "https://github.com/Saad90s/The7medCircle",
      "demo": "https://the7med-circle.vercel.app/",
      "featured": true
    },
    {
      "title": "Shams Wear",
      "description": "Boutique en ligne sophistiquée spécialisée dans la mode masculine haut de gamme. Vitrine élégante présentant une collection exclusive de chemises premium avec un design raffiné et une navigation intuitive.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "Fashion E-commerce",
      "icon": "👔",
      "github": "https://github.com/Saad90s/ShamsWear",
      "demo": "https://shams-wear.vercel.app/",
      "featured": true
    },
    {
      "title": "Centre Mouad Privé",
      "description": "Site web professionnel pour un centre de soutien scolaire et de formation privé. Plateforme informative présentant les services éducatifs, les programmes d'accompagnement et les ressources pédagogiques disponibles.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "Éducation",
      "icon": "📚",
      "github": "https://github.com/Saad90s/CentreMouadPrive",
      "demo": "https://centre-mouad-prive.vercel.app/",
      "featured": false
    },
    {
      "title": "Square Spa",
      "description": "Site web luxueux pour un spa haut de gamme. Interface zen et apaisante mettant en valeur les services de bien-être, les soins relaxants et l'atmosphère sereine du centre de détente.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "Wellness",
      "icon": "🧘‍♀️",
      "github": "https://github.com/Saad90s/SquareSpa",
      "demo": "https://square-spa.vercel.app/",
      "featured": false
    },
    {
      "title": "ClearVision Optique",
      "description": "Vitrine numérique moderne pour un opticien professionnel. Site web complet présentant les services optiques, la gamme de lunettes, les examens de vue et l'expertise en santé visuelle avec un design clair et accessible.",
      "image": "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      "technologies": ["Next.js", "Node.js", "Tailwind CSS"],
      "category": "Santé & Services",
      "icon": "👓",
      "github": "https://github.com/Saad90s/clearvisionOptique",
      "demo": "https://clearvision-optique.vercel.app/",
      "featured": false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section ref={sectionRef} id="projets" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre de section */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mes Projets
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Découvrez une sélection de mes réalisations récentes, alliant créativité et expertise technique
          </p>
        </div>

        {/* Projets en vedette */}
        <div className="mb-16">
          <h3 className={`text-2xl font-bold text-gray-900 mb-8 ${isVisible ? 'animate-fadeInLeft' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            Projets en vedette
          </h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <Card 
                key={index}
                className={`group border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-blue-600 text-white">
                      <span className="mr-1">{project.icon}</span>
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:opacity-90"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Autres projets */}
        <div>
          <h3 className={`text-2xl font-bold text-gray-900 mb-8 ${isVisible ? 'animate-fadeInLeft' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            Autres réalisations
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card 
                key={index}
                className={`group border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-blue-600 text-white text-xs">
                      <span className="mr-1">{project.icon}</span>
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold text-gray-900">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:opacity-90 text-xs"
                      onClick={() => window.open(project.demo, '_blank')}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className={`text-center mt-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
          <p className="text-gray-600 mb-6">
            Vous avez un projet en tête ? Discutons-en !
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white hover:opacity-90 transition-opacity px-8 py-3"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Démarrer un projet
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;