import { useEffect, useState } from 'react'
import './App.css'

const assetPath = (fileName: string) => `${import.meta.env.BASE_URL}${fileName}`

const talhaoScreens = [
  { src: assetPath('talhao_tela_inicio.png'), title: 'Tela inicial', description: 'Resumo financeiro da propriedade' },
  { src: assetPath('talhao_tela_lancamentos.png'), title: 'Lançamentos', description: 'Receitas e despesas organizadas' },
  { src: assetPath('talhao_tela_novo_lancamento.png'), title: 'Novo lançamento', description: 'Registro simples de movimentações' },
  { src: assetPath('talhao_tela_categorias_nota.png'), title: 'Categorias e nota', description: 'Detalhes da nota fiscal' },
  { src: assetPath('talhao_tela_relatorios.png'), title: 'Relatórios', description: 'Acompanhamento por mês e categoria' },
  { src: assetPath('talhao_tela_mais.png'), title: 'Mais', description: 'Configurações da propriedade' },
]

const projectData = {
  talhao: {
    number: '01',
    title: 'Talhão',
    status: 'Em desenvolvimento',
    summary: 'O Talhão é um aplicativo de gestão financeira rural desenvolvido para simplificar a administração de pequenas e médias propriedades. A proposta é transformar tarefas que normalmente exigem planilhas, anotações e controles manuais em uma experiência digital simples, intuitiva e acessível. Desenvolvido com React Native e Expo, o aplicativo oferece funcionalidades para controle de receitas e despesas, gerenciamento de categorias, fornecedores, clientes, máquinas, veículos e serviços. Um dos seus diferenciais é a utilização de tecnologia OCR para leitura e interpretação de notas fiscais, facilitando o registro de informações e reduzindo o trabalho manual do produtor. O projeto tem como principal objetivo a simplicidade: apresentar informações financeiras de forma clara, organizar processos e permitir que o produtor tenha controle sobre sua propriedade sem precisar lidar com sistemas complexos. Mais do que digitalizar a gestão rural, o Talhão busca tornar a tecnologia uma ferramenta prática no dia a dia do campo.',
    role: 'Produto, interface e desenvolvimento full-stack.',
    technologies: ['React', 'TypeScript', 'Supabase'],
  },
  etiquetas: {
    number: '02',
    title: 'Sistema de etiquetas',
    status: 'Concluído',
    summary: 'Projeto desenvolvido para apoiar a identificação de produtos, o controle de entradas e saídas de estoque e o balanço dos itens. Os dados são obtidos a partir de uma planilha Excel exportada diretamente do banco de dados do sistema do cliente.',
    role: 'Automação, integração e testes em produção.',
    technologies: ['HTML', 'Python'],
  },
}

