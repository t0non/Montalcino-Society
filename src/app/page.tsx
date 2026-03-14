
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-perfume');
  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-montalcino');
  const collectionImg = PlaceHolderImages.find(img => img.id === 'perfume-collection');
  const invitationImg = PlaceHolderImages.find(img => img.id === 'invitation-envelope');

  // Refs para animação de scroll
  const invitationSectionRef = useRef<HTMLElement>(null);
  
  // Lógica de scroll para o convite
  const { scrollYProgress } = useScroll({
    target: invitationSectionRef,
    offset: ["start end", "end start"]
  });

  // Transformações baseadas no scroll
  const scale = useTransform(scrollYProgress, [0.2, 0.5], [0.8, 1.4]);
  const opacity = useTransform(scrollYProgress, [0.5, 0.8], [1, 0]);
  const blur = useTransform(scrollYProgress, [0.5, 0.8], ["blur(0px)", "blur(10px)"]);

  return (
    <div className="flex flex-col min-h-screen text-off-white selection:bg-aged-gold selection:text-forest-green overflow-x-hidden">
      
      {/* Hero Section - Centralização Absoluta */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-forest-green">
        {/* Background Image com Overlay */}
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
          {heroImg && (
            <Image
              src={heroImg.imageUrl}
              alt={heroImg.description}
              fill
              className="object-cover scale-110"
              priority
              data-ai-hint="luxury perfume"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-forest-green via-transparent to-forest-green"></div>
        </div>

        {/* Bloco de Conteúdo Único e Centralizado */}
        <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center justify-center">
          
          {/* Logo Centralizada */}
          {logoImg && (
            <div className="relative w-32 h-32 md:w-36 md:h-36 mb-6 animate-fade-in-up">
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
            {/* Headline */}
            <h1 className="animate-fade-in-up animate-delay-1 font-headline text-4xl md:text-7xl font-light mb-8 leading-[1.1] tracking-tight text-off-white">
              Não use apenas um perfume. <br />
              <span className="italic font-normal">Deixe uma marca.</span>
            </h1>
            
            {/* Sub-headline */}
            <p className="animate-fade-in-up animate-delay-2 text-off-white/70 max-w-2xl text-lg md:text-xl font-light mb-12 leading-relaxed">
              A Montalcino Society é o primeiro clube de alta perfumaria que entrega 3 fragrâncias exclusivas mensalmente na sua porta.
            </p>

            {/* CTA Button */}
            <div className="animate-fade-in-up animate-delay-3 flex flex-col items-center gap-4">
              <Button size="lg" className="sharp-button gold-glow bg-aged-gold text-forest-green hover:bg-[#b89a5e] transition-all duration-300 h-16 px-14 text-sm font-bold uppercase tracking-[2px]">
                [ SOLICITAR MEU CONVITE ]
              </Button>
              <span className="text-[10px] uppercase tracking-wider text-off-white/40 italic">
                * Vagas limitadas para novos membros este mês.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 02 - Convite Aristocrata com Animação de Scroll */}
      <section 
        ref={invitationSectionRef}
        className="relative h-[150vh] bg-black flex flex-col items-center"
      >
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden">
          <div className="max-w-4xl w-full flex flex-col items-center text-center z-20">
            <h2 className="font-headline text-2xl md:text-4xl font-light text-white/90 uppercase tracking-[4px] mb-4">
              CONVITE: SEJA UM ARISTOCRATA
            </h2>
            <p className="text-sm md:text-base text-white/40 font-light tracking-wide mb-12">
              Um convite exclusivo para membros selecionados
            </p>
          </div>
          
          <motion.div 
            style={{ scale, opacity, filter: blur }}
            className="relative w-full max-w-3xl aspect-[16/9] md:aspect-[1.8/1] z-10"
          >
            {invitationImg && (
              <Image
                src={invitationImg.imageUrl}
                alt="Convite Aristocrata Montalcino"
                fill
                className="object-contain"
                data-ai-hint="luxury invitation"
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* O Problema */}
      <section className="relative z-20 py-28 md:py-40 px-6 bg-off-white text-forest-green flex items-center justify-center shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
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
            <div className="hidden md:block">
               <p className="text-off-white/40 text-[10px] uppercase tracking-[3px] font-bold">Edições Limitadas</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
            {[
              { name: "Santal 33", brand: "Le Labo", type: "Cult Classic" },
              { name: "Oud Wood", brand: "Tom Ford", type: "Private Blend" },
              { name: "Baccarat 540", brand: "MFK", type: "Extrait" }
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
                  <p className="text-off-white/30 text-[10px] uppercase tracking-widest mb-8">{perfume.type}</p>
                  <Button variant="link" className="p-0 text-aged-gold uppercase text-[9px] tracking-[3px] font-bold h-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    SABER MAIS
                  </Button>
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

      {/* Como Funciona */}
      <section className="py-32 px-6 bg-forest-green">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="uppercase text-[10px] tracking-[4px] text-aged-gold font-bold mb-4 block">A EXPERIÊNCIA</span>
            <h2 className="font-headline text-4xl md:text-6xl font-light tracking-tight">
              Sua jornada no Clube.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                num: "01",
                title: "A Escolha",
                text: "Você seleciona sua fragrância âncora do mês em nosso acervo digital."
              },
              {
                num: "02",
                title: "A Surpresa",
                text: "Nossos curadores escolhem mais 2 joias olfativas para complementar seu mês."
              },
              {
                num: "03",
                title: "A Descoberta",
                text: "Receba em casa, use e descubra qual será sua próxima grande aquisição."
              }
            ].map((step, idx) => (
              <Card key={idx} className="bg-transparent border border-aged-gold/20 rounded-none transition-all duration-700 hover:border-aged-gold/60 group">
                <CardContent className="p-12 flex flex-col items-center text-center">
                  <span className="text-aged-gold/20 font-headline text-5xl mb-8 group-hover:text-aged-gold/40 transition-colors duration-500">{step.num}</span>
                  <h3 className="font-headline text-2xl font-light mb-5 uppercase tracking-widest">{step.title}</h3>
                  <p className="text-off-white/50 font-light leading-relaxed group-hover:text-off-white/80 transition-colors duration-500">
                    {step.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-24 text-center">
            <Button variant="link" className="text-aged-gold uppercase text-[10px] tracking-[4px] font-bold hover:opacity-70 flex items-center gap-3 mx-auto transition-all">
              EXPLORAR NOSSO ACERVO <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-forest-green flex flex-col items-center">
        <div className="max-w-6xl w-full flex flex-col items-center gap-12">
          {logoImg && (
            <div className="relative w-24 h-24">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-500"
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
