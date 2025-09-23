import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { 
  Target, 
  Clock, 
  Shield, 
  Users, 
  Trophy, 
  TrendingUp, 
  Star, 
  CheckCircle, 
  Play,
  Menu,
  X,
  ArrowRight,
  Zap
} from 'lucide-react';
import content from './content.js';
import './App.css';

// Importar imagens
import logo from './assets/logo1.jpeg';
import heroBackground from './assets/hero-background.jpg';
import carlosTestimonial from './assets/carlos-testimonial.jpg';
import marinaTestimonial from './assets/marina-testimonial.jpg';
import robertoTestimonial from './assets/roberto-testimonial.jpg';
import anaTestimonial from './assets/ana-testimonial.jpg';
import successStats from './assets/success-stats.jpg';
import guaranteeBadge from './assets/guarantee-badge.png';
import celebration from './assets/celebration.jpg';
import signalRoomResults1 from './assets/signal-room-results-1.jpg';
import signalRoomResults2 from './assets/signal-room-results-2.jpg';
import signalRoomResults3 from './assets/signal-room-results-3.jpg';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const benefitIcons = {
    target: Target,
    clock: Clock,
    shield: Shield,
    users: Users,
    trophy: Trophy,
    'trending-up': TrendingUp
  };

  const testimonialImages = {
    'carlos.jpg': carlosTestimonial,
    'marina.jpg': marinaTestimonial,
    'roberto.jpg': robertoTestimonial,
    'ana.jpg': anaTestimonial
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="InvestBet" className="h-12 w-auto" />
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('benefits')} className="text-gray-700 hover:text-[var(--investbet-green-dark)] transition-colors">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-gray-700 hover:text-[var(--investbet-green-dark)] transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-[var(--investbet-green-dark)] transition-colors">
              Planos
            </button>
            <Button 
              onClick={() => scrollToSection('pricing')}
              className="bg-[var(--investbet-gold)] hover:bg-[var(--investbet-gold-light)] text-black font-semibold"
            >
              Sala Gratuita
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              <button onClick={() => scrollToSection('benefits')} className="block text-gray-700 hover:text-[var(--investbet-green-dark)]">
                Benefícios
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block text-gray-700 hover:text-[var(--investbet-green-dark)]">
                Depoimentos
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block text-gray-700 hover:text-[var(--investbet-green-dark)]">
                Planos
              </button>
              <Button 
                onClick={() => scrollToSection('pricing')}
                className="w-full bg-[var(--investbet-gold)] hover:bg-[var(--investbet-gold-light)] text-black font-semibold"
              >
                Sala Gratuita
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `linear-gradient(rgba(26, 77, 58, 0.8), rgba(26, 77, 58, 0.8)), url(${heroBackground})` }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-[var(--investbet-gold)] text-black text-lg px-6 py-2">
              {content.hero.trustBadge}
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {content.hero.headline}
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              {content.hero.subheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg"
                className="bg-[var(--investbet-gold)] hover:bg-[var(--investbet-gold-light)] text-black font-bold text-lg px-8 py-4 transform hover:scale-105 transition-all duration-200"
                onClick={() => window.open('https://pay.kirvano.com/8296f56f-a115-44f9-aca9-eb1f62349ff9', '_blank')}
              >
                <Zap className="mr-2" size={20} />
                {content.hero.ctaPrimary}
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-[var(--investbet-green-dark)] font-semibold text-lg px-8 py-4"
                onClick={() => scrollToSection('free-access')}
              >
                {content.hero.ctaSecondary}
              </Button>
            </div>

            {/* Imagens da Sala de Sinais */}
            <div className="relative max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Veja os Resultados da Nossa Sala de Sinais
                </h2>
                <p className="text-lg text-gray-200">
                  Acompanhe em tempo real os lucros e acertos dos nossos membros
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-black/50 rounded-lg p-4 backdrop-blur-sm">
                  <img 
                    src={signalRoomResults1} 
                    alt="Resultados da Sala de Sinais - Chat Telegram" 
                    className="w-full rounded-lg mb-3"
                  />
                  <p className="text-sm text-gray-300 text-center">Chat da sala com resultados positivos</p>
                </div>
                
                <div className="bg-black/50 rounded-lg p-4 backdrop-blur-sm">
                  <img 
                    src={signalRoomResults2} 
                    alt="Resultados da Sala de Sinais - App Mobile" 
                    className="w-full rounded-lg mb-3"
                  />
                  <p className="text-sm text-gray-300 text-center">Interface mobile com apostas vencedoras</p>
                </div>
                
                <div className="bg-black/50 rounded-lg p-4 backdrop-blur-sm">
                  <img 
                    src={signalRoomResults3} 
                    alt="Resultados da Sala de Sinais - Dashboard" 
                    className="w-full rounded-lg mb-3"
                  />
                  <p className="text-sm text-gray-300 text-center">Dashboard com estatísticas de lucro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--investbet-green-dark)] mb-6">
              {content.benefits.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {content.benefits.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.benefits.items.map((benefit, index) => {
              const IconComponent = benefitIcons[benefit.icon];
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-[var(--investbet-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent size={32} className="text-[var(--investbet-green-dark)]" />
                    </div>
                    <CardTitle className="text-xl font-bold text-[var(--investbet-green-dark)]">
                      {benefit.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[var(--investbet-green-dark)]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Resultados Comprovados
              </h2>
              <p className="text-xl text-gray-200 mb-8">
                Nossa metodologia já transformou a vida de milhares de apostadores em todo o Brasil.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[var(--investbet-gold)] mb-2">85%</div>
                  <div className="text-white">Taxa de Acerto</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[var(--investbet-gold)] mb-2">15k+</div>
                  <div className="text-white">Membros Ativos</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[var(--investbet-gold)] mb-2">R$ 2M+</div>
                  <div className="text-white">Lucro Gerado</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[var(--investbet-gold)] mb-2">3 Anos</div>
                  <div className="text-white">No Mercado</div>
                </div>
              </div>
            </div>
            <div>
              <img src={successStats} alt="Estatísticas de Sucesso" className="rounded-lg shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--investbet-green-dark)] mb-6">
              {content.testimonials.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {content.testimonials.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.testimonials.items.slice(0, 6).map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="text-center">
                  <img 
                    src={testimonialImages[testimonial.image] || carlosTestimonial} 
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  />
                  <div className="flex justify-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-[var(--investbet-gold)] fill-current" />
                    ))}
                  </div>
                  <CardTitle className="text-lg font-bold text-[var(--investbet-green-dark)]">
                    {testimonial.name}
                  </CardTitle>
                  <CardDescription className="text-gray-500">
                    {testimonial.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 italic">
                    "{testimonial.text}"
                  </p>
                  <Badge className="bg-[var(--investbet-gold)] text-black font-semibold">
                    {testimonial.result}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--investbet-green-dark)] mb-6">
              {content.pricing.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {content.pricing.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Access */}
            <Card id="free-access" className="border-2 border-gray-200 shadow-lg">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-[var(--investbet-green-dark)]">
                  {content.pricing.freeAccess.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {content.pricing.freeAccess.description}
                </CardDescription>
                <div className="text-3xl font-bold text-[var(--investbet-green-dark)] mt-4">
                  {content.pricing.freeAccess.price}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {content.pricing.freeAccess.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle size={20} className="text-green-500 mr-3" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-gray-600 hover:bg-gray-700 text-white">
                  {content.pricing.freeAccess.cta}
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="border-2 border-[var(--investbet-gold)] shadow-xl relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-[var(--investbet-gold)] text-black font-bold text-lg px-6 py-2">
                  {content.pricing.premium.discount}
                </Badge>
              </div>
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-2xl font-bold text-[var(--investbet-green-dark)]">
                  {content.pricing.premium.title}
                </CardTitle>
                <CardDescription className="text-lg">
                  {content.pricing.premium.description}
                </CardDescription>
                <div className="mt-4">
                  <div className="text-lg text-gray-500 line-through">
                    {content.pricing.premium.originalPrice}
                  </div>
                  <div className="text-4xl font-bold text-[var(--investbet-green-dark)]">
                    {content.pricing.premium.currentPrice}
                  </div>
                  <div className="text-red-600 font-semibold">
                    {content.pricing.premium.urgency}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {content.pricing.premium.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle size={20} className="text-green-500 mr-3" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full bg-[var(--investbet-gold)] hover:bg-[var(--investbet-gold-light)] text-black font-bold text-lg py-4 transform hover:scale-105 transition-all duration-200"
                  onClick={() => window.open('https://pay.kirvano.com/8296f56f-a115-44f9-aca9-eb1f62349ff9', '_blank')}
                >
                  <ArrowRight className="mr-2" size={20} />
                  {content.pricing.premium.cta}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {content.urgency.title}
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            {content.urgency.description}
          </p>
          
          {/* Countdown Timer */}
          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold bg-white text-red-600 rounded-lg p-4 min-w-[80px]">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-sm mt-2">HORAS</div>
            </div>
            <div className="text-4xl font-bold">:</div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-white text-red-600 rounded-lg p-4 min-w-[80px]">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-sm mt-2">MINUTOS</div>
            </div>
            <div className="text-4xl font-bold">:</div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-white text-red-600 rounded-lg p-4 min-w-[80px]">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="text-sm mt-2">SEGUNDOS</div>
            </div>
          </div>

          <Button 
            size="lg"
            className="bg-[var(--investbet-gold)] hover:bg-[var(--investbet-gold-light)] text-black font-bold text-xl px-12 py-6 transform hover:scale-105 transition-all duration-200"
            onClick={() => window.open('https://pay.kirvano.com/8296f56f-a115-44f9-aca9-eb1f62349ff9', '_blank')}
          >
            {content.urgency.cta}
          </Button>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <img src={guaranteeBadge} alt="Garantia 7 Dias" className="w-32 h-32 mx-auto mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--investbet-green-dark)] mb-6">
              {content.guarantee.title}
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {content.guarantee.description}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {content.guarantee.features.map((feature, index) => (
                <div key={index} className="flex items-center justify-center p-4 bg-gray-50 rounded-lg">
                  <CheckCircle size={24} className="text-green-500 mr-3" />
                  <span className="font-semibold">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--investbet-green-dark)] mb-6">
              {content.faq.title}
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {content.faq.items.map((item, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-[var(--investbet-green-dark)]">
                    {item.question}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--investbet-green-dark)] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <img src={logo} alt="InvestBet" className="h-16 w-auto mb-4" />
              <p className="text-gray-300 leading-relaxed">
                A InvestBet é a principal sala de sinais premium do Brasil, oferecendo os melhores palpites para apostas esportivas com mais de 85% de assertividade.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Links Importantes</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-[var(--investbet-gold)] transition-colors">{content.footer.links.terms}</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[var(--investbet-gold)] transition-colors">{content.footer.links.privacy}</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[var(--investbet-gold)] transition-colors">{content.footer.links.contact}</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[var(--investbet-gold)] transition-colors">{content.footer.links.support}</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Contato</h3>
              <ul className="space-y-2">
                <li className="text-gray-300">Telegram: {content.footer.social.telegram}</li>
                <li className="text-gray-300">Instagram: {content.footer.social.instagram}</li>
                <li className="text-gray-300">WhatsApp: {content.footer.social.whatsapp}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center">
            <p className="text-gray-300 text-sm">
              {content.footer.disclaimer}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              © 2024 InvestBet. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