function ProjectCaseStudy({ projectKey }: { projectKey: keyof typeof projectData }) {
  const project = projectData[projectKey]
  const [activeScreen, setActiveScreen] = useState(0)

  useEffect(() => {
    if (projectKey !== 'talhao') return

    const interval = window.setInterval(() => {
      setActiveScreen((current) => (current + 1) % talhaoScreens.length)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [projectKey])

  const goToScreen = (direction: number) => {
    setActiveScreen((current) => (current + direction + talhaoScreens.length) % talhaoScreens.length)
  }

  return (
    <main className="case-study">
      <header>
        <a href="/">AG</a>
        <nav>
          <a href="/#inicio">Início</a>
          <a href="/#projetos">Projetos</a>
          <a href="/#sobre">Sobre</a>
          <a href="/#contato">Contato</a>
        </nav>
      </header>
      <a href="/" className="case-study-home-link">← Página inicial</a>
      <section className="case-study-content">
        <div>
          <span className="projeto-status">{project.status}</span>
          <h1>{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>
          <p className="case-study-role"><strong>Meu papel</strong>{project.role}</p>
          <div className="projeto-tecnologias">
            {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
        </div>
        <div className={`projeto-visual case-study-preview mockup-${projectKey}`}>
          {projectKey === 'talhao' ? (
            <>
              <div className="mockup-topbar"><span>talhao</span><span>•••</span></div>
              <div className="talhao-carousel" aria-label="Galeria de telas do aplicativo Talhão">
                <div className="talhao-carousel-stage">
                  <img
                    key={talhaoScreens[activeScreen].src}
                    className="talhao-carousel-image"
                    src={talhaoScreens[activeScreen].src}
                    alt={`${talhaoScreens[activeScreen].title}: ${talhaoScreens[activeScreen].description}`}
                  />
                  <button className="talhao-carousel-button talhao-carousel-button-prev" type="button" onClick={() => goToScreen(-1)} aria-label="Imagem anterior">‹</button>
                  <button className="talhao-carousel-button talhao-carousel-button-next" type="button" onClick={() => goToScreen(1)} aria-label="Próxima imagem">›</button>
                </div>
                <div className="talhao-carousel-caption">
                  <div>
                    <strong>{talhaoScreens[activeScreen].title}</strong>
                    <span>{talhaoScreens[activeScreen].description}</span>
                  </div>
                  <span className="talhao-carousel-counter">{String(activeScreen + 1).padStart(2, '0')} / {String(talhaoScreens.length).padStart(2, '0')}</span>
                </div>
                <div className="talhao-carousel-dots" role="tablist" aria-label="Selecionar tela">
                  {talhaoScreens.map((screen, index) => (
                    <button
                      key={screen.src}
                      className={index === activeScreen ? 'is-active' : ''}
                      type="button"
                      role="tab"
                      aria-selected={index === activeScreen}
                      aria-label={`Exibir ${screen.title}`}
                      onClick={() => setActiveScreen(index)}
                    />
                  ))}
                </div>
              </div>
              <div className="mockup-grafico"><i></i><i></i><i></i><i></i><i></i><i></i></div>
            </>
          ) : (
            <>
              <img className="etiquetas-imagem" src="/sistema%20etiqueta.png" alt="Sistema de etiquetas" />
            </>
          )}
        </div>
      </section>
    </main>
  )
}

function App() {
  const projectKey = new URLSearchParams(window.location.search).get('projeto') as keyof typeof projectData | null
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const sections = ['inicio', 'projetos', 'sobre', 'contato']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

      if (visibleSections[0]) setActiveSection(visibleSections[0].target.id)
    }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  if (projectKey && projectData[projectKey]) {
    return <ProjectCaseStudy projectKey={projectKey} />
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#171917]">
      <header className="flex items-center justify-between px-8 py-8 md:px-20">
        <a href="#" className="text-3xl font-bold tracking-tighter text-[#155c3b]">
          AG
        </a>
        <nav className="flex gap-6 text-sm md:gap-10">
          <a className={activeSection === 'inicio' ? 'nav-active' : ''} aria-current={activeSection === 'inicio' ? 'location' : undefined} href="#inicio">Início</a>
          <a className={activeSection === 'projetos' ? 'nav-active' : ''} aria-current={activeSection === 'projetos' ? 'location' : undefined} href="#projetos">Projetos</a>
          <a className={activeSection === 'sobre' ? 'nav-active' : ''} aria-current={activeSection === 'sobre' ? 'location' : undefined} href="#sobre">Sobre</a>
          <a className={activeSection === 'contato' ? 'nav-active' : ''} aria-current={activeSection === 'contato' ? 'location' : undefined} href="#contato">Contato</a>
        </nav> 
      </header>
 
      <section id="inicio" className="relative flex min-h-[80vh] items-center overflow-hidden px-8 md:px-20">
        <span
          className="pointer-events-none absolute right-[-20px] text-[300px] font-bold text-transparent opacity-40 md:right-20 md:text-[480px]"
          style={{ WebkitTextStroke: '1px #155c3b' }}
        >
          AG
        </span>

        <div className="relative z-10 max-w-3xl">
          <p className="mb-8 text-sm uppercase tracking-[0.3em]">Desenvolvedor de Sistemas ·</p>
          <h1 className="text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
            Augustho
            <span className="block text-[#155c3b]">Guilherme</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg text-gray-600 md:text-xl">
            Desenvolvimento de sistemas, automação e soluções para problemas reais.
          </p>
          <div className="mt-10 flex gap-4">
            <a href="#projetos" className="rounded-md bg-[#155c3b] px-7 py-4 text-white transition hover:bg-[#10482e]">
              Ver projetos →
            </a>
            <a href="#sobre" className="rounded-md border border-gray-500 px-7 py-4 transition hover:bg-gray-100">
              Sobre mim
            </a>
          </div>
          <div className="tecnologias">
            <p className="p-1px text-4xl text-[#155c3b]">
              TECNOLOGIAS
            </p>
          </div>
          <div>
            <img height={42} width={42} src="/database.png" alt="" />
            <img height={42} width={42} src="/javascript.png" alt="" />
            <img height={42} width={42} src="/python.png" alt="" />
            <img height={42} width={42} src="/react.png" alt="" />
            <img height={42} width={42} src="/supabase.png" alt="" />
            <img height={42} width={42} src="/typescript.png" alt="" />
          </div>
        </div>
      </section>
      <section id="projetos" className="px-8 md:px-20">
        <div className="projetos-intro">
          <div>
            <p className="section-label">PROJETOS</p>
            <h2>Projetos</h2>
            <p className="section-subtitle">Estudos de caso</p>
          </div>
          <p className="projetos-description">Soluções reais desenvolvidas para resolver problemas práticos.</p>
        </div>
        <div className="projetos-lista">
          <article className="projeto-item">
            <span className="projeto-numero">01</span>
            <div className="projeto-visual mockup-talhao" aria-label="Prévia do dashboard Talhão">
              <img className="talhao-imagem" src="/talhao.png" alt="Ícone agrícola do projeto Talhão" />
            </div>
            <div className="projeto-conteudo">
              <span className="projeto-status">Em desenvolvimento</span>
              <h3>Talhão</h3>
              <p>Gestão financeira rural.</p>
              <small>Meu papel: produto, interface e desenvolvimento full-stack.</small>
              <div className="projeto-tecnologias"><span>React</span><span>TypeScript</span><span>Supabase</span></div>
            </div>
            <a href="?projeto=talhao" className="projeto-link">Ver estudo de caso <span>→</span></a>
          </article>
          <article className="projeto-item">
            <span className="projeto-numero">02</span>
            <div className="projeto-visual mockup-etiquetas" aria-label="Prévia do sistema de etiquetas">
              <img className="etiquetas-imagem" src="/etiquetas-sem-fundo.png" alt="Prévia do sistema de etiquetas" />
            </div>
            <div className="projeto-conteudo">
              <span className="projeto-status projeto-status-pronto">Conclu&iacute;do</span>
              <h3>Sistema de etiquetas</h3>
              <p>Identificação de produtos e controle de entradas, saídas e balanço de estoque.</p>
              <small>Meu papel: automa&ccedil;&atilde;o, integra&ccedil;&atilde;o e testes em produ&ccedil;&atilde;o.</small>
              <div className="projeto-tecnologias"><span>HTML</span><span>Python</span></div>
            </div>
            <a href="?projeto=etiquetas" className="projeto-link">Ver estudo de caso <span>→</span></a>
          </article>
        <p>
          Soluções reais desenvolvidas para resolver prblemas praticos.
        </p>
        </div>
      </section>
      <section id="sobre" className="sobre-secao px-8 md:px-20">
        <div className="sobre-conteudo">
          <p className="section-label">SOBRE MIM</p>
          <h2>Sobre <span>mim</span></h2>
          <p>Sou formado em Tecnico em Informática e estudante de <span className="texto-sem-quebra">Sistemas de Informação</span>, interessado em desenvolvimento de aplicações, automação e soluções que resolvem problemas reais.</p>
          <p>Gosto de transformar ideias em sistemas funcionais, com foco em aprendizado contínuo e evolução técnica.</p>
        </div>

        <div className="tecnologias-lista">
          <p className="section-label">TECNOLOGIAS</p>
          <div><strong>Front-end</strong><span>React, TypeScript, JavaScript, HTML, CSS</span></div>
          <div><strong>Back-end</strong><span>Python, Node.js</span></div>
          <div><strong>Dados</strong><span>SQL, Supabase</span></div>
        </div>
      </section>

      <section id="contato" className="contato-secao px-8 md:px-20">
        <p className="section-label">CONTATO</p>
        <div className="contato-grid">
          <div>
            <h2>Vamos <span>conversar.</span></h2>
            <p>Estou aberto a oportunidades de estágio, projetos ou parcerias na área de tecnologia.</p>
            <a href="mailto:augusthogoncalves@gmail.com" className="contato-botao">✉ &nbsp; Entrar em contato</a>
          </div>
          <div className="contato-links">
            <a className="contato-github-final" href="https://github.com/AugusthoGG" target="_blank" rel="noreferrer">
              <strong aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img" aria-label="GitHub"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.13c-3.18.69-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17a10.9 10.9 0 0 1 5.7 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.39-2.68 5.35-5.23 5.64.41.35.77 1.04.77 2.1v3.12c0 .3.21.66.79.55A11.3 11.3 0 0 0 12 .7Z" /></svg>
              </strong>
              GitHub <span aria-hidden="true">&#8599;</span>
            </a>
            <a className="contato-instagram-novo" href="https://www.instagram.com/augustho_guilherme?evlk=MW11ZXVibml5b3N2eA%3D%3D" target="_blank" rel="noreferrer">
              <strong aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img" aria-label="Instagram"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
              </strong>
              Instagram <span aria-hidden="true">&#8599;</span>
            </a>
            <a className="contato-github-novo" href="https://github.com/AugusthoGG" target="_blank" rel="noreferrer">
              <strong aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img" aria-label="GitHub"><path fill="currentColor" d="M12 .7a11.3 11.3 0 0 0-3.58 22.02c.57.1.78-.25.78-.55v-2.13c-3.18.69-3.85-1.34-3.85-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.17a10.9 10.9 0 0 1 5.7 0c2.17-1.48 3.13-1.17 3.13-1.17.62 1.57.23 2.73.11 3.02.73.8 1.18 1.82 1.18 3.07 0 4.39-2.68 5.35-5.23 5.64.41.35.77 1.04.77 2.1v3.12c0 .3.21.66.79.55A11.3 11.3 0 0 0 12 .7Z" /></svg>
              </strong>
              GitHub <span>â†—</span>
            </a>
            <a className="contato-instagram" href="https://www.instagram.com/augustho_guilherme?evlk=MW11ZXVibml5b3N2eA%3D%3D" target="_blank" rel="noreferrer">
              <strong aria-hidden="true">
                <svg viewBox="0 0 24 24" role="img" aria-label="Instagram"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
              </strong>
              Instagram · Brasil <span>â†—</span>
            </a>
            <a href="https://github.com/AugusthoGG" target="_blank" rel="noreferrer"><strong>●</strong> GitHub <span>↗</span></a>
            <a href="https://www.linkedin.com/in/augustho-gon%C3%A7alves-373a4235a/" target="_blank" rel="noreferrer"><strong>in</strong> LinkedIn <span>↗</span></a>
            <a href="mailto:augusthogoncalves@gmail.com"><strong>✉</strong> E-mail <span>↗</span></a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
