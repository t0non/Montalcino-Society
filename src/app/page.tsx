
"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LogIn, ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-perfume');
  const logoImg = PlaceHolderImages.find(img => img.id === 'logo-montalcino');
  const collectionImg = PlaceHolderImages.find(img => img.id === 'perfume-collection');

  return (
    <div className="flex flex-col min-h-screen text-off-white selection:bg-aged-gold selection:text-forest-green overflow-x-hidden">
      
      {/* 1. Header */}
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-6 px-6 md:px-12 flex items-center justify-between",
        scrolled ? "luxury-blur-header border-b border-white/5 py-4" : "bg-transparent"
      )}>
        <div className="flex-1 hidden md:block"></div>
        <div className="flex flex-col items-center gap-2 group cursor-pointer">
          {logoImg && (
            <div className="relative w-14 h-14 transition-transform duration-700 group-hover:scale-110">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          )}
          <span className="font-headline tracking-[3px] text-[10px] font-bold uppercase hidden sm:block">
            MONTALCINO SOCIETY <span className="text-aged-gold/70">— Members' Club</span>
          </span>
        </div>
        <div className="flex-1 flex justify-end">
          <Button variant="outline" size="sm" className="sharp-button text-xs font-bold border-aged-gold/50 text-aged-gold hover:bg-aged-gold hover:text-forest-green transition-all duration-300">
            ENTRAR
          </Button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-12 px-6 overflow-hidden bg-forest-green">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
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

        <div className="relative z-10 max-w-5xl w-full text-center flex flex-col items-center">
          <span className="animate-fade-in-up uppercase text-[10px] tracking-[4px] text-aged-gold font-bold mb-8">
            PARA QUEM NÃO ACEITA O COMUM.
          </span>
          <h1 className="animate-fade-in-up animate-delay-1 font-headline text-5xl md:text-8xl font-light mb-10 leading-[1.05] tracking-tight text-off-white">
            Não use apenas um perfume. <br />
            <span className="italic font-normal">Deixe uma marca.</span>
          </h1>
          <p className="animate-fade-in-up animate-delay-2 text-off-white/70 max-w-2xl text-lg md:text-xl font-light mb-14 leading-relaxed">
            A Montalcino Society é o primeiro clube de alta perfumaria que entrega 3 fragrâncias exclusivas mensalmente na sua porta. O seu novo passaporte para a sofisticação.
          </p>
          <div className="animate-fade-in-up animate-delay-3 flex flex-col items-center gap-6">
            <Button size="lg" className="sharp-button gold-glow bg-aged-gold text-forest-green hover:bg-[#b89a5e] transition-all duration-300 h-16 px-14 text-sm font-bold uppercase tracking-[2px]">
              [ SOLICITAR MEU CONVITE ]
            </Button>
            <span className="text-[10px] uppercase tracking-wider text-off-white/40 italic">
              * Vagas limitadas para novos membros este mês.
            </span>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-[1px] h-12 bg-aged-gold"></div>
        </div>
      </section>

      {/* 3. O Problema (Contraste) */}
      <section className="py-28 md:py-40 px-6 bg-off-white text-forest-green flex items-center justify-center">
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

      {/* 4. Fragrâncias em Destaque */}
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

      {/* 5. Benefícios */}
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

      {/* 6. Como Funciona */}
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

      {/* 7. Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-forest-green flex flex-col items-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="flex flex-col items-center md:items-start gap-6">
            <div className="flex flex-col items-center md:items-start gap-3">
              {logoImg && (
                <div className="relative w-12 h-12">
                  <Image
                    src={logoImg.imageUrl}
                    alt="Montalcino Society Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              )}
              <span className="font-headline tracking-[4px] text-[10px] font-bold uppercase mt-2">
                MONTALCINO SOCIETY
              </span>
            </div>
            <p className="text-[9px] uppercase tracking-[2px] text-off-white/20 text-center md:text-left">
              © 2024 MONTALCINO SOCIETY. TODOS OS DIREITOS RESERVADOS.
            </p>
          </div>

          <nav className="flex flex-wrap justify-center items-center gap-10 text-[10px] uppercase tracking-[3px] text-off-white/40 font-bold">
            <a href="#" className="hover:text-aged-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Contato</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
