import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Portfólio | André Tomazela",
  description: "Reportagens, campanhas e projetos editoriais de André Tomazela.",
};

const acervo = "https://drive.google.com/drive/folders/1ZSttp2dvNJzzaAQVb8IXh6YnRX-i0CcB";
const curriculo = "https://drive.google.com/file/d/1FdpjKVigfv5LI7KbOtG394cW_SrfNU_b/view?usp=drivesdk";

const campaignRole = "Planejamento e estratégia da campanha, briefing à agência e coordenação da aprovação e da distribuição das peças, com acompanhamento de métricas.";

const sections = [
  {
    id: "valor",
    title: "Valor Econômico",
    items: [
      {
        id: "cobertura-de-vacinas",
        thumbnail: { src: "/portfolio/cobertura-de-vacinas.jpg", alt: "Retrato de Isabella Ballalai na reportagem sobre cobertura vacinal" },
        title: "Iniciativas procuram ampliar cobertura de vacinas",
        edition: "Tendências do futuro",
        year: "2026",
        description: "A matéria mostra como a vacinação nas escolas, a busca ativa de crianças com doses atrasadas e as conversas com famílias ajudam a ampliar a cobertura vacinal.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/tendencias-do-futuro/noticia/2026/12/22/iniciativas-procuram-ampliar-cobertura-de-vacinas.ghtml"
          },
          {
            title: "Ver edição impressa",
            url: "https://drive.google.com/file/d/1SKJ1zbyEf4xqU5OidATXA4Xy103Nevji/view"
          }
        ]
      },
      {
        id: "jovens-cientistas",
        title: "Jovens cientistas testam novos usos para a biodiversidade",
        featured: true,
        featuredSummary: "Apuração e redação sobre pesquisas em bioeconomia no Brasil.",
        edition: "Negócios Sustentáveis",
        year: "2026",
        description: "Pesquisadores brasileiros estudam novos usos para plantas, frutos e microalgas e aproximam a pesquisa da produção local.",
        thumbnail: { src: "/portfolio/jovens-cientistas.jpg", alt: "Dâmarys Brito de Farias em laboratório" },
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/negocios-sustentaveis/noticia/2026/12/07/jovens-cientistas-testam-novos-usos-para-a-biodiversidade.ghtml"
          },
          {
            title: "Ver edição impressa",
            url: "/portfolio/jovens-cientistas-valor.pdf"
          }
        ]
      },
      {
        title: "Clima encarece prêmios e muda lógica do resseguro",
        thumbnail: { src: "/portfolio/resseguro.jpg", alt: "Retrato usado na reportagem sobre resseguro" },
        edition: "Seguros e Resseguros",
        year: "2026",
        description: "Com perdas anuais de R$ 60 bilhões, setor enfrenta lacuna de proteção de 91% e adota precificação dinâmica para conter riscos extremos.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/seguros-e-resseguros/noticia/2026/04/23/clima-encarece-premios-e-muda-logica-do-resseguro.ghtml"
          }
        ]
      },
      {
        title: "Infraestrutura brasileira incorpora risco climático e redefine modelo de concessões e investimentos",
        thumbnail: { src: "/portfolio/infraestrutura.jpg", alt: "Retrato da reportagem sobre resiliência na infraestrutura" },
        edition: "Infraestrutura e Logística",
        year: "2025",
        description: "Após as enchentes no Rio Grande do Sul, governo e concessionárias ampliam recursos e exigências de resiliência.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/revista-infraestrutura-e-logistica/noticia/2025/10/31/infraestrutura-brasileira-incorpora-risco-climatico-e-redefine-modelo-de-concessoes-e-investimentos.ghtml"
          }
        ]
      },
      {
        title: "Ritmo para cumprir meta de universalização do saneamento é insuficiente",
        thumbnail: { src: "/portfolio/saneamento.jpg", alt: "Gráficos da reportagem sobre saneamento" },
        edition: "Saneamento",
        year: "2025",
        description: "Mesmo com ampliação de investimentos e infraestrutura, país ainda avança lentamente e mantém desigualdades regionais.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/saneamento/noticia/2025/03/31/ritmo-para-cumprir-meta-de-universalizacao-do-saneamento-e-insuficiente.ghtml"
          }
        ]
      },
      {
        title: "Caem os alertas de desmatamento na Amazônia",
        thumbnail: { src: "/portfolio/amazonia.jpg", alt: "Área desmatada fotografada na reportagem sobre a Amazônia" },
        edition: "Sustentabilidade",
        year: "2023",
        description: "Queda de 42,5% nos alertas reflete avanço da fiscalização ambiental e ações dos governos federal e estaduais.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://valor.globo.com/publicacoes/especiais/revista-sustentabilidade/noticia/2023/08/31/caem-os-alertas-de-desmatamento-na-amazonia.ghtml"
          }
        ]
      }
    ],
    archive: "https://drive.google.com/drive/folders/1QzEVlylwRetjbioczSBc7H66FNHxw__B"
  },
  {
    id: "o-globo",
    title: "O Globo",
    items: [
      {
        title: "Após COP31 sem acordo, ONGs cobram dinheiro para tirar compromissos climáticos do papel",
        featured: true,
        featuredTitle: "COP31: ONGs cobram recursos para compromissos climáticos",
        featuredSummary: "Cobertura das demandas da sociedade civil por financiamento climático.",
        edition: "Especial COP31",
        year: "2026",
        description: "Organizações da sociedade civil cobram financiamento para adaptação climática e acesso direto de povos indígenas aos fundos florestais.",
        thumbnail: { src: "/portfolio/o-globo-cop31.jpg", alt: "Recorte da reportagem no especial de O Globo sobre a COP31" },
        links: [
          {
            title: "Ler reportagem",
            url: "https://oglobo.globo.com/mundo/clima-e-ciencia/noticia/2026/11/30/apos-cop31-sem-acordo-ongs-cobram-dinheiro-para-tirar-compromissos-climaticos-do-papel.ghtml"
          },
          {
            title: "Ver edição impressa",
            url: "https://drive.google.com/file/d/19nXk1DJqAsxc68Xr_8sNgZNEkrrUWlG1/view?usp=drivesdk"
          }
        ]
      },
      {
        title: "De Baku a Belém: como destravar bilhões ao clima",
        edition: "Especial COP30",
        year: "2025",
        description: "O roteiro de Baku a Belém e o esforço para mobilizar financiamento climático até 2035.",
        thumbnail: { src: "/portfolio/o-globo-cop30.jpg", alt: "Título e infográfico da reportagem no especial de O Globo sobre a COP30" },
        links: [
          {
            title: "Ver edição impressa",
            url: "https://drive.google.com/file/d/18gBRykTA-HxVXCWDg5DnUKm9mbegoYQn/view?usp=drivesdk"
          }
        ]
      }
    ]
  },
  {
    id: "genero",
    title: "Gênero e Número",
    items: [
      {
        title: "Idosos LGBTQIA+ são empurrados de volta para o armário",
        thumbnail: { src: "/portfolio/genero.jpg", alt: "Duas pessoas na imagem da reportagem sobre envelhecimento LGBTQIA+" },
        year: "2025",
        description: "Geração que inaugurou o orgulho LGBTQIA+ enfrenta preconceitos antigos dentro e fora da família e no próprio sistema de saúde.",
        links: [
          {
            title: "Ler reportagem",
            url: "https://www.generonumero.media/reportagens/idosos-lgbtqia-empurrados-armario/"
          },
          {
            title: "Ver registros da publicação",
            url: "https://drive.google.com/drive/folders/1XzC6hbtoSl3doaJEnRTNhsVO0Zyv-Mj3"
          }
        ]
      }
    ]
  },
  {
    id: "hospital",
    title: "Hospital Nove de Julho",
    items: [
      {
        title: "Maio Roxo",
        role: campaignRole,
        thumbnail: { src: "/portfolio/maio-roxo.jpg", alt: "Cartaz da campanha Maio Roxo" },
        description: "Campanha sobre doenças inflamatórias intestinais.",
        links: [
          {
            title: "Ver peças da campanha",
            url: "https://drive.google.com/drive/folders/1sbV4iLeGSVi7PIXGEQXrd5SC8k1z0MIg"
          }
        ]
      },
      {
        title: "Março Amarelo",
        role: campaignRole,
        thumbnail: { src: "/portfolio/marco-amarelo.jpg", alt: "Peça da campanha Março Amarelo" },
        description: "Campanha sobre endometriose.",
        links: [
          {
            title: "Ver peças da campanha",
            url: "https://drive.google.com/drive/folders/1TvPiKN2iHUJce1SgdYZhwtfojfriOYHu"
          }
        ]
      },
      {
        title: "Dr. News",
        thumbnail: { src: "/portfolio/dr-news.jpg", alt: "Capa da terceira edição de 2020 do Dr. News" },
        description: "Informativo para médicos.",
        links: [
          {
            title: "Edição 2 de 2020 (PDF)",
            url: "https://drive.google.com/file/d/1L4ikOYZIUVtAS882UrgAlWuXAJk-BUjj/view?usp=drivesdk"
          },
          {
            title: "Edição 3 de 2020 (PDF)",
            url: "https://drive.google.com/file/d/1tWylAjJprvbPy4G4dswiI1kiAczTY8Js/view?usp=drivesdk"
          }
        ]
      }
    ]
  },
  {
    id: "revistas",
    title: "Revistas",
    items: [
      {
        title: "Revista Liderança doTERRA",
        thumbnail: { src: "/portfolio/lideranca.jpg", alt: "Capa da edição 6 da Revista Liderança doTERRA" },
        links: [
          {
            title: "Edição 6 (PDF)",
            url: "https://drive.google.com/file/d/1BT3oD0bdoWfumyvCAsJNAODJjXoDHkmP/view?usp=drivesdk"
          }
        ]
      },
      {
        title: "Revista BB Com VC",
        thumbnail: { src: "/portfolio/bb-com-vc.jpg", alt: "Página da matéria O mais rápido do mundo nas piscinas" },
        description: "O mais rápido do mundo nas piscinas.",
        links: [
          {
            title: "Ler matéria da edição 82 (PDF)",
            url: "https://drive.google.com/file/d/1hqvTEPnjdfe6hRhbQW4VYWPHXpRerGnP/view?usp=drivesdk"
          }
        ]
      },
      {
        title: "Revista MakeUP Profissional",
        thumbnail: { src: "/portfolio/makeup.jpg", alt: "Capa da edição 22 da Revista MakeUP Profissional" },
        description: "Redação e edição.",
        links: [
          {
            title: "Edição 21",
            url: "https://drive.google.com/drive/folders/13D1rTYm-Zi4fqNKGLU0I3a-kQPtDep7C"
          },
          {
            title: "Edição 22",
            url: "https://drive.google.com/drive/folders/1EyQKhc_pwf-Qa6iPw3lZGVUD_G_zHMhR"
          }
        ]
      }
    ]
  }
];

