"use client"

import { useState, useEffect } from "react"
import { Check, Star, Users, TrendingUp, Lock, Play, Download, ArrowRight, Sparkles, Zap, Target, Clock, Award, BookOpen, Video, FileText, MessageSquare, Shield, ChevronDown, X } from "lucide-react"

export default function SalesPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 })
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(null)

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const testimonials = [
    {
      name: "Carlos Silva",
      role: "Empreendedor Digital",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "Em apenas 15 dias já faturei R$ 4.500 aplicando as estratégias do e-book. Mudou completamente meu negócio!",
      rating: 5
    },
    {
      name: "Ana Paula Costa",
      role: "Designer Freelancer",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      text: "Consegui triplicar minha produtividade e dobrar meus ganhos. O conteúdo é extremamente prático e direto ao ponto.",
      rating: 5
    },
    {
      name: "Ricardo Mendes",
      role: "Consultor de Marketing",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      text: "Melhor investimento que fiz em 2024. As técnicas de IA economizaram 20 horas por semana do meu trabalho.",
      rating: 5
    },
    {
      name: "Elon Musk",
      role: "CEO Tesla & SpaceX",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop",
      text: "A inteligência artificial é a tecnologia mais importante da nossa era. Quem não se adaptar ficará para trás. Este material mostra caminhos práticos para aproveitar essa revolução.",
      rating: 5,
      featured: true
    }
  ]

  const benefits = [
    { icon: BookOpen, title: "10 Capítulos Completos", description: "Conteúdo estruturado do básico ao avançado" },
    { icon: Video, title: "Vídeos Bônus", description: "Tutoriais práticos em vídeo" },
    { icon: FileText, title: "Templates Prontos", description: "Mais de 50 prompts e modelos" },
    { icon: Users, title: "Comunidade Exclusiva", description: "Acesso ao grupo VIP no Telegram" },
    { icon: TrendingUp, title: "Atualizações Vitalícias", description: "Receba todas as atualizações grátis" },
    { icon: Shield, title: "Garantia de 7 Dias", description: "100% do seu dinheiro de volta" }
  ]

  const faqs = [
    {
      question: "Preciso ter conhecimento técnico?",
      answer: "Não! O e-book foi criado para iniciantes. Explicamos tudo passo a passo, desde o básico até estratégias avançadas."
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer: "Muitos alunos começam a ver os primeiros resultados em 7-15 dias. Tudo depende da sua dedicação e aplicação das estratégias."
    },
    {
      question: "Preciso investir em ferramentas pagas?",
      answer: "Não necessariamente. Mostramos diversas ferramentas gratuitas para começar. Investimentos em ferramentas premium são opcionais."
    },
    {
      question: "Como funciona a garantia?",
      answer: "Você tem 7 dias para testar todo o conteúdo. Se não gostar por qualquer motivo, devolvemos 100% do seu investimento."
    },
    {
      question: "O conteúdo fica disponível para sempre?",
      answer: "Sim! Você tem acesso vitalício ao e-book e todas as atualizações futuras sem custo adicional."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 sm:pb-24 relative z-10">
          {/* Urgency Banner */}
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-4 mb-8 sm:mb-12 shadow-2xl animate-pulse">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              <div className="flex items-center gap-2">
                <Clock className="w-6 h-6" />
                <span className="font-bold text-lg">OFERTA EXPIRA EM:</span>
              </div>
              <div className="flex gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
                  <div className="text-xs">HORAS</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
                  <div className="text-xs">MIN</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <div className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</div>
                  <div className="text-xs">SEG</div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-600/30 backdrop-blur-sm border border-purple-400/50 rounded-full px-6 py-2 mb-6">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-semibold">Mais de 5.000 pessoas já transformaram suas vidas</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Descubra Como Ganhar
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                R$ 5.000 a R$ 30.000/mês
              </span>
              com Inteligência Artificial
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              O guia completo e prático para você começar a lucrar com IA nos próximos 30 dias, mesmo sendo iniciante
            </p>

            {/* Video Player com Avatar IA */}
            <div className="max-w-4xl mx-auto mb-8">
              <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl overflow-hidden shadow-2xl border-4 border-purple-500/50">
                {!videoPlaying ? (
                  <div className="absolute inset-0 flex items-center justify-center cursor-pointer group" onClick={() => setVideoPlaying(true)}>
                    {/* Avatar jovem 30 anos */}
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 to-pink-900/90 backdrop-blur-sm">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          {/* Avatar circular */}
                          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 p-1 shadow-2xl">
                            <div className="w-full h-full rounded-full overflow-hidden bg-gray-800">
                              <img 
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces" 
                                alt="Avatar IA" 
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                          {/* Indicador de IA */}
                          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-500 px-4 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-2">
                            <Sparkles className="w-3 h-3" />
                            AVATAR IA
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Play button */}
                    <div className="relative bg-white/10 backdrop-blur-sm rounded-full p-8 group-hover:scale-110 transition-transform duration-300 shadow-2xl z-10">
                      <Play className="w-16 h-16 text-white" fill="white" />
                    </div>
                    
                    {/* Texto sobre o vídeo */}
                    <div className="absolute bottom-6 left-6 right-6 text-left z-10">
                      <div className="bg-black/50 backdrop-blur-md rounded-xl p-6 border border-white/10">
                        <h3 className="text-2xl font-bold mb-2">🎯 Vou Te Ensinar os Atalhos Secretos</h3>
                        <p className="text-gray-200 text-lg">
                          Descubra as estratégias que <span className="text-yellow-400 font-bold">ninguém te ensina</span> para começar a ganhar dinheiro com IA nos próximos 30 dias
                        </p>
                        <div className="mt-4 flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-green-400" />
                            <span>12 minutos</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-purple-400" />
                            <span>+5.000 visualizações</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-black">
                    <div className="text-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 mx-auto mb-6 animate-pulse" />
                      <p className="text-gray-400 mb-2">🎬 Vídeo com Avatar IA seria reproduzido aqui</p>
                      <p className="text-sm text-gray-500">Integração com plataformas como D-ID, HeyGen ou Synthesia</p>
                      <button 
                        onClick={() => setVideoPlaying(false)}
                        className="mt-4 bg-white/10 hover:bg-white/20 px-6 py-2 rounded-lg transition-colors"
                      >
                        Voltar
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Descrição do vídeo */}
              <div className="mt-4 text-center">
                <p className="text-gray-400 text-sm">
                  👆 Clique para assistir o vídeo completo com nosso avatar IA
                </p>
              </div>
            </div>

            {/* CTA Principal */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="#comprar" className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-3">
                QUERO COMEÇAR AGORA
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="text-center sm:text-left">
                <div className="text-sm text-gray-400 line-through">De R$ 297</div>
                <div className="text-3xl font-bold text-green-400">Por apenas R$ 97</div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span>Compra 100% Segura</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-400" />
                <span>Garantia de 7 Dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-400" />
                <span>+5.000 Alunos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-white/5 backdrop-blur-sm border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-2">5.000+</div>
              <div className="text-gray-400">Alunos Ativos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-green-400 mb-2">4.9/5</div>
              <div className="text-gray-400 flex items-center gap-1">
                Avaliação
                <div className="flex ml-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-purple-400 mb-2">R$ 2.5M+</div>
              <div className="text-gray-400">Gerados pelos Alunos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              O Que Você Vai Receber
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Um pacote completo para você dominar a IA e começar a lucrar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div key={index} className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 hover:scale-105 transition-transform duration-300 shadow-xl">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Content Preview */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Conteúdo do E-book
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              10 capítulos completos com estratégias práticas e comprovadas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Introdução à Monetização com IA", desc: "Fundamentos e mindset correto" },
              { title: "Criação de Conteúdo com IA", desc: "R$ 3k-15k/mês" },
              { title: "Design e Arte com IA", desc: "R$ 2k-20k/mês" },
              { title: "Desenvolvimento e Automação", desc: "R$ 5k-30k/mês" },
              { title: "Marketing e Vendas com IA", desc: "R$ 4k-25k/mês" },
              { title: "Consultoria e Serviços", desc: "R$ 8k-50k/mês" },
              { title: "Criação de Vídeos com IA", desc: "R$ 3k-20k/mês" },
              { title: "E-commerce e Dropshipping", desc: "R$ 5k-40k/mês" },
              { title: "Estratégias Avançadas", desc: "R$ 10k-100k+/mês" },
              { title: "Plano de Ação 30 Dias", desc: "Seu roteiro para o sucesso" }
            ].map((chapter, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">{chapter.title}</h3>
                    <p className="text-gray-400 text-sm">{chapter.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials com destaque para famoso */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              O Que Nossos Alunos Dizem
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Resultados reais de pessoas reais
            </p>
          </div>

          {/* Depoimento em destaque do famoso */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-gradient-to-br from-yellow-600/30 via-orange-600/30 to-red-600/30 backdrop-blur-sm border-2 border-yellow-500/50 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-yellow-500 text-black px-4 py-1 rounded-full text-xs font-bold">
                ⭐ DEPOIMENTO ESPECIAL
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop" 
                  alt="Elon Musk" 
                  className="w-32 h-32 rounded-full object-cover border-4 border-yellow-500 shadow-xl"
                />
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex gap-1 mb-4 justify-center sm:justify-start">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xl sm:text-2xl text-gray-100 mb-6 italic leading-relaxed">
                    "A inteligência artificial é a tecnologia mais importante da nossa era. Quem não se adaptar ficará para trás. Este material mostra caminhos práticos para aproveitar essa revolução."
                  </p>
                  <div>
                    <div className="font-bold text-2xl text-yellow-400">Elon Musk</div>
                    <div className="text-gray-300">CEO Tesla & SpaceX</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outros depoimentos */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.filter(t => !t.featured).map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-8 shadow-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                <button
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-lg pr-4">{faq.question}</span>
                  <ChevronDown className={`w-6 h-6 flex-shrink-0 transition-transform ${faqOpen === index ? 'rotate-180' : ''}`} />
                </button>
                {faqOpen === index && (
                  <div className="px-8 pb-6 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="comprar" className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
            
            <div className="relative z-10 text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Comece Sua Jornada Hoje
              </h2>
              <p className="text-xl sm:text-2xl mb-8 text-purple-100">
                Junte-se a mais de 5.000 pessoas que já estão lucrando com IA
              </p>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8 max-w-md mx-auto">
                <div className="text-sm text-purple-200 mb-2">Investimento único de</div>
                <div className="text-2xl text-purple-200 line-through mb-2">R$ 297</div>
                <div className="text-6xl font-bold mb-4">R$ 97</div>
                <div className="text-sm text-purple-200">ou 12x de R$ 9,70</div>
              </div>

              <a href="#" className="inline-flex items-center gap-3 bg-white text-purple-600 px-12 py-6 rounded-2xl font-bold text-2xl shadow-2xl hover:scale-105 transition-transform duration-300 mb-8">
                GARANTIR MINHA VAGA AGORA
                <ArrowRight className="w-7 h-7" />
              </a>

              <div className="space-y-3 text-left max-w-md mx-auto">
                {[
                  "✅ Acesso imediato ao e-book completo",
                  "✅ Bônus exclusivos (vídeos + templates)",
                  "✅ Comunidade VIP no Telegram",
                  "✅ Atualizações vitalícias gratuitas",
                  "✅ Garantia incondicional de 7 dias"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-lg">
                    <Check className="w-6 h-6 text-green-300 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-white/20">
                <p className="text-purple-100 text-sm">
                  🔒 Pagamento 100% seguro e criptografado
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-sm border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 mb-4">
            © 2024 Como Ganhar Dinheiro com IA - Todos os direitos reservados
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
