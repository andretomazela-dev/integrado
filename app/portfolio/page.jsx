import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Portfólio | André Tomazela",
  description: "Reportagens, campanhas e projetos editoriais de André Tomazela.",
};

const acervo = "https://drive.google.com/drive/folders/1ZSttp2dvNJzzaAQVb8IXh6YnRX-i0CcB";
const curriculo = "https://drive.google.com/file/d/1FdpjKVigfv5LI7KbOtG394cW_SrfNU_b/view?usp=drivesdk";

const sections = [
  {
    id: "valor",
    title: "Valor Econômico",
    items: [
      {
        title: "Clima encarece prêmios e muda lógica do resseguro",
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
    id: "genero",
    title: "Gênero e Número",
    items: [
      {
        title: "Idosos LGBTQIA+ são empurrados de volta para o armário",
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
        links: [
          {
            title: "Edição 6 (PDF)",
            url: "https://drive.google.com/file/d/1BT3oD0bdoWfumyvCAsJNAODJjXoDHkmP/view?usp=drivesdk"
          }
        ]
      },
      {
        title: "Revista BB Com VC",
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

const headingClass = "text-[28px] tracking-[-0.03em] font-[750] text-[#0F172A]";
const pillClass = "inline-flex items-center rounded-full border border-[#D9DDE3] bg-white px-5 py-2.5 text-[11px] uppercase tracking-[0.08em] text-[#64748B] transition hover:border-[#FF4D00] hover:text-[#FF4D00]";

function MaterialLink({ href, children, className = "text-[14px] font-medium text-[#FF4D00] hover:underline" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Header />

      <main className="bg-[#F7F7F5] text-[#0F172A]">
        <section className="container pt-16 pb-14 md:pt-20 md:pb-16">
          <span className="text-[10px] uppercase tracking-[0.24em] text-[#FF4D00] font-semibold">
            Portfólio
          </span>
          <div className="mt-5 max-w-3xl">
            <h1 className="text-[34px] md:text-[48px] leading-[1.02] tracking-[-0.05em] font-[750] text-[#0F172A]">
              Reportagens, campanhas e projetos editoriais
            </h1>
          </div>

          <nav aria-label="Seções do portfólio" className="mt-10 flex flex-wrap gap-3">
            {sections.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className={pillClass}>{title}</a>
            ))}
            <a href="#curriculo-e-acervo" className={pillClass}>Currículo e acervo</a>
          </nav>
        </section>

        {sections.map(({ id, title, items, archive }) => (
          <section key={id} id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-24 border-t border-[#E7E8EA] py-14 md:py-20">
            <div className="container">
              <h2 id={`${id}-titulo`} className={headingClass}>{title}</h2>

              <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => (
                  <article key={item.title} className="flex min-w-0 flex-col rounded-[28px] border border-[#E7E8EA] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                    {item.year && (
                      <span className="mb-5 text-[10px] uppercase tracking-[0.14em] text-[#64748B]">{item.year}</span>
                    )}
                    <h3 className="text-[18px] md:text-[20px] leading-[1.15] tracking-[-0.03em] font-[720] text-[#0F172A]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-5 text-[15px] leading-[1.85] text-[#475569]">{item.description}</p>
                    )}
                    <ul className="mt-auto space-y-2 pt-7">
                      {item.links.map(({ url, title: label }) => (
                        <li key={url}><MaterialLink href={url}>{label}</MaterialLink></li>
                      ))}
                    </ul>
                  </article>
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
