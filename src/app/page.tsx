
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4 px-6 md:px-12 flex items-center justify-between",
        scrolled ? "luxury-blur-header border-b border-white/5 py-2" : "bg-transparent"
      )}>
        <div className="flex-1 hidden md:block"></div>
        <div className="flex items-center gap-3 group cursor-pointer">
          {logoImg && (
            <div className="relative w-12 h-12 transition-transform duration-500 group-hover:scale-110">
              <Image
                src={logoImg.imageUrl}
                alt="Montalcino Society Logo"
                fill
                className="object-contain"
                data-ai-hint="gold bee logo"
              />
            </div>
          )}
          <span className="font-headline tracking-[2px] text-xs font-semibold uppercase hidden sm:block">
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
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-6 overflow-hidden bg-forest-green">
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

        <div className="relative z-10 max-w-4xl w-full text-center flex flex-col items-center">
          <span className="animate-fade-in-up uppercase text-[10px] tracking-[4px] text-aged-gold font-bold mb-6">
            PARA HOMENS E MULHERES QUE NÃO ACEITAM O COMUM.
          </span>
          <h1 className="animate-fade-in-up animate-delay-1 font-headline text-5xl md:text-8xl font-light mb-8 leading-[1.1] tracking-tight">
            Não use apenas um perfume. <br />
            <span className="italic">Deixe uma marca inesquecível.</span>
          </h1>
          <p className="animate-fade-in-up animate-delay-2 text-off-white/70 max-w-2xl text-lg md:text-xl font-light mb-12 leading-relaxed">
            Junte-se à Montalcino Society. O clube exclusivo de alta perfumaria que entrega na sua porta 
            3 fragrâncias premium selecionadas por especialistas. O seu passaporte para ser notado por apenas R$ 189,90.
          </p>
          <div className="animate-fade-in-up animate-delay-3 flex flex-col items-center gap-4">
            <Button size="lg" className="sharp-button gold-glow bg-aged-gold text-forest-green hover:bg-[#b89a5e] transition-all duration-300 h-16 px-12 text-sm font-bold uppercase tracking-[2px]">
              [ SOLICITAR MEU CONVITE ]
            </Button>
            <span className="text-[10px] uppercase tracking-wider text-off-white/40 italic">
              * Vagas limitadas para novos membros neste mês.
            </span>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-[1px] h-12 bg-aged-gold"></div>
        </div>
      </section>

      {/* 3. O Problema */}
      <section className="py-24 md:py-32 px-6 bg-off-white text-forest-green flex items-center justify-center">
        <div className="max-w-4xl w-full text-center">
          <h2 className="font-headline text-3xl md:text-5xl font-light mb-8 tracking-tight">
            Comprar perfumes de R$ 1.500 às cegas é um erro.
          </h2>
          <div className="w-16 h-[1px] bg-aged-gold/30 mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl font-light leading-relaxed opacity-90 max-w-3xl mx-auto">
            A verdadeira sofisticação não está em gastar fortunas em um frasco que você não sabe se combina com a sua pele. 
            Está na inteligência de testar, vivenciar e descobrir a sua assinatura olfativa no seu dia a dia.
          </p>
        </div>
      </section>

      {/* 4. Fragrâncias em Destaque */}
      <section className="py-24 md:py-32 px-6 bg-forest-green/95">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="uppercase text-[10px] tracking-[3px] text-aged-gold font-bold mb-4 block">CURADORIA PREMIUM</span>
              <h2 className="font-headline text-4xl md:text-6xl font-light tracking-tight text-off-white">
                Fragrâncias que definem presença.
              </h2>
            </div>
            <div className="hidden md:block">
               <p className="text-off-white/50 text-sm uppercase tracking-widest font-medium">Acervo Atualizado Semanalmente</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {[
              { name: "Oud Imperial", brand: "Montalcino Private", note: "Amadeirado Nobre" },
              { name: "Saffron Night", brand: "Special Reserve", note: "Especiado Quente" },
              { name: "Azure Coast", brand: "Essence Club", note: "Cítrico Sofisticado" }
            ].map((perfume, idx) => (
              <div key={idx} className="group relative aspect-[3/4] overflow-hidden bg-card/50 flex flex-col justify-end p-8 border border-white/5">
                <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700">
                  {collectionImg && (
                    <Image
                      src={collectionImg.imageUrl}
                      alt={perfume.name}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                      data-ai-hint="luxury fragrance"
                    />
                  )}
                </div>
                <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-aged-gold text-[10px] uppercase tracking-[2px] font-bold mb-2 block">{perfume.brand}</span>
                  <h3 className="font-headline text-2xl font-light mb-1 uppercase tracking-widest">{perfume.name}</h3>
                  <p className="text-off-white/40 text-xs uppercase tracking-widest mb-6">{perfume.note}</p>
                  <Button variant="link" className="p-0 text-aged-gold uppercase text-[10px] tracking-[2px] font-bold h-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    SABER MAIS
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefícios */}
      <section className="py-20 px-6 bg-off-white text-forest-green border-y border-aged-gold/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="w-8 h-8 text-aged-gold mb-4" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-widest mb-2">Originalidade</h4>
            <p className="text-sm opacity-60 font-light">Apenas decants de fragrâncias 100% originais e lacradas.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Star className="w-8 h-8 text-aged-gold mb-4" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-widest mb-2">Curadoria</h4>
            <p className="text-sm opacity-60 font-light">Especialistas que selecionam o que há de melhor no mundo.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <Truck className="w-8 h-8 text-aged-gold mb-4" />
            <h4 className="font-headline text-lg font-semibold uppercase tracking-widest mb-2">Frete Grátis</h4>
            <p className="text-sm opacity-60 font-light">Entrega segura e gratuita em todo o território nacional.</p>
          </div>
        </div>
      </section>

      {/* 6. O Clube (Como Funciona) */}
      <section className="py-24 md:py-32 px-6 bg-forest-green flex flex-col items-center">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16 md:mb-24">
            <span className="uppercase text-[10px] tracking-[3px] text-aged-gold font-bold mb-4 block">A EXPERIÊNCIA</span>
            <h2 className="font-headline text-4xl md:text-6xl font-light tracking-tight">
              A sua jornada na Montalcino Society
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "O Privilégio",
                text: "Você escolhe 1 perfume do nosso acervo premium para a sua Box."
              },
              {
                num: "02",
                title: "O Cofre",
                text: "Nossos curadores selecionam mais 2 joias escondidas para você."
              },
              {
                num: "03",
                title: "A Assinatura",
                text: "Receba em casa, seja notado e decida qual será o seu frasco de 100ml."
              }
            ].map((card, idx) => (
              <Card key={idx} className="bg-transparent border border-aged-gold/20 sharp-button transition-all duration-500 hover:border-aged-gold/50 hover:bg-white/[0.02] group">
                <CardContent className="p-10 flex flex-col items-center text-center">
                  <span className="text-aged-gold/30 font-headline text-4xl mb-6 group-hover:text-aged-gold transition-colors duration-500">{card.num}.</span>
                  <h3 className="font-headline text-2xl font-light mb-4 uppercase tracking-widest">{card.title}</h3>
                  <p className="text-off-white/60 font-light leading-relaxed group-hover:text-off-white/90 transition-colors duration-500">
                    {card.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button variant="link" className="text-aged-gold uppercase text-xs tracking-[3px] font-bold hover:opacity-70 flex items-center gap-2 mx-auto">
              EXPLORAR NOSSO ACERVO <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="py-16 md:py-24 px-6 border-t border-white/5 bg-forest-green flex flex-col items-center">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              {logoImg && (
                <div className="relative w-8 h-8">
                  <Image
                    src={logoImg.imageUrl}
                    alt="Montalcino Society Logo"
                    fill
                    className="object-contain opacity-80"
                    data-ai-hint="gold bee logo"
                  />
                </div>
              )}
              <span className="font-headline tracking-[2px] text-xs font-semibold uppercase">
                MONTALCINO SOCIETY
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-[2px] text-off-white/30 text-center md:text-left">
              Montalcino Society © Todos os direitos reservados.
            </p>
          </div>

          <nav className="flex items-center gap-8 text-[10px] uppercase tracking-[2px] text-off-white/50 font-bold">
            <a href="#" className="hover:text-aged-gold transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-aged-gold transition-colors">Termos do Clube</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
