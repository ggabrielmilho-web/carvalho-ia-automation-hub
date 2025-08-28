import { Link } from 'react-router-dom';
import { Instagram, Mail, Calendar, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-full py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src="/lovable-uploads/5b3520ce-3fcb-49f7-9ccf-537a335b15fa.png" 
                alt="Carvalho IA" 
                className="h-8 w-auto object-contain"
              />
              <span className="ml-3 text-lg font-bold">Carvalho IA</span>
            </div>
            <p className="text-sm opacity-90">
              Inteligência que trabalha para você
            </p>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Uberlândia, MG</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Home</Link></li>
              <li><Link to="/sobre" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Sobre</Link></li>
              <li><Link to="/servicos" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Serviços</Link></li>
              <li><Link to="/cases" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Cases</Link></li>
              <li><Link to="/contato" className="text-sm opacity-90 hover:opacity-100 transition-opacity">Contato</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-sm opacity-90">
              <li>Automação com IA</li>
              <li>Chatbots Inteligentes</li>
              <li>Integração WhatsApp</li>
              <li>Dashboards Avançados</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <a 
                href="mailto:contratocarvalhoia@gmail.com"
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                contratocarvalhoia@gmail.com
              </a>
              <a 
                href="https://instagram.com/iacarvalhoia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 transition-opacity"
              >
                <Instagram className="w-4 h-4" />
                @iacarvalhoia
              </a>
              <a
                href="https://cal.com/gabriel-carvalho-ia/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm opacity-90 hover:opacity-100 transition-opacity"
              >
                <Calendar className="w-4 h-4" />
                Agendar Reunião
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-light/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-75">
            © 2025 Carvalho IA. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;