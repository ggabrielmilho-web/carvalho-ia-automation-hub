import { CheckCircle, Star, Calendar, Bot, BarChart3, Headphones } from 'lucide-react';

const Servicos = () => {
  const plans = [
    {
      name: "LITE",
      price: "R$ 497",
      period: "/mês",
      setup: "R$ 1.500 setup",
      description: "Automação básica + FAQ inteligente",
      features: [
        "Automação básica + FAQ inteligente",
        "Qualificação automática de leads",
        "Integração WhatsApp Business",
        "Respostas automáticas personalizadas",
        "Relatórios básicos de conversação",
        "Suporte por email"
      ],
      limitations: [
        "Sem painel visual",
        "Configuração limitada"
      ],
      ideal: "Pequenos negócios iniciando automação",
      icon: Bot,
    },
    {
      name: "PRO",
      price: "R$ 1.497", 
      period: "/mês",
      setup: "R$ 4.500 setup",
      description: "Painel Chatwoot completo",
      features: [
        "Painel Chatwoot completo",
        "Transferência automática inteligente",
        "VPS próprio + dashboard personalizado",
        "Múltiplos fluxos de conversação",
        "Integrações avançadas (CRM básico)",
        "Relatórios detalhados e analytics",
        "Suporte prioritário"
      ],
      ideal: "Empresas em crescimento",
      popular: true,
      icon: BarChart3,
    },
    {
      name: "ENTERPRISE",
      price: "R$ 2.997",
      period: "/mês", 
      setup: "R$ 8.500 setup",
      description: "Multi-setor + integrações CRM/ERP",
      features: [
        "Multi-setor + integrações CRM/ERP completas",
        "Dashboards avançados com BI",
        "Suporte 24h dedicado",
        "Configurações personalizadas ilimitadas",
        "Integrações customizadas",
        "Treinamento da equipe incluso",
        "SLA garantido",
        "Consultoria estratégica mensal"
      ],
      ideal: "Grandes operações",
      icon: Headphones,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-full text-center">
          <h1 className="heading-hero mb-6 text-white">Nossos Serviços</h1>
          <p className="text-lead max-w-3xl mx-auto text-white/90">
            Soluções de automação inteligente desenvolvidas para diferentes necessidades e tamanhos de negócio
          </p>
        </div>
      </section>

      {/* Plans Section */}
      <section className="section-padding">
        <div className="container-full">
          <div className="text-center mb-16">
            <h2 className="heading-section">Escolha Seu Plano</h2>
            <p className="text-lead max-w-2xl mx-auto">
              Cada plano foi desenvolvido para atender necessidades específicas, com tecnologia de ponta e suporte especializado
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className={`card-elegant relative ${plan.popular ? 'ring-2 ring-secondary transform scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-medium flex items-center gap-2">
                    <Star className="w-4 h-4" />
                    MAIS POPULAR
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                  <div className="text-4xl font-bold text-secondary mb-1">
                    {plan.price}
                    <span className="text-lg text-muted-foreground font-normal">{plan.period}</span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">+ {plan.setup}</div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>
                
                <div className="mb-8">
                  <h4 className="font-semibold text-primary mb-4">Inclui:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.limitations && (
                    <div className="mt-6">
                      <h4 className="font-semibold text-muted-foreground mb-3">Limitações:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-xs mt-1">•</span>
                            {limitation}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                
                <div className="mb-8">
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
                  Agendar Demo
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-full">
          <h2 className="heading-section mb-16">O que está incluído</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-background rounded-xl shadow-soft">
              <thead>
                <tr className="bg-gradient-hero text-primary-foreground">
                  <th className="text-left p-6 rounded-tl-xl">Recursos</th>
                  <th className="text-center p-6">LITE</th>
                  <th className="text-center p-6">PRO</th>
                  <th className="text-center p-6 rounded-tr-xl">ENTERPRISE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-6 font-medium">Automação WhatsApp</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Painel Chatwoot</td>
                  <td className="p-6 text-center text-muted-foreground">-</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">VPS Dedicado</td>
                  <td className="p-6 text-center text-muted-foreground">-</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Integrações CRM/ERP</td>
                  <td className="p-6 text-center text-muted-foreground">-</td>
                  <td className="p-6 text-center text-sm">Básico</td>
                  <td className="p-6 text-center text-sm">Completo</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">Suporte 24h</td>
                  <td className="p-6 text-center text-muted-foreground">Email</td>
                  <td className="p-6 text-center text-sm">Prioritário</td>
                  <td className="p-6 text-center"><CheckCircle className="w-5 h-5 text-secondary mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-full text-center">
          <h2 className="text-4xl font-bold mb-6">Não sabe qual plano escolher?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Agende uma demonstração gratuita e descubra qual solução é perfeita para seu negócio
          </p>
          <a
            href="https://cal.com/gabriel-carvalho-ia/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero inline-flex items-center gap-3"
          >
            <Calendar className="w-5 h-5" />
            Agendar Demonstração Gratuita
          </a>
        </div>
      </section>
    </div>
  );
};

export default Servicos;