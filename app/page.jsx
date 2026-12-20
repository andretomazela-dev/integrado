"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const servicos = [
  {
    "titulo": "Posicionamento e narrativa de marca",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8"></circle>
      <circle cx="12" cy="12" r="3"></circle>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3"></path>
      </svg>
    ),
    "descricao": "Definição do posicionamento, das mensagens centrais e do tom de voz da marca."
  },
  {
    "titulo": "Criação de conteúdo",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.5 3.5L17 8l-3.5 1.5L12 13l-1.5-3.5L7 8l3.5-1.5L12 3Z"></path>
      <path d="M19 14l.8 1.8L22 16l-1.8.8L19 19l-.8-2.2L16 16l2.2-.2L19 14Z"></path>
      </svg>
    ),
    "descricao": "Redação e edição de artigos de opinião, reportagens e relatórios anuais."
  },
  {
    "titulo": "Comunicação interna e cultura",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
      </svg>
    ),
    "descricao": "Planejamento de campanhas internas e elaboração de mensagens para equipes e lideranças."
  },
  {
    "titulo": "Relações com a imprensa",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11v2a4 4 0 0 0 4 4h1"></path>
      <path d="M21 8v8"></path>
      <path d="M7 15v-6"></path>
      <path d="M21 8l-13 4"></path>
      <path d="M21 16l-13-4"></path>
      </svg>
    ),
    "descricao": "Seleção de pautas, preparação de briefings e contato com jornalistas."
  },
  {
    "titulo": "Comunicação e reputação",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4Z"></path>
      <path d="M12 8l1.2 2.4 2.6.4-1.9 1.9.5 2.7L12 14.5 9.6 15.4l.5-2.7-1.9-1.9 2.6-.4L12 8Z"></path>
      </svg>
    ),
    "descricao": "Orientação a lideranças sobre posicionamentos públicos e preparação de mensagens para situações de crise."
  },
  {
    "titulo": "Presença digital",
    icone: (
      <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1-4-4h10a4 4 0 0 1 4 4z"></path>
      </svg>
    ),
    "descricao": "Planejamento de pautas, formatos e frequência de publicação nos canais digitais da marca."
  }
];

const cartoesServicos = servicos.map(({ titulo, descricao, icone }) => (
  <li key={titulo} className="group rounded-2xl border border-gray-200 bg-white p-6 hover:shadow-xl motion-safe:transition-[transform,box-shadow] motion-safe:duration-300 motion-safe:hover:-translate-y-1">
    <div className="mb-3 w-fit text-brand motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110">{icone}</div>
    <h3 className="text-lg font-semibold text-[#0F172A]">{titulo}</h3>
    <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-gray-700">{descricao}</p>
  </li>
));