const nationalCoverage = [
  {
    outlet: "Estadão",
    title: "Concessão da Rota Mogiana começa a operar neste domingo",
    url: "https://www.estadao.com.br/politica/coluna-do-estadao/concessao-da-rota-mogiana-comeca-a-operar-neste-domingo/",
  },
  {
    outlet: "Veja",
    title: "Ciclovias, passarelas e novas obras: Rota Mogiana passa à iniciativa privada com pacote de melhorias",
    url: "https://veja.abril.com.br/brasil/ciclovias-passarelas-e-novas-obras-rota-mogiana-passa-a-iniciativa-privada-com-pacote-de-melhorias/",
  },
];

const regionalCoverage = [
  { outlet: "Jovem Pan News Campinas", url: "https://jovempannewscampinas.com.br/noticias/cidades/rota-mogiana-assume-rodovias-da-regiao-com-previsao-de-r-94-bilhoes-em-investimentos.html" },
  { outlet: "Hora Campinas", url: "https://horacampinas.com.br/nova-concessionaria-assume-em-novembro-gestao-de-rodovias-da-rota-mogiana/" },
  { outlet: "Portal ON", url: "https://portalon.com.br/holambra/rota-mogiana-comeca-a-operar-neste-domingo-1o-e-preve-ciclovia-na-sp-107-em-holambra/" },
  { outlet: "SB Notícias", url: "https://sbnoticias.com.br/noticia/Rota-Mogiana-nova-concessionaria-comeca-a-operar-domingo-com-investimento-de-R-94-bilhoes-em-rodovias-do-interior-de-SP/232636" },
];

