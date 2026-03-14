
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star, ShieldCheck, Truck } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-perfume');
  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-montalcino');
  const collectionImg = PlaceHolderImages.find(img => img.id === 'perfume-collection');
  const invitationImg = PlaceHolderImages.find(img => img.id === 'invitation-envelope');

  // Ref para a seção de animação do convite (Scroll Pinning)
  const invitationSectionRef = useRef<HTMLElement>(null);
  
  // Captura o progresso do scroll na seção
  const { scrollYProgress } = useScroll({
    target: invitationSectionRef,
    offset: ["start start", "end end"]
  });

  // Transformações para o Envelope (Zoom scrubbing)
  // Escala agressiva para preencher a tela
  const scale = useTransform(scrollYProgress, [0, 0.85], [1, 20]);
  // Opacidade diminui conforme preenche a tela para revelar o fundo
  const opacity = useTransform(scrollYProgress, [0.75, 0.95], [1, 0]);
  // Desfoque para suavizar a transição final
  const blur = useTransform(scrollYProgress, [0.8, 1], ["blur(0px)", "blur(20px)"]);
  
  // Transição de fundo do preto para o branco (White & Gold Style)
  const sectionBg = useTransform(scrollYProgress, [0.85, 1], ["#000000", "#FFFFFF"]);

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
        className="relative h-[300vh] z-30"
      >
        <motion.div 
          style={{ backgroundColor: sectionBg }}
          className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        >
          
          {/* Headline Estática */}
          <div className="text-center z-20 pointer-events-none mb-16 absolute top-1/4">
            <h2 className="font-headline text-base md:text-lg font-light text-[#F5F5F0] uppercase tracking-[12px] mb-4">
              CONVITE: SEJA UM ARISTOCRATA
            </h2>
            <p className="text-[9px] md:text-[10px] text-[#F5F5F0]/50 font-light tracking-[6px] uppercase">
              Um convite exclusivo para membros exclusivos
            </p>
          </div>

          {/* Envelope com Zoom (Scrubbing) */}
          <motion.div 
            style={{ scale, opacity, filter: blur }}
            className="relative w-full max-w-3xl z-10 origin-center flex items-center justify-center overflow-visible"
          >
            {invitationImg && (
              <Image
                src={invitationImg.imageUrl}
                alt="Convite Aristocrata Montalcino"
                width={1200}
                height={857}
                className="w-auto h-auto max-h-[70vh] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                priority
                data-ai-hint="luxury invitation"
              />
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* Seção 03 - Oferta - Estilo White & Gold */}
      <section className="relative bg-white py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center overflow-hidden z-40 border-t border-aged-gold/10">
        <div className="max-w-4xl w-full flex flex-col items-center">
          {logoImg && (
            <div className="relative w-32 h-16 mb-8">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Logo"
                fill
                className="object-contain"
              />
            </div>
          )}

          <h2 className="font-headline text-aged-gold text-xl md:text-3xl font-light tracking-[4px] uppercase mb-4 leading-tight max-w-2xl">
            A MAIOR SOCIEDADE DE ALTA PERFUMARIA DO BRASIL
          </h2>

          <p className="text-[10px] md:text-xs text-aged-gold/70 uppercase tracking-[2px] mb-4 italic">
            Alguns terão essa assinatura na pele. A maioria só vai imaginar.
          </p>

          <div className="flex items-center gap-2 mb-10">
            <span className="text-aged-gold text-xl font-bold self-start mt-4 tracking-tighter">R$</span>
            <span className="text-aged-gold text-6xl md:text-9xl font-black tracking-tighter">INDEFINIDO</span>
          </div>

          <div className="relative inline-flex items-center group">
            {/* Selo de Cera Oficial */}
            <div className="absolute -left-12 z-10 w-24 h-24 transition-transform duration-500 group-hover:scale-110 drop-shadow-xl pointer-events-none">
               <Image
                src="https://files.catbox.moe/594962.png"
                alt="Selo de Cera"
                fill
                className="object-contain"
              />
            </div>
            <Button 
              className="relative h-16 pl-14 pr-12 bg-forest-green hover:bg-[#2a3a2f] text-off-white sharp-button font-headline font-bold text-sm uppercase tracking-[3px] transition-all duration-300 shadow-2xl"
            >
              Aceitar Convite
            </Button>
          </div>

          <p className="mt-8 font-headline text-aged-gold text-xs md:text-sm tracking-[6px] uppercase font-light opacity-60">
            ACESSO VITALÍCIO AO ACERVO
          </p>
        </div>
      </section>

      {/* O Problema */}
      <section className="relative z-20 py-28 md:py-40 px-6 bg-off-white text-forest-green flex items-center justify-center border-t border-forest-green/10">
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
