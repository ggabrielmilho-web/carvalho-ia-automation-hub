import { ArrowRight, Bot, TrendingUp, Clock, CheckCircle, Users, Award } from 'lucide-react';

const Index = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Redução de Custos",
      description: "Automatize até 80% do atendimento e reduza custos operacionais",
    },
    {
      icon: Clock,
      title: "Aumento de Vendas", 
      description: "Qualificação 24/7 sem perder leads, conversão contínua",
    },
    {
      icon: Bot,
      title: "Liberdade Total",
      description: "Foque no que importa, IA cuida do atendimento automaticamente",
    },
  ];

  const cases = [
    {
      title: "Confecção de Roupas",
      result: "+50% em vendas",
      description: "Funil automatizado de 8 etapas aumentou conversão significativamente",
    },
    {
      title: "Studio de Unhas",
      result: "Negócio sustentável",
      description: "Sistema completo de agendamento + IA garantiu crescimento contínuo",
    },
  ];

  const plans = [
    {
      name: "LITE",
      price: "R$ 497",
      setup: "R$ 1.500",
      features: ["Automação básica + FAQ inteligente", "Qualificação automática de leads", "Sem painel visual"],
      ideal: "Pequenos negócios iniciando automação",
    },
    {
      name: "PRO",
      price: "R$ 1.497",
      setup: "R$ 4.500",
      features: ["Painel Chatwoot completo", "Transferência automática inteligente", "VPS próprio + dashboard"],
      ideal: "Empresas em crescimento",
      popular: true,
    },
    {
      name: "ENTERPRISE",
      price: "R$ 2.997", 
      setup: "R$ 8.500",
      features: ["Multi-setor + integrações CRM/ERP", "Dashboards avançados", "Suporte 24h dedicado"],
      ideal: "Grandes operações",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Transforme conversas em <span className="text-secondary-light">resultados</span> com IA
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Automatização inteligente de atendimento que reduz custos, aumenta eficiência e escala seu negócio
              </p>
              <a
                href="https://cal.com/gabriel-carvalho-ia/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary-light transform hover:scale-105 transition-all duration-300 shadow-glow"
              >
                Agendar Demo Gratuita
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="flex justify-center slide-up">
              <img 
                src="/lovable-uploads/5b3520ce-3fcb-49f7-9ccf-537a335b15fa.png" 
                alt="Carvalho IA - Inteligência Artificial" 
                className="w-80 h-80 object-contain filter drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding">
        <div className="container-full">
          <div className="text-center mb-16">
            <h2 className="heading-section">Por que Carvalho IA?</h2>
            <p className="text-lead max-w-2xl mx-auto">
              Transforme seu atendimento com soluções inteligentes que realmente funcionam
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="card-feature">
                <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Section */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-full">
          <div className="text-center mb-16">
            <h2 className="heading-section">Resultados Reais dos Nossos Clientes</h2>
            <p className="text-lead max-w-2xl mx-auto">
              Veja como empresas estão transformando seus resultados com nossa IA
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {cases.map((case_, index) => (
              <div key={index} className="card-elegant">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-6 h-6 text-secondary" />
                  <h3 className="text-xl font-semibold text-primary">{case_.title}</h3>
                </div>
                <div className="text-2xl font-bold text-secondary mb-3">{case_.result}</div>
                <p className="text-muted-foreground">{case_.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="section-padding">
        <div className="container-full">
          <div className="text-center mb-16">
            <h2 className="heading-section">Escolha Sua Solução</h2>
            <p className="text-lead max-w-2xl mx-auto">
              Planos desenvolvidos para diferentes necessidades e tamanhos de negócio
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`card-elegant relative ${plan.popular ? 'ring-2 ring-secondary transform scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium">
                    ⭐ MAIS POPULAR
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-secondary mb-1">{plan.price}</div>
                  <div className="text-sm text-muted-foreground">+ {plan.setup} setup</div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mb-6">
                  <div className="text-sm font-medium text-primary mb-1">Ideal para:</div>
                  <div className="text-sm text-muted-foreground">{plan.ideal}</div>
                </div>
                
                <a
                  href="https://cal.com/gabriel-carvalho-ia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full text-center py-3 px-6 rounded-lg font-medium transition-all ${
                    plan.popular 
                      ? 'btn-hero' 
                      : 'btn-outline'
                  }`}
                >
                  Agendar Demonstração
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-full text-center">
          <h2 className="text-4xl font-bold mb-6">Pare de perder leads no WhatsApp</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Transforme seu atendimento hoje e veja sua solução funcionando em 15 minutos
          </p>
          <a
            href="https://cal.com/gabriel-carvalho-ia/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero inline-flex items-center gap-3"
          >
            Comece sua automação agora
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Index;