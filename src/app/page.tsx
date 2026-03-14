
"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Crown, Gem } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Particle {
  width: string;
  height: string;
  top: string;
  left: string;
}

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-perfume');
  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-montalcino');
  const collectionImg = PlaceHolderImages.find(img => img.id === 'perfume-collection');
  const invitationImg = PlaceHolderImages.find(img => img.id === 'invitation-envelope');

  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 40 }).map(() => ({
      width: (Math.random() * 2 + 1) + 'px',
      height: (Math.random() * 2 + 1) + 'px',
      top: (Math.random() * 100) + '%',
      left: (Math.random() * 100) + '%',
    }));
    setParticles(generatedParticles);
  }, []);

  // Ref para a seção de animação do convite (Scroll Pinning)
  const invitationSectionRef = useRef<HTMLElement>(null);
  
  // Captura o progresso do scroll na seção (Pinning de 250vh)
  const { scrollYProgress } = useScroll({
    target: invitationSectionRef,
    offset: ["start start", "end end"]
  });

  // Transformações para o Envelope (Zoom scrubbing)
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 15]);
  const opacity = useTransform(scrollYProgress, [0.7, 0.9], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.7, 0.9], ["blur(0px)", "blur(20px)"]);
  
  // Transição de fundo: Começa no Verde Floresta do Hero, vai para Preto e termina em Branco
  const sectionBg = useTransform(
    scrollYProgress, 
    [0, 0.2, 0.8, 0.95], 
    ["#3d5941", "#000000", "#000000", "#FFFFFF"]
  );

  const handleScrollToInvitation = () => {
    invitationSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen text-off-white selection:bg-aged-gold selection:text-forest-green overflow-x-hidden bg-forest-green">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-between py-16 md:py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
          {heroImg && (
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover"
              priority
              data-ai-hint="luxury perfume"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-forest-green via-transparent to-forest-green"></div>
        </div>

        <div className="relative z-10 w-full flex flex-col items-center justify-center max-w-5xl mx-auto text-center">
          {logoImg && (
            <div className="relative w-40 h-40 md:w-64 md:h-64 mb-12 animate-fade-in-up">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          )}

          <div className="flex flex-col items-center max-w-4xl">
            <h1 className="animate-fade-in-up animate-delay-1 font-headline text-4xl sm:text-5xl md:text-[5.5rem] font-light mb-10 leading-[1.1] tracking-tight text-off-white px-4">
              Não use apenas um perfume. <br />
              <span className="italic font-normal">Deixe uma marca.</span>
            </h1>
            
            <p className="animate-fade-in-up animate-delay-2 text-[10px] md:text-[11px] text-off-white/50 uppercase tracking-[4px] md:tracking-[8px] mb-14 max-w-2xl px-4 font-medium">
              CURADORIA EXCLUSIVA DE ALTA PERFUMARIA MUNDIAL
            </p>
            
            <div className="animate-fade-in-up animate-delay-3 pb-8">
              <div className="relative inline-flex items-center group">
                <div className="absolute -left-10 md:-left-14 z-10 w-20 h-20 md:w-28 md:h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
                  <Image
                    src="https://files.catbox.moe/594962.png"
                    alt="Selo de Cera"
                    fill
                    className="object-contain"
                  />
                </div>
                <Button 
                  onClick={handleScrollToInvitation}
                  size="lg" 
                  className="relative h-18 md:h-22 pl-14 md:pl-18 pr-12 md:pr-16 bg-aged-gold hover:bg-[#b89a5e] text-forest-green sharp-button font-playfair italic text-xl md:text-2xl transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.3)] border border-aged-gold/20"
                >
                  Solicitar meu Convite
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 02 - Convite Aristocrata com Scroll Pinning & Zoom Scrubbing */}
      <section 
        ref={invitationSectionRef}
        className="relative h-[250vh] z-30"
      >
        <motion.div 
          style={{ backgroundColor: sectionBg }}
          className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        >
          
          {/* Headline Estática no Topo */}
          <div className="text-center z-20 pointer-events-none absolute top-[15%] md:top-[18%] px-6 w-full">
            <h2 className="font-headline text-sm md:text-lg font-light text-[#F5F5F0] uppercase tracking-[8px] md:tracking-[12px] mb-3">
              CONVITE: SEJA UM ARISTOCRATA
            </h2>
            <p className="text-[8px] md:text-[10px] text-[#F5F5F0]/50 font-light tracking-[4px] md:tracking-[6px] uppercase">
              Um convite reservado para poucos
            </p>
          </div>

          {/* Envelope com Zoom */}
          <motion.div 
            style={{ scale, opacity, filter: blur }}
            className="relative w-full max-w-3xl z-10 origin-center flex items-center justify-center overflow-visible translate-y-[25vh] px-8"
          >
            {invitationImg && (
              <Image
                src={invitationImg.imageUrl}
                alt="Convite Aristocrata Montalcino"
                width={1200}
                height={857}
                className="w-full h-auto max-h-[50vh] md:max-h-[60vh] object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
                priority
                data-ai-hint="luxury invitation"
              />
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Seção 03 - Oferta - Estilo White & Gold */}
      <section className="relative bg-white py-24 md:py-48 px-6 flex flex-col items-center justify-center text-center overflow-hidden z-40">
        <div className="max-w-4xl w-full flex flex-col items-center">
          {logoImg && (
            <div className="relative w-32 h-16 md:w-48 md:h-24 mb-12">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Logo"
                fill
                className="object-contain"
              />
            </div>
          )}

          <h2 className="font-headline text-aged-gold text-2xl md:text-4xl font-light tracking-[4px] md:tracking-[6px] uppercase mb-8 leading-tight max-w-3xl">
            A MAIOR SOCIEDADE DE ALTA PERFUMARIA DO BRASIL
          </h2>

          <p className="text-[10px] md:text-xs text-aged-gold/60 uppercase tracking-[3px] md:tracking-[4px] mb-8 italic max-w-lg font-medium">
            "Alguns terão essa assinatura na pele. A maioria só vai imaginar."
          </p>

          <div className="flex items-center justify-center gap-1 md:gap-2 mb-12 md:mb-20">
            <span className="text-aged-gold text-xl md:text-3xl font-bold self-start mt-4 md:mt-8 tracking-tighter">R$</span>
            <span className="text-5xl sm:text-7xl md:text-[10rem] font-black tracking-tighter leading-none uppercase text-aged-gold">INDEFINIDO</span>
          </div>

          <div className="relative inline-flex items-center group">
            <div className="absolute -left-10 md:-left-14 z-10 w-20 h-20 md:w-28 md:h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
               <Image
                src="https://files.catbox.moe/594962.png"
                alt="Selo de Cera"
                fill
                className="object-contain"
              />
            </div>
            <Button 
              className="relative h-18 md:h-22 pl-14 md:pl-18 pr-12 md:pr-16 bg-forest-green hover:bg-[#2a3a2f] text-off-white sharp-button font-playfair italic text-xl md:text-2xl tracking-[1px] transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
            >
              Aceitar Convite
            </Button>
          </div>

          <p className="mt-12 md:mt-16 font-headline text-aged-gold text-[10px] md:text-xs tracking-[6px] md:tracking-[10px] uppercase font-light opacity-50">
            ACESSO VITALÍCIO AO ACERVO
          </p>
        </div>
      </section>

      {/* Seção 04 - Card de Benefícios */}
      <section className="bg-white py-16 md:py-24 px-6 flex items-center justify-center relative z-40">
        <div className="max-w-3xl w-full">
          <div className="bg-white rounded-[32px] md:rounded-[40px] p-8 md:p-16 shadow-[0_0_60px_rgba(197,168,105,0.12)] border border-aged-gold/5 flex flex-col gap-8 md:gap-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-aged-gold/5 via-transparent to-aged-gold/5 pointer-events-none"></div>
            
            <div className="relative z-10 flex gap-4 md:gap-8 items-start">
              <div className="mt-1 flex-shrink-0">
                <Crown className="w-5 h-5 md:w-6 md:h-6 text-aged-gold" />
              </div>
              <p className="text-forest-green text-sm md:text-lg font-medium leading-relaxed text-left">
                Acesso vitalício imediato à maior curadoria de decants do país, com envios exclusivos e suporte direto da nossa equipe de perfumistas.
              </p>
            </div>

            <div className="relative z-10 flex gap-4 md:gap-8 items-start">
              <div className="mt-1 flex-shrink-0">
                <Gem className="w-5 h-5 md:w-6 md:h-6 text-aged-gold" />
              </div>
              <p className="text-forest-green text-sm md:text-lg font-medium leading-relaxed text-left">
                Enquanto a maioria consome o óbvio em prateleiras de shopping, aqui você domina fragrâncias raras, escalando seu repertório olfativo com clareza e autoridade real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 05 - Ruptura com a Perfumaria Comercial */}
      <section className="relative bg-black py-24 md:py-40 px-6 overflow-hidden flex flex-col items-center justify-center text-center z-40">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(197,168,105,0.15) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}>
        </div>
        
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {particles.map((p, i) => (
            <div 
              key={i} 
              className="absolute bg-white rounded-full opacity-20"
              style={{
                width: p.width,
                height: p.height,
                top: p.top,
                left: p.left,
                filter: 'blur(1px)'
              }}
            ></div>
          ))}
        </div>

        <div className="relative z-10 max-w-5xl w-full flex flex-col items-center">
          <h2 className="font-headline text-white text-2xl md:text-5xl font-bold tracking-tight mb-8 md:mb-12 max-w-4xl leading-tight">
            A Montalcino nasceu para romper com o óbvio que virou a perfumaria comercial.
          </h2>

          <div className="flex flex-col gap-6 md:gap-8 text-white/70 text-sm md:text-xl font-light leading-relaxed max-w-3xl">
            <p>
              Fragrâncias genéricas. Marketing de shopping. E uma multidão que usa o mesmo cheiro sem nunca expressar sua verdadeira identidade.
            </p>
            <p>
              Enquanto isso, nós criamos o oposto. Uma curadoria implacável focada em exclusividade e raridade. Onde só entra quem busca assinar sua presença com autoridade real.
            </p>
            <p>
              Aqui além do acesso ao acervo, você recebe o <span className="text-white font-medium italic">Método de Escalonamento Olfativo</span>. Com ele, você vai descobrir notas que dominam ambientes e como criar camadas de fragrâncias que te tornam inesquecível.
            </p>
            <p className="text-white font-medium mt-4">
              Entrando na Society você tem acesso total para testar por 7 dias.
            </p>
          </div>
        </div>
      </section>

      {/* Seção 06 - Requisição de Entrada */}
      <section className="relative bg-black py-24 md:py-40 px-6 overflow-hidden flex flex-col items-center justify-center text-center z-40">
        <div className="absolute inset-0 opacity-[0.02] md:opacity-[0.03] select-none pointer-events-none flex flex-wrap gap-8 md:gap-16 justify-center items-center rotate-[-12deg] scale-150">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="text-3xl md:text-5xl font-headline font-black whitespace-nowrap text-white tracking-widest">
              MONTALCINO SOCIETY
            </span>
          ))}
        </div>

        <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
          <div className="w-16 md:w-24 h-[2px] md:h-[3px] bg-aged-gold mb-10 md:mb-14 shadow-[0_0_20px_rgba(197,168,105,0.6)]"></div>

          <h2 className="font-headline text-white text-3xl md:text-7xl font-bold tracking-tight mb-8 md:mb-10">
            Requisição de Entrada
          </h2>

          <p className="text-white/60 text-sm md:text-2xl font-light leading-relaxed mb-12 md:mb-20 max-w-3xl">
            Você deve estar se perguntando: Por que o acesso é tão direto? Quem busca a Montalcino Society não hesita diante do extraordinário. Não precisamos de filtros quando a própria essência separa quem está pronto de quem ainda não despertou.
          </p>

          <div className="relative inline-flex items-center group">
            <div className="absolute -left-10 md:-left-14 z-10 w-20 h-20 md:w-28 md:h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
               <Image
                src="https://files.catbox.moe/594962.png"
                alt="Selo de Cera"
                fill
                className="object-contain"
              />
            </div>
            <Button 
              className="relative h-16 md:h-20 pl-12 md:pl-16 pr-10 md:pr-14 bg-white hover:bg-off-white text-black sharp-button font-playfair italic text-lg md:text-2xl transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              Aceitar Convite
            </Button>
          </div>
        </div>
      </section>

      {/* Seção 07 - Garantia e Decisão Final */}
      <section className="bg-black py-24 md:py-32 px-6 flex flex-col items-center justify-center overflow-hidden z-40">
        <div className="max-w-4xl w-full flex flex-col items-center">
          
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 mb-24 md:mb-32 w-full justify-center">
            <div className="relative w-40 h-40 md:w-56 md:h-56 flex items-center justify-center">
              <div className="absolute inset-0 border-[1px] border-aged-gold/30 rounded-full animate-pulse"></div>
              <div className="absolute inset-3 border-[1px] border-aged-gold/20 rounded-full rotate-45"></div>
              <div className="relative z-10 flex flex-col items-center justify-center bg-forest-green/20 backdrop-blur-sm w-full h-full rounded-full border border-aged-gold/40 shadow-[0_0_40px_rgba(197,168,105,0.1)]">
                <span className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">7</span>
                <span className="text-[10px] md:text-sm font-headline font-light text-aged-gold tracking-[3px] md:tracking-[4px] uppercase mt-2">Dias</span>
              </div>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-aged-gold rounded-full shadow-[0_0_10px_rgba(197,168,105,1)]"></div>
            </div>

            <div className="text-center md:text-left max-w-md">
              <h3 className="font-headline text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                E sim: Você tem 7 dias de garantia incondicional.
              </h3>
              <p className="text-white/40 text-xs md:text-base font-light tracking-wide leading-relaxed">
                Se entrar e achar que não é para você, o reembolso é total. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>

          <div className="relative w-full p-[1px] rounded-[24px] md:rounded-[32px] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-aged-gold/30 via-transparent to-aged-gold/30"></div>
            
            <div className="relative bg-[#050505] rounded-[23px] md:rounded-[31px] p-8 md:p-20 flex flex-col items-center text-center">
              <h4 className="font-headline text-xl md:text-4xl md:text-5xl font-black text-white mb-8 md:mb-10 tracking-tight leading-tight uppercase">
                VOCÊ CHEGOU ATÉ AQUI. <br />
                <span className="text-aged-gold">AGORA TEM DUAS ESCOLHAS.</span>
              </h4>

              <div className="w-12 md:w-16 h-[1px] bg-aged-gold/30 mb-8 md:mb-10"></div>

              <p className="text-white/60 text-sm md:text-xl font-light leading-relaxed mb-4 md:mb-6 max-w-2xl px-4">
                Fechar essa página e voltar para o feed de promessas fáceis e perfumes genéricos.
              </p>
              
              <p className="text-white font-medium text-base md:text-2xl leading-relaxed mb-12 md:mb-16 max-w-2xl italic font-playfair px-4">
                Ou entrar na única sociedade que realmente transforma sua presença e seu repertório olfativo.
              </p>

              <div className="relative inline-flex items-center group">
                <div className="absolute -left-10 md:-left-14 z-10 w-20 h-20 md:w-28 md:h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
                   <Image
                    src="https://files.catbox.moe/594962.png"
                    alt="Selo de Cera"
                    fill
                    className="object-contain"
                  />
                </div>
                <Button 
                  className="relative h-16 md:h-20 pl-12 md:pl-16 pr-10 md:pr-14 bg-white hover:bg-off-white text-black sharp-button font-playfair italic text-lg md:text-2xl transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                >
                  Aceitar Convite
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-24 px-6 border-t border-white/5 bg-forest-green flex flex-col items-center z-40">
        <div className="max-w-6xl w-full flex flex-col items-center gap-8 md:gap-12">
          {logoImg && (
            <div className="relative w-24 h-24 md:w-32 md:h-32">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain opacity-60"
              />
            </div>
          )}
          
          <nav className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-[8px] md:text-[10px] uppercase tracking-[2px] md:tracking-[3px] text-off-white/40 font-bold">
            <a href="#" className="hover:text-aged-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Contato</a>
          </nav>

          <p className="text-[7px] md:text-[9px] uppercase tracking-[1px] md:tracking-[2px] text-off-white/20 text-center">
            © 2024 MONTALCINO SOCIETY. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>
      </footer>
    </div>
  );
}