export default function Home() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");

  const scrollToId = (hash) => {
    const id = hash.startsWith("#") ? hash : `#${hash}`;
    const el = document.querySelector(id);
    if (!el) return;
    const header = document.querySelector("header");
    const offset = header?.offsetHeight ? header.offsetHeight + 12 : 80;
    const y = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      setTimeout(() => scrollToId(window.location.hash), 0);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setErr("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    try {
      // Honeypot
      if ((fd.get("website") || "").toString().trim()) {
        setSent(true);
        form.reset();
        return;
      }

      const res = await fetch("https://formspree.io/f/meorrlvp", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });

      if (res.ok) {
        setSent(true);
        form.reset();
      } else {
        const j = await res.json().catch(() => ({}));
        setErr(j.error || "Não foi possível enviar.");
      }
    } catch {
      setErr("Falha de rede.");
    } finally {
      setSending(false);
    }
  };

  const inputCls =
    "w-full rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 " +
    "px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand/60 focus:border-brand";


  return (
    <div>
      <Header />

      <section id="home" className="border-b border-gray-200 bg-[#F7F7F5] py-10 md:py-16">
        <div className="container lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-10 xl:gap-14">
          <div className="max-w-4xl">
            <h1 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-[-0.045em] text-[#0F172A] sm:text-[48px] lg:text-[62px]">
              Comunicação, da estratégia à prática.
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[17px] leading-relaxed text-gray-700 md:text-[20px]">
              Planejo campanhas, escrevo reportagens e desenvolvo conteúdo para marcas e instituições.
            </p>
            <p className="mt-4 text-sm text-gray-600">
              André Tomazela · jornalista e consultor de comunicação
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#servicos" className="btn btn-primary min-h-11">Como eu trabalho</a>
              <Link href="/portfolio" className="btn btn-outline min-h-11 bg-white">Ver portfólio</Link>
            </div>
            <p className="mt-5 text-sm text-gray-600">
              São Paulo · Brasil ·{" "}
              <a className="underline" href="mailto:andre@andretomazela.com.br">andre@andretomazela.com.br</a>
            </p>
          </div>
          <a
            href="/portfolio#jovens-cientistas"
            className="group relative mx-auto mt-8 block w-full max-w-[394px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand lg:mt-0 lg:justify-self-center"
          >
            <Image
              src="/home-fac-simile-negocios-sustentaveis.webp"
              alt="Fac-símile da metade superior da capa do caderno Negócios Sustentáveis do Valor Econômico"
              width={984}
              height={800}
              priority
              className="block h-auto w-full border border-[#E7E8EA]"
            />
            <span className="absolute left-0 top-full mt-2 text-sm leading-5 text-[#B93800] group-hover:underline group-focus-visible:underline">
              Minha matéria neste especial →
            </span>
          </a>
        </div>
      </section>

      <section id="servicos" aria-labelledby="servicos-titulo" className="scroll-mt-28 py-12 md:py-16">
        <div className="container">
          <section aria-labelledby="como-trabalho-titulo" className="mb-10 rounded-2xl border border-gray-200 bg-[#FAFAF8] p-6 md:p-8">
            <p className="text-xs uppercase tracking-wide text-gray-500">Comece por aqui</p>
            <h2 id="como-trabalho-titulo" className="mt-2 text-xl font-semibold tracking-tight text-[#0F172A] md:text-2xl">Sistema de Posicionamento Estratégico</h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-gray-700">
              Uma ferramenta interativa para avaliar a comunicação da sua empresa, identificar lacunas e definir prioridades.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/sistema-de-posicionamento-estrategico" className="btn btn-primary min-h-11">Ver como funciona</Link>
              <Link href="/repertorio" className="btn btn-outline min-h-11 bg-white">Ver repertório</Link>
            </div>
          </section>

          <h2 id="servicos-titulo" className="text-2xl font-bold tracking-tight text-[#0F172A] md:text-3xl">O que posso fazer por você</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cartoesServicos}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-gray-700">
            Tem outro projeto em mente?{" "}
            <a href="#contato" className="font-medium underline underline-offset-4 hover:text-brand">Vamos conversar</a>.
          </p>
        </div>
      </section>

   {/* SOBRE */}
<section id="sobre" className="py-14 md:py-16 bg-white scroll-mt-28">
  <div className="container grid md:grid-cols-[320px,1fr] gap-8 md:gap-10 items-center">

    {/* FOTO */}
    <div className="flex justify-center md:justify-start md:-mt-4">
      <div className="relative w-64 h-64 md:w-80 md:h-80">

        <div className="relative w-full h-full rounded-full overflow-hidden border border-gray-200 shadow-md transition-all duration-500 hover:shadow-xl">
  <Image
    src="/andre-tomazela-sobre.webp"
    alt="André Tomazela"
    fill
    priority
    className="object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
    sizes="(max-width: 768px) 256px, 288px"
  />
</div>
      </div>
    </div>

    {/* TEXTO */}
    <div className="max-w-lg">
      <h2 className="text-2xl md:text-3xl font-bold mb-5">
        André Tomazela
      </h2>

      <div className="text-gray-700 space-y-5 leading-relaxed">
        <p>
          Sou jornalista e consultor de comunicação. Tenho mais de 25 anos de experiência em jornalismo e comunicação institucional, com atuação em hospitais, farmacêuticas, organizações públicas e do terceiro setor.
        </p>

        <p>
          Como repórter, escrevo para o <em>Valor Econômico</em> sobre clima, energia e infraestrutura, com atenção ao que muda para empresas e para a sociedade.
        </p>
      </div>

     <div className="mt-7 flex flex-wrap gap-3">
  <Link
    href="/repertorio"
    className="inline-flex items-center rounded-2xl px-5 py-2.5 text-sm font-medium bg-brand text-white hover:opacity-90 transition"
  >
    Ver repertório
  </Link>

  <a
    href="#contato"
    onClick={(e) => {
      e.preventDefault();
      const el = document.querySelector("#contato");

      if (el) {
        const header = document.querySelector("header");
        const offset = header?.offsetHeight
          ? header.offsetHeight + 12
          : 80;

        const y =
          el.getBoundingClientRect().top +
          window.pageYOffset -
          offset;

        window.scrollTo({
          top: y,
          behavior: "smooth",
        });
      }
    }}
    className="inline-block btn btn-outline"
  >
    Fale comigo
  </a>
</div>
    </div>

  </div>
</section>

      {/* CONTATO */}
      <section
        id="contato"
        className="py-14 md:py-16 bg-gradient-to-t from-brand/5 to-white border-t scroll-mt-28"
      >
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold">Vamos conversar?</h2>
          <p className="mt-2 mb-6 text-gray-700 max-w-prose">
             Tem uma pauta ou um projeto em mente? Me conte o que você precisa.
          </p>

          {!sent ? (
  <form onSubmit={handleSubmit} className="mt-8">
    
    {/* LINHA INPUTS */}
    <div className="grid gap-3 md:grid-cols-3">
      <input
        name="nome"
        placeholder="Nome"
        required
        className={inputCls}
      />

      <input
        type="email"
        name="email"
        placeholder="E-mail"
        required
        className={inputCls}
      />

      <input
        name="telefone"
        placeholder="Telefone (opcional)"
        className={inputCls}
      />
    </div>

    {/* TEXTAREA */}
    <textarea
      name="mensagem"
      placeholder="Conte brevemente qual é o momento, desafio ou objetivo da sua comunicação."
      required
      className="
        mt-3
        min-h-[190px]
        w-full
        rounded-xl
        border border-gray-300
        bg-white
        text-gray-900
        placeholder-gray-400
        px-4 py-4
        leading-relaxed
        focus:outline-none
        focus:ring-2
        focus:ring-brand/60
        focus:border-brand
      "
    />

    {/* Honeypot invisível */}
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      className="hidden"
    />

    {/* BOTÃO */}
    <div className="mt-4 flex justify-end">
      <button
        type="submit"
        className="btn btn-primary rounded-2xl px-6"
        disabled={sending}
      >
        {sending ? "Enviando..." : "Enviar"}
      </button>
    </div>
  </form>
) : (
  <div className="p-4 rounded-xl border border-green-200 bg-green-50 text-green-700">
    Mensagem enviada! Eu te respondo em breve 😉
  </div>
)}

          {err && (
            <div className="mt-3 p-3 rounded-md border border-red-200 bg-red-50 text-red-700">
              {err}
            </div>
          )}

          <div className="mt-6 text-sm text-gray-600 flex flex-wrap gap-2 items-center">
  <span>Prefere falar direto?</span>
  <a className="underline" href="https://wa.me/message/TUNCL3KFQIECM1">
    WhatsApp
  </a>
  <span>•</span>
  <a className="underline" href="https://www.linkedin.com/in/tomazela/">
    LinkedIn
  </a>
  <span>•</span>
  <a className="underline" href="mailto:andre@andretomazela.com.br">
    E-mail
  </a>
</div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
