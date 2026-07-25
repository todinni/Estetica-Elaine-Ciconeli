import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Instagram, MapPin, Clock, Star, ChevronRight, Sparkles, Heart, Shield, Award, Coffee, Wind } from 'lucide-react';
import heroBackground from './assets/hero-background.png';
import sobrePhoto from './assets/sobre-photo.png';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const whatsappNumber = "5515997141654";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=Olá! Gostaria de agendar um atendimento no Espaço Estético Elaine Ciconeli.`;
  const instagramHandle = "espacoesteticoelaineciconeli";

  const navItems = [
    { name: 'Início', href: '#inicio' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'Contato', href: '#contato' },
  ];

  const services = [
    {
      category: 'Tratamentos Faciais',
      icon: <Sparkles className="w-8 h-8 text-gold-500" />,
      items: [
        'Limpeza de Pele Profunda',
        'Peeling Químico',
        'Harmonização Facial',
        'Tratamento de Acne',
        'Anti-Aging',
        'Hidratação Facial'
      ]
    },
    {
      category: 'Tratamentos Corporais',
      icon: <Heart className="w-8 h-8 text-gold-500" />,
      items: [
        'Drenagem Linfática',
        'Massagem Relaxante',
        'Gomagem Corporal',
        'Tratamento de Estrias',
        'Modeladora',
        'Protocolos Redutores'
      ]
    },
    {
      category: 'Depilação',
      icon: <Star className="w-8 h-8 text-gold-500" />,
      items: [
        'Cera Tradicional',
        'Laser',
        'Depilação Facial',
        'Depilação Corporal Completa',
        'Buço e Sobrancelha',
        'Áreas Intimas'
      ]
    }
  ];

  const differentials = [
    {
      icon: <Coffee className="w-10 h-10 text-gold-500" />,
      title: 'Ambiente Confortável',
      description: 'Espaço acolhedor e relaxante, pensado para seu bem-estar e conforto durante todo o atendimento.'
    },
    {
      icon: <Shield className="w-10 h-10 text-gold-500" />,
      title: 'Higiene Impecável',
      description: 'Protocolos rigorosos de limpeza e esterilização para garantir máxima segurança em cada procedimento.'
    },
    {
      icon: <Heart className="w-10 h-10 text-gold-500" />,
      title: 'Atendimento Personalizado',
      description: 'Cada cliente é única. Tratamentos personalizados de acordo com suas necessidades e objetivos.'
    },
    {
      icon: <Award className="w-10 h-10 text-gold-500" />,
      title: 'Produtos de Qualidade',
      description: 'Utilizamos apenas produtos de primeira linha, dermatologicamente testados e aprovados.'
    },
    {
      icon: <Wind className="w-10 h-10 text-gold-500" />,
      title: 'Climatização Perfeita',
      description: 'Ambiente climatizado para garantir seu conforto térmico em qualquer estação do ano.'
    },
    {
      icon: <Sparkles className="w-10 h-10 text-gold-500" />,
      title: 'Experiência Premium',
      description: 'Atendimento de alto padrão, com foco em resultados excelentes e satisfação total.'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      text: 'Ambiente maravilhoso, super limpo e organizado. A Elaine é extremamente profissional e atenciosa. Recomendo demais!',
      rating: 5
    },
    {
      name: 'Ana Paula',
      text: 'A melhor clínica de estética de Itapetininga! O atendimento é impecável, os produtos são de qualidade e os resultados são incríveis.',
      rating: 5
    },
    {
      name: 'Carla Oliveira',
      text: 'Espaço aconchegante e climatizado. A Elaine é maravilhosa, muito dedicada e preocupada com o resultado. Volto sempre!',
      rating: 5
    },
    {
      name: 'Fernanda Lima',
      text: 'Profissionalismo nota 10! Higienização perfeita, atendimento humanizado e resultados que superam expectativas.',
      rating: 5
    },
    {
      name: 'Juliana Santos',
      text: 'Me sinto em casa a cada visita. O ambiente é lindo, limpo e a Elaine é uma profissional excepcional. Amo!',
      rating: 5
    },
    {
      name: 'Patrícia Costa',
      text: 'Tratamentos de excelência em um ambiente sofisticado. A Elaine é muito cuidadosa e sempre acerta em cheio no que preciso.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-nude-50">
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <span className={`font-playfair text-xl font-bold ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                Espaço Estético Elaine Ciconeli
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`text-sm font-medium transition-colors hover:text-gold-500 ${
                    isScrolled ? 'text-gray-700' : 'text-white'
                  }`}
                >
                  {item.name}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold-500 text-white px-6 py-2 rounded-full font-medium hover:bg-gold-400 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Agendar
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className="block text-gray-700 hover:text-gold-500 font-medium py-2"
                >
                  {item.name}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gold-500 text-white px-6 py-3 rounded-full font-medium hover:bg-gold-400 transition-colors text-center mt-4"
              >
                Agendar no WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroBackground} 
            alt="Espaço Estético Elaine Ciconeli" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-nude-900/70 via-nude-800/60 to-gold-900/50"></div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-gold-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-nude-400/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 text-shadow leading-tight scroll-reveal-scale">
            Sua Beleza, Nosso<br />Cuidado Premium
          </h1>
          <p className="font-lato text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto text-shadow scroll-reveal">
            Tratamentos estéticos de excelência em um ambiente sofisticado, acolhedor e impecavelmente limpo. 
            Descubra o cuidado que você merece.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center scroll-reveal">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold-400 transition-all transform hover:scale-105 shadow-xl flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Agendar no WhatsApp
            </a>
            <a
              href="#sobre"
              onClick={(e) => handleSmoothScroll(e, '#sobre')}
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all border-2 border-white/50 flex items-center gap-2"
            >
              Conheça a Elaine
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-8 h-8 text-white/70 rotate-90" />
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="scroll-reveal-left">
              <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Sobre Nós</span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-6">
                Elaine Ciconeli
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Com anos de experiência na área de estética, Elaine Ciconeli dedica sua carreira a proporcionar 
                tratamentos de excelência com um atendimento humanizado e personalizado.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Sua paixão pela estética e compromisso com resultados visíveis fazem do Espaço Estético Elaine Ciconeli 
                uma referência em Itapetininga. Cada cliente é recebido com atenção exclusiva, em um ambiente 
                projetado para oferecer conforto, segurança e bem-estar.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Acreditamos que a beleza vai além da aparência – é sobre autoestima, cuidado e confiança. 
                Venha vivenciar essa experiência premium.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-5 h-5 text-gold-500" />
                  <span className="font-medium">Atendimento com hora marcada</span>
                </div>
              </div>
            </div>
            <div className="relative scroll-reveal-right">
              <div className="bg-gradient-to-br from-nude-200 to-gold-100 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img 
                      src={sobrePhoto} 
                      alt="Elaine Ciconeli - Espaço Estético" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold-200/50 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="py-24 bg-nude-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Nossos Serviços</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              Tratamentos Especializados
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Oferecemos uma gama completa de procedimentos estéticos para realçar sua beleza natural
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 scroll-reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="bg-nude-100 rounded-2xl w-16 h-16 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-6">
                  {service.category}
                </h3>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-600">
                      <ChevronRight className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 scroll-reveal">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold-400 transition-all transform hover:scale-105 shadow-xl inline-flex items-center gap-3"
            >
              <Phone className="w-5 h-5" />
              Agendar Avaliação
            </a>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section id="diferenciais" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Por que nos escolher</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              Nossos Diferenciais
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experiência premium em cada detalhe, do ambiente ao atendimento
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentials.map((diff, index) => (
              <div key={index} className="bg-nude-50 rounded-3xl p-8 hover:bg-nude-100 transition-colors scroll-reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="mb-6">
                  {diff.icon}
                </div>
                <h3 className="font-playfair text-xl font-bold text-gray-800 mb-3">
                  {diff.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section id="depoimentos" className="py-24 bg-gradient-to-br from-nude-200 to-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Depoimentos</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              O que dizem nossas clientes
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Histórias reais de satisfação e resultados
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-lg scroll-reveal" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-gold-200 to-nude-300 rounded-full flex items-center justify-center">
                    <span className="font-playfair font-bold text-gray-700">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">Cliente satisfeita</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localização Section */}
      <section id="localizacao" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <span className="text-gold-500 font-semibold text-sm uppercase tracking-wider">Localização</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">
              Onde Estamos
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Localizado no coração de Itapetininga, com fácil acesso e estacionamento
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="scroll-reveal-left">
              <div className="bg-nude-50 rounded-3xl p-8 mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gold-100 rounded-full p-3">
                    <MapPin className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-800 mb-2">Endereço</h3>
                    <p className="text-gray-600">
                      R. Dr. Campos Salles, 158 - fundos<br />
                      Centro - Itapetininga - SP<br />
                      CEP: 18200-005
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gold-100 rounded-full p-3">
                    <Clock className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-gray-800 mb-2">Horário de Funcionamento</h3>
                    <p className="text-gray-600">
                      Segunda a Sexta: 08h às 19h<br />
                      Sábado: 08h às 15h<br />
                      Domingo: Fechado<br />
                      Atendimento com hora marcada
                    </p>
                  </div>
                </div>

                <a
                  href="https://www.google.com/maps/search/?q=R.+Dr.+Campos+Salles+158+fundos+Itapetininga+SP"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-gold-500 text-white px-6 py-3 rounded-full font-medium hover:bg-gold-400 transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  Ver no Google Maps
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-2xl h-96 lg:h-auto scroll-reveal-right">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.1234567890123!2d-48.12345678901234!3d-23.12345678901234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8e8e8e8e8e8e9%3A0x0!2sR.+Dr.+Campos+Salles%2C+158+-+Centro%2C+Itapetininga+-+SP%2C+18200-005!5e0!3m2!1spt-BR!2sbr!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Espaço Estético Elaine Ciconeli"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-24 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 scroll-reveal">
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">Contato</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
              Agende Seu Atendimento
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Entre em contato e transforme sua autoestima hoje mesmo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/20 transition-colors group scroll-reveal" style={{ transitionDelay: '0ms' }}
            >
              <div className="bg-gold-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/30 transition-colors">
                <Phone className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-gray-300">(15) 99714-1654</p>
              <p className="text-gold-400 mt-2 font-medium">Clique para agendar</p>
            </a>

            <a
              href={`https://instagram.com/${instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/20 transition-colors group scroll-reveal" style={{ transitionDelay: '100ms' }}
            >
              <div className="bg-gold-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500/30 transition-colors">
                <Instagram className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-white mb-2">Instagram</h3>
              <p className="text-gray-300">@{instagramHandle}</p>
              <p className="text-gold-400 mt-2 font-medium">Siga-nos</p>
            </a>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center scroll-reveal" style={{ transitionDelay: '200ms' }}>
              <div className="bg-gold-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-playfair text-xl font-bold text-white mb-2">Localização</h3>
              <p className="text-gray-300">Centro de Itapetininga - SP</p>
              <p className="text-gold-400 mt-2 font-medium">Fácil acesso</p>
            </div>
          </div>

          <div className="text-center scroll-reveal">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold-500 text-white px-12 py-5 rounded-full font-semibold text-xl hover:bg-gold-400 transition-all transform hover:scale-105 shadow-2xl inline-flex items-center gap-4"
            >
              <Phone className="w-6 h-6" />
              Agendar Agora no WhatsApp
            </a>
            <p className="text-gray-400 mt-6 text-sm">
              Atendimento exclusivamente com hora marcada • Garantia de satisfação
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-playfair text-xl text-white mb-2">
              Espaço Estético Elaine Ciconeli
            </p>
            <p className="text-gray-400 text-sm">
              © 2024 Todos os direitos reservados • Itapetininga - SP
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
