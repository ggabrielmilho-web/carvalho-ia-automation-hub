import { Bot, Target, Users, Calendar } from 'lucide-react';

const Sobre = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-hero text-primary-foreground">
        <div className="container-full">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-hero mb-6 text-white">Sobre a Carvalho IA</h1>
            <p className="text-lead text-white/90">
              Inteligência que trabalha para você
            </p>
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="section-padding">
        <div className="container-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Nossa Missão</h2>
              <div className="space-y-4 text-lg leading-relaxed">
                <p>
                  Na <strong>Carvalho IA</strong>, transformamos conversas em resultados. Somos especialistas em automação inteligente de atendimento, unindo tecnologia de ponta em Inteligência Artificial com integrações práticas que otimizam processos empresariais.
                </p>
                <p>
                  Oferecemos soluções plug-and-play que reduzem custos, aumentam eficiência e criam experiências únicas. Combinamos modelos de IA avançados, integrações Chatwoot, WhatsApp, API Evolution e Supabase, com monitoramento completo via Grafana e Prometheus.
                </p>
                <p className="font-medium text-primary">
                  Mais que tecnologia, entregamos parceria estratégica: cada agente é personalizado para a realidade do seu negócio.
                </p>
              </div>
            </div>
            <div className="flex justify-center">
              <img 
                src="/lovable-uploads/21c5c532-f947-43cf-9ec8-74ca0d44a649.png" 
                alt="Carvalho IA - Automação Inteligente" 
                className="w-80 h-80 object-contain filter drop-shadow-xl rounded-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-gradient-subtle">
        <div className="container-full">
          <h2 className="heading-section mb-16">Nossos Valores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Inovação</h3>
              <p className="text-muted-foreground">
                Utilizamos as mais avançadas tecnologias de IA para criar soluções que realmente funcionam
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Resultados</h3>
              <p className="text-muted-foreground">
                Focamos em entregas que impactam diretamente nos resultados e crescimento do seu negócio
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Parceria</h3>
              <p className="text-muted-foreground">
                Trabalhamos lado a lado com você, entendendo sua realidade e necessidades específicas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Gabriel */}
      <section className="section-padding">
        <div className="container-full">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-section mb-12">Sobre Gabriel Carvalho</h2>
            
            <div className="card-elegant">
              <div className="space-y-6 text-lg leading-relaxed">
                <p>
                  <strong>Gabriel Carvalho</strong> é fundador da Carvalho IA e especialista em automação com IA aplicada a negócios reais. Autodidata em IA aplicada, trabalha com múltiplas plataformas de inteligência artificial - Claude, GPT, Manus - e integra ferramentas como Chatwoot, n8n, Supabase, Evolution API e PostgreSQL para criar sistemas robustos e personalizados.
                </p>
                
                <p>
                  Utiliza Claude Code para desenvolvimento ágil e Claude para análises estratégicas, combinando diferentes IAs conforme a necessidade específica de cada projeto. Essa abordagem multi-IA garante sempre a melhor solução técnica para cada desafio.
                </p>
                
                <p>
                  Sua missão: tornar o poder da IA acessível, funcional e rentável para qualquer negócio. Mais que desenvolvedor, atua como parceiro de crescimento.
                </p>
                
                <blockquote className="border-l-4 border-secondary pl-6 italic text-xl text-primary font-medium">
                  "Tecnologia só faz sentido quando melhora a vida das pessoas e o resultado das empresas."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-full text-center">
          <h2 className="text-4xl font-bold mb-6">Pronto para conhecer nossa abordagem?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Agende uma conversa e descubra como podemos transformar seu atendimento
          </p>
          <a
            href="https://cal.com/gabriel-carvalho-ia/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hero inline-flex items-center gap-3"
          >
            <Calendar className="w-5 h-5" />
            Agendar Reunião
          </a>
        </div>
      </section>
    </div>
  );
};

export default Sobre;