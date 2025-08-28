import { Award, TrendingUp, Calendar, ArrowRight } from 'lucide-react';

const Cases = () => {
  const cases = [
    {
      title: "Confecção de Roupas",
      industry: "Moda e Varejo",
      challenge: "Alto volume de dúvidas repetitivas sobre produtos, tamanhos e prazos de entrega. Equipe sobrecarregada e leads perdidos fora do horário comercial.",
      solution: "Implementação de funil automatizado de 8 etapas com qualificação inteligente de leads, FAQ automático e integração com sistema de estoque.",
      results: [
        "+50% aumento nas vendas",
        "80% redução em consultas manuais",
        "24/7 atendimento automatizado",
        "ROI de 300% em 3 meses"
      ],
      testimonial: "A automação da Carvalho IA revolucionou nosso atendimento. Agora vendemos mesmo quando estamos dormindo!",
      author: "Maria Silva, Proprietária"
    },
    {
      title: "Studio de Unhas",
      industry: "Beleza e Estética",
      challenge: "Dificuldades com agendamentos, confirmações e reagendamentos. Muitas faltas de clientes e agenda desorganizada.",
      solution: "Sistema completo de agendamento automatizado com IA, confirmações automáticas, lembretes e sistema de fila de espera inteligente.",
      results: [
        "Negócio 100% sustentável",
        "95% taxa de comparecimento",
        "Zero conflitos de agenda",
        "Crescimento de 40% na clientela"
      ],
      testimonial: "Antes eu passava horas organizando agenda. Agora a IA faz tudo e ainda aumentou minha clientela!",
      author: "Ana Costa, Nail Designer"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-full text-center">
          <h1 className="heading-hero mb-6 text-white">Cases de Sucesso</h1>
          <p className="text-lead max-w-3xl mx-auto text-white/90">
            Conheça empresas que transformaram seus resultados com nossa automação inteligente
          </p>
        </div>
      </section>

      {/* Cases Section */}
      <section className="section-padding">
        <div className="container-full">
          <div className="space-y-20">
            {cases.map((case_, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-start ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="card-elegant">
                    <div className="flex items-center gap-3 mb-6">
                      <Award className="w-8 h-8 text-secondary" />
                      <div>
                        <h2 className="text-2xl font-bold text-primary">{case_.title}</h2>
                        <p className="text-muted-foreground">{case_.industry}</p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-primary mb-2">Desafio:</h3>
                        <p className="text-muted-foreground">{case_.challenge}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-primary mb-2">Solução:</h3>
                        <p className="text-muted-foreground">{case_.solution}</p>
                      </div>

                      <div className="border-t pt-6">
                        <blockquote className="text-lg italic text-primary border-l-4 border-secondary pl-4">
                          "{case_.testimonial}"
                        </blockquote>
                        <cite className="text-sm text-muted-foreground mt-2 block">
                          — {case_.author}
                        </cite>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="card-elegant bg-gradient-subtle">
                    <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6" />
                      Resultados Alcançados
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {case_.results.map((result, idx) => (
                        <div key={idx} className="text-center p-4 bg-background rounded-lg border">
                          <div className="text-2xl font-bold text-secondary mb-1">
                            {result.includes('%') || result.includes('x') ? result.split(' ')[0] : '✓'}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {result.includes('%') || result.includes('x') 
                              ? result.substring(result.indexOf(' ') + 1)
                              : result
                            }
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-full">
          <h2 className="heading-section mb-16">Resultados Comprovados</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">95%</div>
              <div className="text-muted-foreground">Taxa de satisfação dos clientes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">80%</div>
              <div className="text-muted-foreground">Redução média em consultas manuais</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">24/7</div>
              <div className="text-muted-foreground">Atendimento automatizado</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">300%</div>
              <div className="text-muted-foreground">ROI médio em 3 meses</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-full text-center">
          <h2 className="text-4xl font-bold mb-6">Seu próximo case de sucesso pode estar aqui</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Vamos descobrir como nossa automação pode transformar seu negócio como fez com nossos clientes
          </p>
          <a
            href="https://cal.com/gabriel-carvalho-ia/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero inline-flex items-center gap-3"
          >
            <Calendar className="w-5 h-5" />
            Agendar Minha Demonstração
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Cases;