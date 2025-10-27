'use client';

import { useEffect, useRef, useState } from 'react';
import { Server, Monitor, Code, Database, Shield, GitBranch } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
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

  const skillCategories = [
    {
      icon: Monitor,
      title: 'Front-end',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'JavaScript', level: 90 }
      ]
    },
    {
      icon: Server,
      title: 'Back-end',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      skills: [
        { name: 'Laravel', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'PHP', level: 85 },
        { name: 'Python', level: 75 }
      ]
    },
    {
      icon: Database,
      title: 'Base de données',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MongoDB', level: 75 },
        { name: 'APIs REST', level: 90 }
      ]
    },
    {
      icon: GitBranch,
      title: 'Outils & DevOps',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Docker', level: 70 },
        { name: 'Linux', level: 75 },
        { name: 'CI/CD', level: 65 }
      ]
    }
  ];

  const softSkills = [
    { name: 'Esprit d\'équipe', level: 95 },
    { name: 'Autonomie', level: 90 },
    { name: 'Résolution de problèmes', level: 88 },
    { name: 'Communication', level: 85 }
  ];

  return (
    <section ref={sectionRef} id="competences" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Titre de section */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mes Compétences
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Une expertise technique complète pour créer des solutions web modernes et performantes
          </p>
        </div>

        {/* Compétences techniques */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className={`hover-lift border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 ${category.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <category.icon className={`w-8 h-8 ${category.color}`} />
                </div>
                <CardTitle className="text-lg font-semibold">{category.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={isVisible ? skill.level : 0} 
                      className="h-2 skill-bar"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Certification en cybersécurité */}
        <div className={`mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
          <Card className="gradient-blue text-white border-0 shadow-xl">
            <CardContent className="p-8 text-center">
              <Shield className="w-16 h-16 mx-auto mb-4 opacity-90" />
              <h3 className="text-2xl font-bold mb-2">Certification Cybersécurité</h3>
              <p className="text-blue-100 mb-4">
                Expertise en sécurité web et protection des données - ISTA NTIC Rabat
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Sécurité Web', 'Protection des données', 'Audit de sécurité', 'HTTPS/SSL'].map((item, index) => (
                  <span key={index} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                    {item}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Soft Skills */}
        <div className={`${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Soft Skills</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {softSkills.map((skill, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-gray-800">{skill.name}</span>
                  <span className="text-primary font-semibold">{skill.level}%</span>
                </div>
                <Progress 
                  value={isVisible ? skill.level : 0} 
                  className="h-3 skill-bar"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;