const rotaMogianaImage = {
  src: "/portfolio/rota-mogiana-veja.webp",
  alt: "Vista aérea de um entroncamento rodoviário da Rota Mogiana",
};

const featuredWorks = [
  ...sections.flatMap(({ title, items }) =>
    items.filter((item) => item.featured).map((item) => ({ ...item, category: title }))
  ),
  {
    title: "Nova concessão da Rota Mogiana",
    category: "Assessoria de Imprensa",
    featuredSummary: "Planejamento e execução da divulgação do início da operação.",
    thumbnail: { ...rotaMogianaImage, crop: true },
    links: [{ title: "Ver case", url: "#assessoria-de-imprensa" }],
  },
];

const headingClass = "text-[28px] tracking-[-0.03em] font-[750] text-[#0F172A]";
const pillClass = "inline-flex items-center rounded-full border border-[#D9DDE3] bg-white px-5 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[#64748B] transition hover:border-[#FF4D00] hover:text-[#FF4D00]";

function MaterialLink({ href, children, className = "text-[14px] font-medium text-[#FF4D00] hover:underline" }) {
  const external = !href.startsWith("#");

  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className={className}>
      {children}
    </a>
  );
}

function PressRelationsSection() {
  return (
    <section id="assessoria-de-imprensa" aria-labelledby="assessoria-de-imprensa-titulo" className="scroll-mt-24 border-t border-[#E7E8EA] py-14 md:py-20">
      <div className="container">
        <h2 id="assessoria-de-imprensa-titulo" className={headingClass}>Assessoria de Imprensa</h2>
        <article aria-labelledby="rota-mogiana-titulo" className="mt-7 rounded-[28px] border border-[#E7E8EA] bg-white p-6 sm:p-8">
          <div className="grid items-start gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">
                Comunicação pública e assessoria de imprensa
              </p>
              <h3 id="rota-mogiana-titulo" className="mt-2 text-[20px] leading-tight tracking-[-0.03em] font-[750] text-[#0F172A]">Rota Mogiana</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[#475569]">
                Participei de todas as fases da divulgação do início da operação da Rota Mogiana,
                do planejamento à execução da estratégia. O projeto foi realizado pela FSB Comunicação
                para a Secretaria de Parcerias em Investimentos do Estado de São Paulo.
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                O trabalho em equipe teve repercussão na imprensa nacional e regional.
              </p>
            </div>
            <figure className="w-full max-w-[300px] md:justify-self-end">
              <Image
                src={rotaMogianaImage.src}
                alt={rotaMogianaImage.alt}
                width={768}
                height={403}
                className="h-auto w-full rounded-2xl border border-[#E7E8EA]"
              />
              <figcaption className="mt-2 text-[12px] text-[#64748B]">Governo de SP/Divulgação, via Veja.</figcaption>
            </figure>
          </div>

          <h4 className="mt-6 text-[16px] font-semibold text-[#0F172A]">Imprensa nacional</h4>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2">
            {nationalCoverage.map(({ outlet, title, url }) => (
              <li key={outlet}>
                <MaterialLink
                  href={url}
                  className="group flex h-full flex-col rounded-2xl border border-[#E7E8EA] bg-[#F7F7F5] p-4 transition hover:border-[#FF4D00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D00]"
                >
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#BF4108]">{outlet}</span>
                  <span className="mt-2 text-[15px] font-semibold leading-snug text-[#0F172A] group-hover:underline">{title}</span>
                </MaterialLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-[#E7E8EA] pt-4">
            <h4 className="text-[16px] font-semibold text-[#0F172A]">Imprensa regional</h4>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {regionalCoverage.map(({ outlet, url }) => (
                <li key={outlet}><MaterialLink href={url}>{outlet}</MaterialLink></li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}

function WorkCard({ item, featured = false, children }) {
  const summary = featured ? item.featuredSummary : item.role;
  const byline = item.category || [item.edition, item.year].filter(Boolean).join(" · ");

  return (
    <article id={featured ? undefined : item.id} className={`scroll-mt-28 min-w-0 rounded-[28px] border border-[#E7E8EA] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg sm:p-8 ${children ? "grid items-start gap-x-8 lg:grid-cols-2" : "flex flex-col"}`}>
      <div className="flex items-start gap-4">
        {item.thumbnail && (
          <Image
            src={item.thumbnail.src}
            alt={item.thumbnail.alt}
            width={72}
            height={96}
            loading={featured ? "eager" : "lazy"}
            className={`h-24 w-[72px] shrink-0 rounded-md border border-[#E7E8EA] ${item.thumbnail.crop ? "object-cover" : "object-contain"}`}
          />
        )}
        <div className="min-w-0">
          {byline && (
            <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
              {byline}
            </p>
          )}
          <h3 className="text-[18px] md:text-[20px] leading-[1.15] tracking-[-0.03em] font-[720] text-[#0F172A]">
            {featured && item.featuredTitle ? item.featuredTitle : item.title}
          </h3>
          {item.description && !featured && (
            <p className="mt-4 text-[15px] leading-[1.85] text-[#475569]">{item.description}</p>
          )}
        </div>
      </div>

      {summary && (
        <p className="mt-4 text-[14px] leading-relaxed text-[#475569]">{summary}</p>
      )}

      {children && <div className="mt-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">{children}</div>}
      <ul className="mt-auto space-y-2 pt-6">
        {(featured ? item.links.slice(0, 1) : item.links).map(({ url, title }) => (
          <li key={url}><MaterialLink href={url}>{title}</MaterialLink></li>
        ))}
      </ul>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Header />

      <main className="bg-[#F7F7F5] text-[#0F172A]">
        <section className="container pt-12 pb-10 md:pt-16">
          <span className="text-[10px] uppercase tracking-[0.24em] text-[#FF4D00] font-semibold">
            Portfólio
          </span>
          <div className="mt-5 max-w-3xl">
            <h1 className="text-balance text-[34px] md:text-[48px] leading-[1.02] tracking-[-0.05em] font-[750] text-[#0F172A]">
              Jornalismo e comunicação corporativa
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-[17px] leading-[1.9] text-[#475569]">
              Reportagens especiais, relacionamento com a imprensa, campanhas e <span className="whitespace-nowrap">edição de revistas.</span>
            </p>
            <div className="mt-6">
              <MaterialLink href={curriculo} className={pillClass}>Ver currículo (PDF)</MaterialLink>
            </div>
          </div>
        </section>

        <section aria-labelledby="destaques-titulo" className="container pb-12 md:pb-16">
          <h2 id="destaques-titulo" className={`mt-8 ${headingClass}`}>Trabalhos em destaque</h2>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {featuredWorks.map((item) => (
              <WorkCard key={item.title} item={item} featured />
            ))}
          </div>

          <nav aria-label="Seções do portfólio" className="mt-10 flex flex-wrap gap-3">
            <a href="#projetos-autorais" className={pillClass}>Projetos autorais</a>
            <a href="#assessoria-de-imprensa" className={pillClass}>Assessoria de Imprensa</a>
            {sections.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className={pillClass}>{title}</a>
            ))}
            <a href="#curriculo-e-acervo" className={pillClass}>Currículo e acervo</a>
          </nav>
        </section>

        <section id="projetos-autorais" aria-labelledby="projetos-autorais-titulo" className="scroll-mt-24 border-t border-[#E7E8EA] py-14 md:py-20">
          <div className="container">
            <h2 id="projetos-autorais-titulo" className={headingClass}>Projetos autorais</h2>
            <div className="mt-7">
              <WorkCard item={{
                id: "mpoxsp",
                category: "Jornalismo de serviço",
                title: "MPoxSP | Onde se vacinar",
                description: "Desenvolvi o MPoxSP para facilitar a busca pela vacina contra mpox em São Paulo. O site reúne informações atualizadas por unidade de saúde, com foco em quem procura a primeira dose, e orienta a seguir o retorno agendado pela equipe de saúde para a segunda dose. Quem busca a primeira dose pode receber alertas gratuitos de disponibilidade por região ou unidade de saúde.",
                links: [{ title: "Acessar o MPoxSP", url: "https://mpoxsp.com.br/" }]
              }}>
                <a href="https://mpoxsp.com.br/" target="_blank" rel="noopener noreferrer" className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                  <Image
                src="/portfolio/mpoxsp-desktop.jpg"
                alt="Acessar o MPoxSP, mostrado na captura da página inicial"
                width={1320}
                height={545}
                className="h-auto w-full rounded-2xl border border-[#E7E8EA]"
              />
                </a>
              </WorkCard>
            </div>
          </div>
        </section>

        <PressRelationsSection />

        {sections.map(({ id, title, items, archive }) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24 border-t border-[#E7E8EA] py-14 md:py-20">
            <div className="container">
              <h2 id={`${id}-titulo`} className={headingClass}>{title}</h2>

              <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <WorkCard key={item.title} item={item} />
                ))}
              </div>

              {archive && (
                <div className="mt-8">
                  <MaterialLink href={archive} className={pillClass}>Mais reportagens do Valor no Drive</MaterialLink>
                </div>
              )}
            </div>
          </section>
        ))}

        <section id="curriculo-e-acervo" aria-labelledby="curriculo-e-acervo-titulo" className="scroll-mt-24 bg-[#EEF2F5] py-14 md:py-20">
          <div className="container">
            <h2 id="curriculo-e-acervo-titulo" className={headingClass}>Currículo e acervo</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <MaterialLink href={curriculo} className={pillClass}>Ver currículo (PDF)</MaterialLink>
              <MaterialLink href={acervo} className={pillClass}>Abrir acervo completo no Drive</MaterialLink>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
