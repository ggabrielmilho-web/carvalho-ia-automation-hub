import { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, Calendar, Send, MessageCircle } from 'lucide-react';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    empresa: '',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message
    const message = `Olá! Meu nome é ${formData.nome} da empresa ${formData.empresa || 'Não informado'}.

Email: ${formData.email}

Mensagem: ${formData.mensagem}

Gostaria de saber mais sobre os serviços da Carvalho IA.`;
    
    const phoneNumber = "5534996554613";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-full text-center">
          <h1 className="heading-hero mb-6 text-white">Fale Conosco</h1>
          <p className="text-lead max-w-3xl mx-auto text-white/90">
            Pronto para transformar seu atendimento? Vamos conversar sobre sua solução ideal
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="container-full">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-primary mb-8">Envie sua mensagem</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-primary mb-2">
                    Nome completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="empresa" className="block text-sm font-medium text-primary mb-2">
                    Nome da empresa
                  </label>
                  <input
                    type="text"
                    id="empresa"
                    name="empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors"
                    placeholder="Sua empresa"
                  />
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-sm font-medium text-primary mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-border focus:ring-2 focus:ring-secondary focus:border-transparent transition-colors resize-none"
                    placeholder="Conte-nos sobre seu projeto e como podemos ajudar..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-hero w-full flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  Enviar via WhatsApp
                </button>
              </form>
              
              <div className="mt-8 p-6 bg-gradient-subtle rounded-lg">
                <h3 className="font-semibold text-primary mb-3">Prefere agendar direto?</h3>
                <p className="text-muted-foreground mb-4">
                  Clique no botão abaixo para escolher o melhor horário para uma conversa
                </p>
                <a
                  href="https://cal.com/gabriel-carvalho-ia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <Calendar className="w-5 h-5" />
                  Agendar Reunião
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-8">Informações de contato</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">Localização</h3>
                      <p className="text-muted-foreground">Uberlândia, Minas Gerais</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">WhatsApp</h3>
                      <a 
                        href="https://wa.me/5534996554613" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        (34) 9 9655-4613
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">Email</h3>
                      <a 
                        href="mailto:contratocarvalhoia@gmail.com"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        contratocarvalhoia@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">Instagram</h3>
                      <a 
                        href="https://instagram.com/iacarvalhoia" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        @iacarvalhoia
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary mb-1">Agendamento</h3>
                      <a 
                        href="https://cal.com/gabriel-carvalho-ia/" 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-secondary hover:text-secondary-light transition-colors"
                      >
                        Agendar reunião online
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="card-elegant">
                <h3 className="font-semibold text-primary mb-4">Horário de atendimento</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Segunda à Sexta:</span>
                    <span className="text-muted-foreground">8h às 18h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábado:</span>
                    <span className="text-muted-foreground">9h às 14h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingo:</span>
                    <span className="text-muted-foreground">Fechado</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-secondary/10 rounded-lg">
                  <p className="text-sm text-secondary font-medium">
                    💡 Nossa IA funciona 24/7, mas o suporte humano segue estes horários
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-full">
          <h2 className="heading-section mb-8">Nossa Localização</h2>
          <div className="card-elegant">
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-2">Uberlândia, MG</h3>
                <p className="text-muted-foreground">
                  Atendemos presencialmente em Uberlândia e online em todo o Brasil
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;