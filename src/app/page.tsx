
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, ShieldCheck, Truck, Crown, Gem, AlertCircle } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-perfume');
  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-montalcino');
  const collectionImg = PlaceHolderImages.find(img => img.id === 'perfume-collection');
  const invitationImg = PlaceHolderImages.find(img => img.id === 'invitation-envelope');

  // Ref para a seção de animação do convite (Scroll Pinning)
  const invitationSectionRef = useRef<HTMLElement>(null);
  
  // Captura o progresso do scroll na seção (Pinning de 250vh)
  const { scrollYProgress } = useScroll({
    target: invitationSectionRef,
    offset: ["start start", "end end"]
  });

  // Transformações para o Envelope (Zoom scrubbing)
  const scale = useTransform(scrollYProgress, [0, 0.9], [1, 20]);
  const opacity = useTransform(scrollYProgress, [0.8, 0.95], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.8, 1], ["blur(0px)", "blur(20px)"]);
  
  // Transição de fundo do preto para o branco
  const sectionBg = useTransform(scrollYProgress, [0.8, 0.98], ["#000000", "#FFFFFF"]);

  return (
    <div className="flex flex-col min-h-screen text-off-white selection:bg-aged-gold selection:text-forest-green overflow-x-hidden bg-forest-green">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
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
            <div className="relative w-16 h-16 mb-4 animate-fade-in-up">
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
            <h1 className="animate-fade-in-up animate-delay-1 font-headline text-4xl md:text-7xl font-light mb-6 leading-[1.1] tracking-tight text-off-white">
              Não use apenas um perfume. <br />
              <span className="italic font-normal">Deixe uma marca.</span>
            </h1>
            
            <p className="animate-fade-in-up animate-delay-2 text-[10px] md:text-xs text-off-white/60 uppercase tracking-[4px] mb-10 max-w-2xl">
              CURADORIA EXCLUSIVA DE ALTA PERFUMARIA MUNDIAL
            </p>
            
            <div className="animate-fade-in-up animate-delay-3">
              <Button 
                onClick={() => invitationSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                className="sharp-button gold-glow bg-aged-gold text-forest-green hover:bg-[#b89a5e] transition-all duration-300 h-16 px-14 text-sm font-bold uppercase tracking-[2px]"
              >
                [ SOLICITAR MEU CONVITE ]
              </Button>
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
          <div className="text-center z-20 pointer-events-none absolute top-[15%]">
            <h2 className="font-headline text-base md:text-lg font-light text-[#F5F5F0] uppercase tracking-[12px] mb-4">
              CONVITE: SEJA UM ARISTOCRATA
            </h2>
            <p className="text-[9px] md:text-[10px] text-[#F5F5F0]/50 font-light tracking-[6px] uppercase">
              Um convite reservado para poucos
            </p>
          </div>

          {/* Envelope com Zoom */}
          <motion.div 
            style={{ scale, opacity, filter: blur }}
            className="relative w-full max-w-3xl z-10 origin-center flex items-center justify-center overflow-visible translate-y-[15vh]"
          >
            {invitationImg && (
              <Image
                src={invitationImg.imageUrl}
                alt="Convite Aristocrata Montalcino"
                width={1200}
                height={857}
                className="w-auto h-auto max-h-[60vh] object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
                priority
                data-ai-hint="luxury invitation"
              />
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Seção 03 - Oferta - Estilo White & Gold */}
      <section className="relative bg-white py-32 md:py-48 px-6 flex flex-col items-center justify-center text-center overflow-hidden z-40">
        <div className="max-w-4xl w-full flex flex-col items-center">
          {logoImg && (
            <div className="relative w-32 h-16 mb-12">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Logo"
                fill
                className="object-contain"
              />
            </div>
          )}

          <h2 className="font-headline text-aged-gold text-2xl md:text-4xl font-light tracking-[6px] uppercase mb-6 leading-tight max-w-3xl">
            A MAIOR SOCIEDADE DE ALTA PERFUMARIA DO BRASIL
          </h2>

          <p className="text-[11px] md:text-xs text-aged-gold/60 uppercase tracking-[3px] mb-6 italic max-w-lg">
            "Alguns terão essa assinatura na pele. A maioria só vai imaginar."
          </p>

          <div className="flex items-center gap-2 mb-14">
            <span className="text-aged-gold text-2xl font-bold self-start mt-6 tracking-tighter">R$</span>
            <span className="text-aged-gold text-7xl md:text-[10rem] font-black tracking-tighter leading-none uppercase">INDEFINIDO</span>
          </div>

          <div className="relative inline-flex items-center group">
            <div className="absolute -left-14 z-10 w-28 h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
               <Image
                src="https://files.catbox.moe/594962.png"
                alt="Selo de Cera"
                fill
                className="object-contain"
              />
            </div>
            <Button 
              className="relative h-20 pl-16 pr-14 bg-forest-green hover:bg-[#2a3a2f] text-off-white sharp-button font-playfair italic text-2xl tracking-[1px] transition-all duration-300 shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
            >
              Aceitar Convite
            </Button>
          </div>

          <p className="mt-12 font-headline text-aged-gold text-[10px] md:text-xs tracking-[8px] uppercase font-light opacity-50">
            ACESSO VITALÍCIO AO ACERVO
          </p>
        </div>
      </section>

      {/* Seção 04 - Card de Benefícios (Estilo Referência Anexa) */}
      <section className="bg-white py-20 px-6 flex items-center justify-center">
        <div className="max-w-3xl w-full">
          <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-[0_0_80px_rgba(197,168,105,0.12)] border border-aged-gold/5 flex flex-col gap-10 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-aged-gold/5 via-transparent to-aged-gold/5 pointer-events-none"></div>
            
            <div className="relative z-10 flex gap-6 md:gap-8 items-start">
              <div className="mt-1">
                <Crown className="w-6 h-6 text-aged-gold" />
              </div>
              <p className="text-forest-green text-base md:text-lg font-medium leading-relaxed text-left">
                Acesso vitalício imediato à maior curadoria de decants do país, com envios exclusivos e suporte direto da nossa equipe de perfumistas.
              </p>
            </div>

            <div className="relative z-10 flex gap-6 md:gap-8 items-start">
              <div className="mt-1">
                <Gem className="w-6 h-6 text-aged-gold" />
              </div>
              <p className="text-forest-green text-base md:text-lg font-medium leading-relaxed text-left">
                Enquanto a maioria consome o óbvio em prateleiras de shopping, aqui você domina fragrâncias raras, escalando seu repertório olfativo com clareza e autoridade real.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 05 - Requisição de Entrada (Estilo Imagem Anexa) */}
      <section className="relative bg-black py-40 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
        {/* Watermark Background */}
        <div className="absolute inset-0 opacity-[0.03] select-none pointer-events-none flex flex-wrap gap-16 justify-center items-center rotate-[-12deg] scale-150">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="text-5xl font-headline font-black whitespace-nowrap text-white tracking-widest">
              MONTALCINO SOCIETY
            </span>
          ))}
        </div>

        <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
          {/* Top Divider Line (Aged Gold) */}
          <div className="w-24 h-[3px] bg-aged-gold mb-14 shadow-[0_0_20px_rgba(197,168,105,0.6)]"></div>

          <h2 className="font-headline text-white text-4xl md:text-7xl font-bold tracking-tight mb-10">
            Requisição de Entrada
          </h2>

          <p className="text-white/60 text-base md:text-2xl font-light leading-relaxed mb-20 max-w-3xl">
            Você deve estar se perguntando: Por que o acesso é tão direto? Quem busca a Montalcino Society não hesita diante do extraordinário. Não precisamos de filtros quando a própria essência separa quem está pronto de quem ainda não despertou.
          </p>

          <div className="relative inline-flex items-center group">
            <div className="absolute -left-14 z-10 w-28 h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
               <Image
                src="https://files.catbox.moe/594962.png"
                alt="Selo de Cera"
                fill
                className="object-contain"
              />
            </div>
            <Button 
              className="relative h-20 pl-16 pr-14 bg-white hover:bg-off-white text-black sharp-button font-playfair italic text-2xl transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              Aceitar Convite
            </Button>
          </div>
        </div>
      </section>

      {/* Seção 06 - Garantia e Decisão Final (Estilo Referência Anexa) */}
      <section className="bg-black py-32 px-6 flex flex-col items-center justify-center overflow-hidden">
        <div className="max-w-4xl w-full flex flex-col items-center">
          
          {/* Bloco de Garantia */}
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-32 w-full justify-center">
            {/* Badge de Garantia */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
              <div className="absolute inset-0 border-[1px] border-aged-gold/30 rounded-full animate-pulse"></div>
              <div className="absolute inset-4 border-[1px] border-aged-gold/20 rounded-full rotate-45"></div>
              <div className="relative z-10 flex flex-col items-center justify-center bg-forest-green/20 backdrop-blur-sm w-full h-full rounded-full border border-aged-gold/40 shadow-[0_0_40px_rgba(197,168,105,0.1)]">
                <span className="text-7xl md:text-8xl font-black text-white leading-none tracking-tighter">7</span>
                <span className="text-xs md:text-sm font-headline font-light text-aged-gold tracking-[4px] uppercase mt-2">Dias</span>
              </div>
              {/* Pontos Orbitais */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-aged-gold rounded-full shadow-[0_0_10px_rgba(197,168,105,1)]"></div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-aged-gold rounded-full opacity-50"></div>
            </div>

            {/* Texto de Garantia */}
            <div className="text-center md:text-left max-w-md">
              <h3 className="font-headline text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                E sim: Você tem 7 dias de garantia incondicional.
              </h3>
              <p className="text-white/40 text-sm md:text-base font-light tracking-wide leading-relaxed">
                Se entrar e achar que não é para você, o reembolso é total. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>

          {/* Bloco de Duas Escolhas */}
          <div className="relative w-full p-[1px] rounded-[32px] overflow-hidden group">
            {/* Gradiente de Borda (Glow) */}
            <div className="absolute inset-0 bg-gradient-to-br from-aged-gold/40 via-transparent to-aged-gold/40"></div>
            
            <div className="relative bg-[#050505] rounded-[31px] p-10 md:p-20 flex flex-col items-center text-center">
              <h4 className="font-headline text-2xl md:text-5xl font-black text-white mb-10 tracking-tight leading-tight uppercase">
                VOCÊ CHEGOU ATÉ AQUI. <br />
                <span className="text-aged-gold">AGORA TEM DUAS ESCOLHAS.</span>
              </h4>

              <div className="w-16 h-[1px] bg-aged-gold/30 mb-10"></div>

              <p className="text-white/60 text-base md:text-xl font-light leading-relaxed mb-6 max-w-2xl">
                Fechar essa página e voltar para o feed de promessas fáceis e perfumes genéricos.
              </p>
              
              <p className="text-white font-medium text-lg md:text-2xl leading-relaxed mb-16 max-w-2xl italic font-playfair">
                Ou entrar na única sociedade que realmente transforma sua presença e seu repertório olfativo.
              </p>

              <div className="relative inline-flex items-center group">
                <div className="absolute -left-14 z-10 w-28 h-28 transition-transform duration-500 group-hover:scale-110 drop-shadow-2xl pointer-events-none">
                   <Image
                    src="https://files.catbox.moe/594962.png"
                    alt="Selo de Cera"
                    fill
                    className="object-contain"
                  />
                </div>
                <Button 
                  className="relative h-20 pl-16 pr-14 bg-white hover:bg-off-white text-black sharp-button font-playfair italic text-2xl transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
                >
                  Aceitar Convite
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O Problema */}
      <section className="relative z-20 py-28 md:py-40 px-6 bg-off-white text-forest-green flex items-center justify-center border-t border-forest-green/5">
        <div className="max-w-4xl w-full text-center">
          <h2 className="font-headline text-3xl md:text-6xl font-light mb-10 tracking-tight leading-tight">
            Pare de comprar perfumes às cegas.
          </h2>
          <div className="w-20 h-[1px] bg-aged-gold/40 mx-auto mb-10"></div>
          <p className="text-xl md:text-2xl font-light leading-relaxed opacity-90 max-w-3xl mx-auto">
            Gastar milhares de reais em um frasco sem saber como ele reage à sua pele é um erro do passado. Descubra sua assinatura olfativa vivenciando-a no seu dia a dia.
          </p>
        </div>
      </section>

      {/* Fragrâncias em Destaque */}
      <section className="py-24 md:py-32 px-6 bg-[#354d38]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="uppercase text-[10px] tracking-[3px] text-aged-gold font-bold mb-4 block">CURADORIA MENSAL</span>
              <h2 className="font-headline text-4xl md:text-6xl font-light tracking-tight text-off-white">
                O Acervo Montalcino.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              { name: "Santal 33", brand: "Le Labo", nickname: "O Culto" },
              { name: "Oud Wood", brand: "Tom Ford", nickname: "O Poder" },
              { name: "Baccarat 540", brand: "MFK", nickname: "Ouro Líquido" }
            ].map((perfume, idx) => (
              <div key={idx} className="group relative aspect-[3/4] overflow-hidden bg-forest-green flex flex-col justify-end p-10 border border-white/5 transition-colors duration-500 hover:bg-[#2a3a2f]">
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none">
                   {collectionImg && (
                    <Image
                      src={collectionImg.imageUrl}
                      alt={perfume.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="relative z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-aged-gold text-[9px] uppercase tracking-[3px] font-bold mb-2 block">{perfume.brand}</span>
                  <h3 className="font-headline text-2xl font-light mb-1 uppercase tracking-widest">{perfume.name}</h3>
                  <p className="text-off-white/30 text-[10px] uppercase tracking-widest mb-8">{perfume.nickname}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-6 bg-off-white text-forest-green">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="w-10 h-10 text-aged-gold mb-6 stroke-[1px]" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-[2px] mb-3">Autenticidade</h4>
            <p className="text-sm opacity-60 font-light leading-relaxed">Garantimos a originalidade absoluta de cada gota enviada.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Star className="w-10 h-10 text-aged-gold mb-6 stroke-[1px]" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-[2px] mb-3">Exclusividade</h4>
            <p className="text-sm opacity-60 font-light leading-relaxed">Acesso a fragrâncias raras que não são encontradas no Brasil.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Truck className="w-10 h-10 text-aged-gold mb-6 stroke-[1px]" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-[2px] mb-3">Conveniência</h4>
            <p className="text-sm opacity-60 font-light leading-relaxed">Sua nova assinatura mensal entregue com segurança e frete grátis.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-forest-green flex flex-col items-center">
        <div className="max-w-6xl w-full flex flex-col items-center gap-12">
          {logoImg && (
            <div className="relative w-28 h-28">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain opacity-60"
              />
            </div>
          )}
          
          <nav className="flex flex-wrap justify-center items-center gap-10 text-[10px] uppercase tracking-[3px] text-off-white/40 font-bold">
            <a href="#" className="hover:text-aged-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Contato</a>
          </nav>

          <p className="text-[9px] uppercase tracking-[2px] text-off-white/20 text-center">
            © 2024 MONTALCINO SOCIETY. TODOS OS DIREITOS RESERVADOS.
          </p>
        </div>
      </footer>
    </div>
  );
}
