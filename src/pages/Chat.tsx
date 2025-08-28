import React, { useState, useRef, useEffect } from 'react';
import { Send, RotateCcw, Bot, User, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  hasError?: boolean;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'Olá! 👋 Sou da Carvalho IA!\n\nQual o maior gargalo no WhatsApp da sua empresa hoje?\nDemora pra responder? Perda de leads? Equipe sobrecarregada? 🚀',
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSessionId(`session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const showError = (message: string) => {
    setError(message);
    setTimeout(() => setError(''), 5000);
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5002/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          sessionId: sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        isUser: false,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Erro no chat:', error);
      
      let errorMsg = 'Ops! Ocorreu um problema técnico. 😅\n\nTente novamente ou entre em contato:\ncontratocarvalhoia@gmail.com';
      
      if (error instanceof Error && error.message.includes('Failed to fetch')) {
        errorMsg = 'Erro de conexão! Verifique se o backend está rodando em http://localhost:5002\n\nPara testar: abra o terminal e execute o servidor.';
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: errorMsg,
        isUser: false,
        timestamp: new Date(),
        hasError: true,
      };

      setMessages(prev => [...prev, errorMessage]);
      showError(error instanceof Error ? error.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = async () => {
    try {
      await fetch('http://localhost:5002/api/clear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      });
    } catch (error) {
      console.warn('Erro ao limpar no backend:', error);
    }

    setMessages([{
      id: '1',
      content: 'Olá! 👋 Sou da Carvalho IA!\n\nQual o maior gargalo no WhatsApp da sua empresa hoje?\nDemora pra responder? Perda de leads? Equipe sobrecarregada? 🚀',
      isUser: false,
      timestamp: new Date(),
    }]);
    setSessionId(`session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="section-padding bg-gradient-subtle min-h-screen">
      <div className="container-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Chat com IA SDR Carvalho
          </h1>
          <p className="text-lg text-muted-foreground">
            Converse com nossa inteligência artificial e descubra como podemos automatizar seu atendimento
          </p>
        </div>

        {/* Chat Container */}
        <Card className="shadow-xl">
          <CardHeader className="bg-accent border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-primary">IA SDR Carvalho</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {isLoading ? 'Digitando...' : 'Online 🟢'}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearChat}
                className="text-muted-foreground hover:text-primary"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reiniciar
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            {/* Messages */}
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-in fade-in-0 slide-in-from-bottom-2`}
                >
                  <div className={`flex items-start space-x-3 max-w-xs md:max-w-md lg:max-w-lg ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isUser 
                        ? 'bg-secondary' 
                        : message.hasError 
                          ? 'bg-red-500' 
                          : 'bg-gradient-to-r from-primary to-secondary'
                    }`}>
                      {message.isUser ? (
                        <User className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`px-4 py-3 rounded-2xl ${
                      message.isUser 
                        ? 'bg-secondary text-white' 
                        : message.hasError 
                          ? 'bg-red-50 border border-red-200 text-red-800' 
                          : 'bg-gray-100'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {message.content}
                      </p>
                      <div className={`text-xs mt-2 ${
                        message.isUser ? 'text-white/70' : 'text-muted-foreground'
                      }`}>
                        {formatTime(message.timestamp)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex justify-start animate-in fade-in-0">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <span className="text-sm text-muted-foreground ml-2">IA está pensando...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t p-6">
              <div className="flex space-x-3">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Digite sua mensagem..."
                  maxLength={500}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button
                  onClick={sendMessage}
                  disabled={isLoading || !inputMessage.trim()}
                  className="px-6"
                >
                  <Send className="w-5 h-5" />
                  <span className="hidden sm:inline ml-2">Enviar</span>
                </Button>
              </div>
              
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Pressione Enter para enviar</span>
                <span>{inputMessage.length}/500</span>
              </div>
              
              {/* Error Display */}
              {error && (
                <Alert className="mt-3 border-red-200 bg-red-50">
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="mt-8 text-center shadow-lg">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold text-primary mb-3">
              Gostou do que viu?
            </h3>
            <p className="text-muted-foreground mb-4">
              Agende uma demonstração personalizada e veja sua solução funcionando
            </p>
            <Button asChild className="btn-hero">
              <a
                href="https://cal.com/gabriel-carvalho-ia/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Agendar Demo Gratuita
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Chat;

