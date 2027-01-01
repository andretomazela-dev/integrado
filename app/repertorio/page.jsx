import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Repertório — Da redação à estratégia corporativa | André Tomazela",
  description:
    "Conheça a trajetória de André Tomazela em jornalismo, comunicação corporativa e assessoria de imprensa, com reportagens selecionadas e depoimentos.",
};

const trajetoria = [
  "Jornal da Cidade de Bauru",
  "Hospital São Camilo",
  "Janssen Farmacêutica",
  "Libbs",
  "Hospital Nove de Julho",
  "AACD",
  "Novo Nordisk Brasil",
  "SPI",
  "Valor Econômico",
];

export default function RepertorioPage() {
  const trabalhos = [
    {
      categoria: "Valor Econômico",
      ano: "2026",
      titulo: "Usinas reversíveis ganham espaço nos planos das geradoras",
      link: "https://drive.google.com/file/d/1960xfzi92W0P4ldi1YHH6Lklo3C-vmAi/view?usp=drivesdk",
      id: "valor",
      formato: "PDF",
    },
    {
      categoria: "O Globo",
      ano: "2026",
      titulo: "Após COP31 sem acordo, ONGs cobram dinheiro para tirar compromissos climáticos do papel",
      link: "https://oglobo.globo.com/mundo/clima-e-ciencia/noticia/2026/11/30/apos-cop31-sem-acordo-ongs-cobram-dinheiro-para-tirar-compromissos-climaticos-do-papel.ghtml",
      id: "oglobo",
    },
    {
      categoria: "Gênero & Número",
      ano: "2025",
      titulo: "Idosos LGBTQIA+ são empurrados de volta para o armário",
      link: "https://www.generonumero.media/reportagens/idosos-lgbtqia-empurrados-armario/",
      id: "genero",
    },
  ];

  const experiencias = [
    {
      titulo: "Assessoria de imprensa",
      texto: "Planejamento de pautas, relacionamento com jornalistas e divulgação de projetos e iniciativas institucionais.",
    },
    {
      titulo: "Comunicação corporativa",
      texto: "Estratégia de comunicação, posicionamento institucional e campanhas para públicos estratégicos.",
    },
    {
      titulo: "Jornalismo",
      texto: "Apuração, entrevistas e redação de reportagens para jornais, revistas e veículos digitais.",
    },
    {
      titulo: "Conteúdo editorial e digital",
      texto: "Redação, edição e adaptação de conteúdo para revistas, newsletters, sites e redes sociais.",
    },
  ];

  const depoimentos = [
    {
      texto:
        "Profissional competente, ágil e estratégico, com forte capacidade de integrar comunicação, conteúdo e relacionamento.",
      nome: "Erika Martins de Figueiredo",
      cargo: "Gerente de Comunicação & Relacionamento",
    },
    {
      texto:
        "Extremamente competente, ágil e determinado. Um profissional colaborativo e muito respeitado no trabalho em equipe.",
      nome: "Elaine Nishiwaki",
      cargo: "Diretora de Comunicação Corporativa",
    },
    {
      texto:
        "Profissional proativo, criativo e comprometido, com visão sistêmica, excelente texto e forte responsabilidade com prazos.",
      nome: "Silvia Alves Paz",
      cargo: "Marketing e Comunicação em Saúde",
    },
  ];

  return (
    <>
      <Header />

      <main className="bg-[#F7F7F5] text-[#0F172A]">

        <section className="border-b border-[#E7E8EA] py-12 md:py-20" aria-labelledby="repertorio-titulo">
          <div className="container">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#BF4108]">Repertório</p>
            <h1 id="repertorio-titulo" className="mt-5 max-w-3xl text-balance text-[30px] font-[750] leading-[1.02] tracking-[-0.05em] min-[360px]:text-[34px] md:text-[48px]">
              Da redação à <span className="whitespace-nowrap">estratégia corporativa</span>
            </h1>
          </div>
        </section>

        {/* EXPERIÊNCIA */}
        <section className="bg-white py-14 md:py-20">

          <div className="container">

            <div className="mb-10">
              <h2 className="text-[28px] tracking-[-0.03em] font-[750] text-[#0F172A]">
                Minha trajetória
              </h2>
            </div>

            {/* TRAJETÓRIA */}
            <div className="mb-12">

              <div className="max-w-3xl">
                <p className="mt-4 text-[15px] leading-[1.9] text-[#475569]">
                  Experiências em gestão da reputação institucional, assessoria de imprensa e reportagem.
                </p>
              </div>

              {/* MOBILE */}
              <div className="mt-12 flex flex-col gap-8 md:hidden">

                {trajetoria.map((empresa, index, array) => (

                  <div
                    key={empresa}
                    className="relative flex items-start gap-5"
                  >

                    {index !== array.length - 1 && (
                      <div className="absolute left-[11px] top-7 h-[72px] w-[2px] bg-[#D9DDE3]" />
                    )}

                    <div
                      className={`
                        relative z-10 mt-1 h-6 w-6 shrink-0 rounded-full border-[6px] border-white shadow-sm
                        ${empresa === "Valor Econômico" ? "bg-[#FF4D00]" : "bg-[#0F172A]"}
                      `}
                    />

                    <span
                      className={`
                        text-[18px] leading-[1.55] tracking-[-0.02em]
                        ${empresa === "Valor Econômico"
                          ? "font-semibold text-[#0F172A]"
                          : "text-[#334155]"}
                      `}
                    >
                      {empresa}
                    </span>

                  </div>

                ))}

              </div>

              {/* DESKTOP */}
              <div className="relative mt-14 hidden md:block pb-8">

                <div className="absolute left-0 top-[12px] h-[3px] w-full bg-[#D9DDE3]" />

                <div className="relative flex items-start justify-between gap-4 lg:gap-6">

                  {trajetoria.map((empresa) => (

                    <div
                      key={empresa}
                      className="relative flex flex-1 flex-col items-center text-center"
                    >

                      <div
                        className={`
                          relative z-10 h-6 w-6 rounded-full border-[6px] border-white shadow-sm
                          ${empresa === "Valor Econômico" ? "bg-[#FF4D00]" : "bg-[#0F172A]"}
                        `}
                      />

                      <span
                        className={`
                          mt-5 max-w-[110px]
                          text-[15px]
                          leading-[1.5]
                          tracking-[-0.01em]
                          ${empresa === "Valor Econômico"
                            ? "font-semibold text-[#0F172A]"
                            : "text-[#334155]"}
                        `}
                      >
                        {empresa}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

            </div>

            {/* CARDS */}
            <h2 className="mb-5 text-[20px] font-semibold tracking-[-0.02em]">Áreas de atuação</h2>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

              {experiencias.map((item, index) => (

                <div
                  key={index}
                  className="
                    rounded-[28px]
                    border border-[#E7E8EA]
                    bg-[#FAFAF8]
                    p-6
                    motion-safe:transition-[transform,box-shadow,border-color]
                    motion-safe:duration-200
                    motion-safe:hover:-translate-y-1
                    hover:border-[#FFD7C2]
                    hover:shadow-[0_10px_26px_rgba(255,77,0,0.12)]
                  "
                >

                  <h3 className="text-[20px] leading-[1.25] tracking-[-0.03em] font-[700] text-[#0F172A]">
                    {item.titulo}
                  </h3>

                  <p className="mt-5 text-[15px] leading-[1.9] text-[#64748B]">
                    {item.texto}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        <section aria-labelledby="mpoxsp-titulo" className="border-b border-[#E7E8EA] bg-[#F7F7F5] py-10 md:py-12">
          <div className="container">
            <div className="grid max-w-3xl items-center gap-6 rounded-[28px] border border-[#E7E8EA] bg-white p-6 sm:grid-cols-[7rem_1fr] sm:p-8">
              <a href="https://mpoxsp.com.br/" target="_blank" rel="noopener noreferrer" className="block w-28 max-w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                <Image
                  src="/portfolio/mpoxsp-celular.jpg"
                  alt="Acessar o site MPoxSP, mostrado na tela de celular"
                  width={780}
                  height={1500}
                  className="block h-auto w-full rounded-xl border border-[#E7E8EA]"
                />
              </a>
              <div>
                <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-[#64748B]">Projeto autoral</p>
                <h2 id="mpoxsp-titulo" className="text-xl font-semibold tracking-[-0.02em] text-[#0F172A]">MPoxSP | Onde se vacinar</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">Consulta por unidade de saúde em São Paulo e alertas gratuitos de disponibilidade da primeira dose por região ou unidade.</p>
                <a href="/portfolio#mpoxsp" className="mt-4 inline-flex font-semibold text-[#BF4108] underline-offset-4 hover:underline">Ver projeto no portfólio</a>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="publicacoes-titulo" className="border-b border-[#E7E8EA] py-14 md:py-20">
          <div className="container">
            <h2 id="publicacoes-titulo" className="text-[28px] font-[750] tracking-[-0.03em]">Reportagens selecionadas</h2>
            <ul className="mt-6 max-w-4xl divide-y divide-[#E7E8EA] border-y border-[#E7E8EA]">
              {trabalhos.map(({ id, categoria, ano, titulo, link, formato }) => (
                <li key={id} id={id} className="grid scroll-mt-24 gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:items-baseline">
                  <span className="text-[12px] font-medium text-[#475569]">{categoria} · {ano}</span>
                  <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 transition hover:text-[#BF4108]">
                    {titulo}{formato && <span className="ml-2 whitespace-nowrap text-[12px] font-normal text-[#475569]">({formato})</span>}
                  </a>
                </li>
              ))}
            </ul>
            <a href="/portfolio" className="btn btn-primary mt-7 min-h-11">
              Ver portfólio completo
            </a>
          </div>
        </section>

        {/* DEPOIMENTOS */}
        <section className="bg-[#EEF2F5] py-20">

          <div className="container">

            <div className="mb-10">

              <h2 className="text-[28px] tracking-[-0.03em] font-[750] text-[#0F172A]">
                Depoimentos
              </h2>

              <p className="mt-4 max-w-2xl text-[15px] leading-[1.9] text-[#64748B]">
                Recomendações de profissionais que acompanharam meu
                trabalho em comunicação corporativa, conteúdo e
                posicionamento institucional.
              </p>

            </div>

            <div className="grid gap-7 md:grid-cols-3">

              {depoimentos.map((item, index) => (

                <div
                  key={index}
                  className="
                    rounded-[28px]
                    bg-white
                    p-8
                    border border-[#E7E8EA]
                  "
                >

                  <p className="text-[16px] leading-[1.95] text-[#334155]">
                    “{item.texto}”
                  </p>

                  <div className="mt-7 border-t border-[#E7E8EA] pt-5">

                    <strong className="block text-[15px] font-semibold text-[#0F172A]">
                      {item.nome}
                    </strong>

                    <span className="mt-1 block text-[13px] text-[#64748B]">
                      {item.cargo}
                    </span>

                  </div>

                </div>

              ))}

            </div>

            <a
              href="https://www.linkedin.com/in/tomazela/details/recommendations/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-8 inline-flex items-center gap-2
                rounded-full
                border border-[#FFD7C2]
                bg-white
                px-5 py-2.5
                text-[13px]
                font-medium
                text-[#FF4D00]
                transition
                hover:bg-[#FFF4EE]
              "
            >
              Ver recomendações no LinkedIn ↗
            </a>

          </div>

        </section>

        {/* CTA */}
        <section className="py-12 md:py-16">
          <div className="container">
            <div className="flex flex-col items-start gap-5 rounded-[36px] border border-[#1E293B] bg-[#0F172A] px-8 py-7 md:flex-row md:items-center md:justify-between md:gap-8 md:px-12 md:py-8">
              <h2 className="text-[26px] md:text-[34px] leading-[1.04] tracking-[-0.045em] font-[720] text-white">
                Tem um desafio de comunicação?
              </h2>

              <a
                href="/#contato"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#FF4D00] px-7 py-3.5 text-[14px] font-medium text-white transition hover:opacity-90"
              >
                Vamos conversar
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />

    </>
  );
}
