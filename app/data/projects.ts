import React from "react";
import Link from "next/link";

export interface MediaItem {
  type: "image" | "video" | "youtube" | "instagram";
  src: string;
  /**
   * Moldura da mídia na galeria:
   * - "wide": linha inteira, proporção de cinema (2.39:1);
   * - "full": linha inteira, 16:9;
   * - "vertical": 9:16 (Reels, Stories);
   * - "portrait": 4:5 (feed do Instagram);
   * - "contain": 4:3 sem cortar a imagem (peças com fundo transparente).
   * Sem valor, usa 16:9 com corte.
   */
  layout?: "wide" | "full" | "vertical" | "portrait" | "contain";
  /** Imagem exibida no vídeo antes do play. */
  poster?: string;
}

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  description: string | React.ReactNode;
  category: string;
  cover: string;
  media: MediaItem[];
  /** Ano do projeto. Se omitido, a página mostra 2025. */
  year?: string;
  /** Cliente. Se omitido, a página usa a primeira palavra do título. */
  client?: string;
  /** Créditos. Se omitido, a página mostra "Art Director: Hyago Yury". */
  credits?: ProjectCredit[];
}

export const projects: Project[] = [
  {
    id: "guarana-jesus-campanha",
    title: "Guaraná Jesus 95 anos - Campanha",
    description:
      "Elaboração de KV e peça conceito combinado com desdobramento e ilustração.",
    category: "Publicidade",
    cover: "/resources/Work 1/GJ-1.png",
    media: [
      { type: "image", src: "/resources/Work 1/GJ-1.png" },
      { type: "image", src: "/resources/Work 1/GJ-2.png" },
      { type: "image", src: "/resources/Work 1/GJ-3.png" },
      { type: "image", src: "/resources/Work 1/GJ-4.png" },
    ],
  },
  {
    id: "guarana-jesus-sao-joao",
    title: "Guaraná Jesus - São João",
    description:
      "Desdobramento das peças gráficas, gifs e vídeos. Criação de material offline ativado pela marca.",
    category: "Motion & Ilustração",
    cover: "/resources/Work 2/SJGJ-1.png",
    media: [
      { type: "image", src: "/resources/Work 2/SJGJ-1.png" },
      { type: "image", src: "/resources/Work 2/jesus-cacuria.png" },
      { type: "image", src: "/resources/Work 2/jesus-santoantonio.png" },
      { type: "image", src: "/resources/Work 2/boi.gif" },
      { type: "image", src: "/resources/Work 2/caxeira.gif" },
      { type: "image", src: "/resources/Work 2/tambor-de-criola.gif" },
      { type: "image", src: "/resources/Work 2/latinha-abrindo.gif" },
      { type: "video", src: "/resources/Work 2/GJSJ-video.mp4" },
      { type: "video", src: "/resources/Work 2/jesus-gifs.mp4" },
      { type: "video", src: "/resources/Work 2/jesus-latinhas.mp4" },
      { type: "video", src: "/resources/Work 2/jesus-spotify.mp4" },
      { type: "youtube", src: "https://www.youtube.com/embed/hB4ImmmDSCw" },
    ],
  },
  {
    id: "a-leiteira",
    title: "A Leiteira",
    description:
      "Construção de identidade visual específica para Leiteria Nestlé + Ninho, com enfoque no agronegócio.",
    category: "Branding",
    cover: "/resources/Work 3/leiteira-material1.png",
    media: [
      { type: "image", src: "/resources/Work 3/leiteira-material1.png" },
      { type: "image", src: "/resources/Work 3/leiteira-material2.png" },
      { type: "image", src: "/resources/Work 3/leiteira-images1.png" },
      { type: "image", src: "/resources/Work 3/leiteira-images2.png" },
      { type: "image", src: "/resources/Work 3/leiteira-logo.png" },
      { type: "image", src: "/resources/Work 3/leiteira-vinheta.gif" },
      { type: "video", src: "/resources/Work 3/vinheta-leiteira.mp4" },
    ],
  },
  {
    id: "licor-43",
    title: "Licor 43",
    description:
      "Direção de Arte e elaboração de moodboards e com enfoque em conteúdos digitais.",
    category: "Publicidade",
    cover: "/resources/Work 4/licor-garrafa.png",
    media: [
      { type: "image", src: "/resources/Work 4/licor-garrafa.png" },
      { type: "image", src: "/resources/Work 4/licor-kit.png" },
      { type: "image", src: "/resources/Work 4/licor-bau.png" },
      { type: "image", src: "/resources/Work 4/licor-copo.png" },
      { type: "image", src: "/resources/Work 4/licor-copos.png" },
      { type: "image", src: "/resources/Work 4/licor-guardanapo.png" },
      { type: "image", src: "/resources/Work 4/licor-vegano.png" },
      { type: "video", src: "/resources/Work 4/licor-bebida.mp4" },
      { type: "video", src: "/resources/Work 4/licor-caneca.mp4" },
      { type: "video", src: "/resources/Work 4/licor-tacas.mp4" },
    ],
  },
  {
    id: "becks",
    title: "Beck's",
    description:
      "Criação de identidade visual com enfoque em animação e ilustração 2D para o aniversário de 5 anos da marca.",
    category: "Eventos",
    cover: "/resources/Work 5/becks-imagem1.png",
    media: [
      { type: "image", src: "/resources/Work 5/becks-imagem1.png" },
      { type: "image", src: "/resources/Work 5/becks-imagem2.png" },
      { type: "image", src: "/resources/Work 5/becks-imagem3.png" },
      { type: "image", src: "/resources/Work 5/becks-imagem4.png" },
      { type: "video", src: "/resources/Work 5/becks-apresenta.mp4" },
      { type: "video", src: "/resources/Work 5/aconselho-atracoees.mp4" },
      { type: "video", src: "/resources/Work 5/aconselho-reviver.mp4" },
    ],
  },
  {
    id: "splenda",
    title: "Splenda",
    description:
      "Elaboração da identidade visual e criação de kits personalizados com enfoque em branding, brandlovers, macro e micro influenciadores.",
    category: "Packaging",
    cover: "/resources/Work 6/splenda-main.png",
    media: [
      { type: "image", src: "/resources/Work 6/splenda-main.png" },
      { type: "image", src: "/resources/Work 6/splenda-kv.png" },
      { type: "image", src: "/resources/Work 6/splenda-kvlovers.png" },
      { type: "image", src: "/resources/Work 6/splenda-mockups.png" },
      { type: "image", src: "/resources/Work 6/splenda-mockup-comitens.png" },
      { type: "image", src: "/resources/Work 6/splenda-mockupcarta.png" },
      { type: "image", src: "/resources/Work 6/splenda-mockupitens.png" },
      { type: "image", src: "/resources/Work 6/splenda-itens.png" },
      { type: "image", src: "/resources/Work 6/splenda-pranchas.png" },
      { type: "image", src: "/resources/Work 6/splenda-todositens.png" },
      { type: "image", src: "/resources/Work 6/carta_amarela.png" },
      { type: "image", src: "/resources/Work 6/splenda-carta-azul.png" },
    ],
  },
  {
    id: "giraffas-he-man",
    title: "Giraffas + He-Man",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que levou Mestres do Universo, uma das franquias de maior sucesso dos anos 80, para as GiraSurpresas do Giraffas. A ação celebrou a estreia do novo filme da franquia nos cinemas brasileiros, em 4 de junho.\n\nCom o conceito “Quem tem a força, prefere comida de verdade”, a dupla deu continuidade à estratégia da rede de trazer para o dia a dia dos consumidores personagens que marcaram época.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 9/giraffas-heman-kv.png",
    media: [
      { type: "image", src: "/resources/Work 9/giraffas-heman-kv.png" },
      {
        type: "video",
        src: "/resources/Work 9/giraffas-heman-cinema.mp4",
        layout: "wide",
      },
      // Trem da Alegria
      { type: "instagram", src: "https://www.instagram.com/p/DaBocyIPEUW/embed" },
      // GiraSurpresas
      { type: "instagram", src: "https://www.instagram.com/p/DYfrlfFP0NK/embed" },
    ],
  },
  {
    id: "bailinho-mara",
    title: "Bailinho Mara",
    description: React.createElement(
      React.Fragment,
      null,
      "Uma rede viva de corpos, batidas e imagens que se conectam para hackear a noite e reprogramar o futuro. Nascido do underground, o BMF atua como um território de experimentação sonora e estética, onde artistas de diferentes origens compartilham códigos próprios, remixando linguagens e transformando a pista em um campo de energia coletiva. Cada edição é um manifesto em movimento: performance, som, moda e visualidade se fundem num mesmo pulso, desenhando a arquitetura viva e pulsante da Bailly, produtora e plataforma cultural que assina o festival.",
      React.createElement("br"),
      React.createElement("br"),
      "Em 2025, o BMF_ reúne +13 atrações e nomes que simbolizam o presente e o futuro da cena eletrônica: As djs Tiana (PA), IDLIBRA (PE) e a performer UCL ORION (CE) — três potências que traduzem o espírito do evento: intenso, plural e expansivo.",
      React.createElement("br"),
      React.createElement("br"),
      "O Bailinho Mara Festival 2025 é uma realização Bailly Prod., com recursos da Lei Paulo Gustavo, do Ministério da Cultura, por meio da Secretaria Estadual de Cultura (",
      React.createElement(
        Link,
        {
          href: "https://www.instagram.com/cultura.maranhao/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline hover:opacity-70 transition-opacity",
        },
        "@cultura.maranhao"
      ),
      ") e do Governo do Estado do Maranhão (",
      React.createElement(
        Link,
        {
          href: "https://www.instagram.com/governoma/",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "underline hover:opacity-70 transition-opacity",
        },
        "@governoma"
      ),
      ")."
    ),
    category: "Eventos",
    cover: "/resources/Work 7/art-6.gif",
    media: [
      { type: "image", src: "/resources/Work 7/art-6.gif" },
      { type: "image", src: "/resources/Work 7/art-1.png" },
      { type: "image", src: "/resources/Work 7/art-2.gif" },
      { type: "image", src: "/resources/Work 7/art-3.gif" },
      { type: "image", src: "/resources/Work 7/art-5.gif" },
      { type: "image", src: "/resources/Work 7/art-7.gif" },
      { type: "image", src: "/resources/Work 7/art-8.gif" },
      { type: "image", src: "/resources/Work 7/art-9.gif" },
    ],
  },
  {
    id: "la-madre",
    title: "La Madre",
    description:
      "A agência La Madre, fundada por André Marino e sediada na capital de São Paulo, é uma hub criativa que se destaca por seu trabalho colaborativo e abordagem inovadora. Com uma equipe talentosa e multidisciplinar, a La Madre atende uma variedade de agências e marcas, oferecendo soluções criativas e estratégicas para os desafios de branding, marketing e comunicação.\n\nDesenvolver uma nova identidade de marca é um processo emocionante e crucial para manter a relevância e a diferenciação no mercado.",
    category: "Branding",
    cover: "/resources/Work 8/45d62d196527723.6621865fad712.png",
    media: [
      { type: "image", src: "/resources/Work 8/45d62d196527723.6621865fad712.png" },
      { type: "image", src: "/resources/Work 8/5bd4b1196527723.6621865faa9d7.png" },
      { type: "image", src: "/resources/Work 8/5d3de6196527723.6621865fac690.png" },
      { type: "image", src: "/resources/Work 8/63923a196527723.6621865fa987d.png" },
      { type: "image", src: "/resources/Work 8/65a6cd196527723.66212e8ce866f.png" },
      { type: "image", src: "/resources/Work 8/6762b1196527723.6621865657fae.png" },
      { type: "image", src: "/resources/Work 8/7b04e0196527723.6621865fabf26.png" },
      { type: "image", src: "/resources/Work 8/88ba81196527723.6621865fab46e.png" },
      { type: "image", src: "/resources/Work 8/a156e6196527723.66212e8ce7d24.png" },
      { type: "image", src: "/resources/Work 8/ce01ee196527723.6621865fa8707.png" },
      { type: "image", src: "/resources/Work 8/d1ba8a196527723.6621865fa8fb3.png" },
      { type: "image", src: "/resources/Work 8/e98b6d196527723.662196ce1b716.png" },
      { type: "video", src: "/resources/Work 8/Creative La Madre.mp4" },
    ],
  },
  {
    id: "giraffas-ancho",
    title: "Giraffas + Ancho",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que levou o clima da Copa do Mundo para o cardápio do Giraffas.\n\nCom o conceito “Seleção de verdade”, a dupla tratou os novos pratos como os titulares da rede. Bisteca Suína, Churrasco de Ancho e Bife Ancho entraram em campo como reforços do time, unindo a paixão do brasileiro pelo futebol e pela comida de verdade.\n\nA campanha se desdobrou em peças para redes sociais, mídia off e materiais de ponto de venda, como o cardápio dos restaurantes.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 10/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 10/cover.jpg" },
      { type: "video", src: "/resources/Work 10/ancho-emcampo-reels.mp4", layout: "vertical", poster: "/resources/Work 10/ancho-emcampo-reels-poster.jpg" },
      { type: "video", src: "/resources/Work 10/ancho-churrasquito-bisteca.mp4", layout: "portrait", poster: "/resources/Work 10/ancho-churrasquito-bisteca-poster.jpg" },
    ],
  },
  {
    id: "giraffas-leite-moca",
    title: "Giraffas + Leite Moça",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que lançou a parceria entre o Giraffas e a Nestlé: uma linha de sobremesas feitas com Leite Moça, disponível nos restaurantes da rede em todo o Brasil.\n\nA linha teve três opções, o Sundae, a Casquinha Recheada e o Milk-shake. Todas combinavam sorvete, leite condensado Moça e morangos em calda. O lançamento fez parte do movimento de inovação do Giraffas, que vinha ampliando suas parcerias com marcas conhecidas do público para transformar produtos familiares em pausas doces, rápidas e acessíveis.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 11/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 11/cover.jpg" },
      { type: "video", src: "/resources/Work 11/leite-moca-estetica.mp4", layout: "vertical", poster: "/resources/Work 11/leite-moca-estetica-poster.jpg" },
      { type: "image", src: "/resources/Work 11/leite-moca-kv.jpg", layout: "vertical" },
    ],
  },
  {
    id: "giraffas-passatempo",
    title: "Giraffas + Passatempo",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que lançou a parceria entre o Giraffas e o Passatempo, tradicional biscoito da Nestlé presente na infância de muitos brasileiros.\n\nA linha trouxe três sobremesas exclusivas: Casquinha Recheada, Sundae e Milk-Shake. Todas levavam a tradicional massa de baunilha do Giraffas, calda de chocolate e, para finalizar, biscoito Passatempo.\n\nA dupla apostou na memória afetiva do biscoito para criar uma experiência divertida, capaz de conversar com todas as idades e trazer de volta o gostinho da infância.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 12/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 12/cover.jpg" },
      { type: "video", src: "/resources/Work 12/passatempo-tacabando.mp4", layout: "vertical", poster: "/resources/Work 12/passatempo-tacabando-poster.jpg" },
      { type: "video", src: "/resources/Work 12/passatempo-tela-final.mp4", layout: "vertical", poster: "/resources/Work 12/passatempo-tela-final-poster.jpg" },
    ],
  },
  {
    id: "giraffas-acao-oscar",
    title: "Giraffas - Ação Oscar",
    description:
      "Analê Garcia e Yury assinaram a criação da ação que conectou o Giraffas a um dos assuntos mais comentados do país: a indicação de O Agente Secreto ao Oscar.\n\nCom o conceito “O Brasil tem o molho e o Giraffas tem a melhor maionese do Brasil”, a dupla aproveitou o orgulho nacional em torno do filme para colocar em destaque um dos produtos mais queridos da rede. A ação teve influenciadores, uma promoção especial da maionese e vídeo hero que rodou em diversos veículos de mídia.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 16/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 16/cover.jpg" },
      { type: "image", src: "/resources/Work 16/oscar-maionese-cortina.jpg", layout: "portrait" },
      { type: "image", src: "/resources/Work 16/oscar-agente-ganha.jpg", layout: "portrait" },
    ],
  },
  {
    id: "giraffas-estrela",
    title: "Giraffas + Estrela",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que uniu o Giraffas à Estrela, uma das fabricantes de brinquedos mais tradicionais do Brasil. A parceria levou jogos clássicos para os combos infantis como brindes exclusivos.\n\nA coleção reuniu seis itens inspirados em brinquedos que marcaram a infância de muitas gerações: Mini Genius, Cara a Cara, Pula Pirata (com a mascote do Giraffas no papel do pirata), Cai Não Cai, Tapa Certo e Aquaplay.\n\nO destaque foi o Cara a Cara. As cartinhas do jogo traziam os nomes de colaboradores com mais de dez anos de Giraffas, uma homenagem a quem ajudou a construir a história da rede ao longo das últimas décadas.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 15/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 15/cover.jpg" },
      { type: "image", src: "/resources/Work 15/estrela-pula-pirata.png", layout: "contain" },
      { type: "image", src: "/resources/Work 15/estrela-cara-a-cara.png", layout: "contain" },
      { type: "image", src: "/resources/Work 15/estrela-mini-genius.png", layout: "contain" },
      { type: "image", src: "/resources/Work 15/estrela-tapa-certo.png", layout: "contain" },
      { type: "image", src: "/resources/Work 15/estrela-aquaplay.png", layout: "contain" },
    ],
  },
  {
    id: "giraffas-de-volta-para-o-futuro",
    title: "Giraffas + De Volta para o Futuro",
    description:
      "Analê Garcia e Yury assinaram a criação da campanha que lançou a coleção de GiraSurpresas do Giraffas inspirada em De Volta para o Futuro, uma das histórias mais icônicas da cultura pop.\n\nA dupla partiu do conceito “De Volta para o Futuro: viaje no tempo com o Giraffas” e apostou na nostalgia e no universo da trilogia. A campanha conversou com quem cresceu assistindo aos filmes e guardava memórias afetivas deles, e também convidou novos fãs a entrar nessa história.\n\nPara levar a viagem no tempo ao público, a campanha teve ativações digitais e ação com influenciadores, além de sustentação off.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 13/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 13/cover.jpg" },
      { type: "video", src: "/resources/Work 13/dvpf-ligue.mp4", layout: "vertical", poster: "/resources/Work 13/dvpf-ligue-poster.jpg" },
      { type: "video", src: "/resources/Work 13/dvpf-maquina-do-futuro.mp4", layout: "vertical", poster: "/resources/Work 13/dvpf-maquina-do-futuro-poster.jpg" },
      { type: "video", src: "/resources/Work 13/dvpf-pause.mp4", layout: "vertical", poster: "/resources/Work 13/dvpf-pause-poster.jpg" },
      { type: "video", src: "/resources/Work 13/dvpf-de-volta-ao-passado.mp4", layout: "vertical", poster: "/resources/Work 13/dvpf-de-volta-ao-passado-poster.jpg" },
    ],
  },
  {
    id: "giraffas-oportunidades",
    title: "Oportunidades",
    description:
      "Com uma visão social first e de always on, Analê Garcia e Yury transformaram datas e assuntos do momento em conteúdo para o Giraffas, como o Dia do Orgulho, o show da Shakira em Copacabana, o Dia das Mães e a Copa do Mundo.\n\nO resultado foi uma marca presente no dia a dia do público, conectada ao que estava acontecendo e pronta para aproveitar cada momento.",
    category: "Publicidade",
    year: "2026",
    client: "Giraffas",
    credits: [
      { role: "Agência", name: "Baila" },
      { role: "Direção Criativa", name: "Paulo Pejon e Sidão Freitas" },
      { role: "Criação", name: "Analê Garcia e Yury" },
    ],
    cover: "/resources/Work 14/cover.jpg",
    media: [
      { type: "image", src: "/resources/Work 14/cover.jpg" },
      { type: "video", src: "/resources/Work 14/dia-das-maes.mp4", layout: "vertical", poster: "/resources/Work 14/dia-das-maes-poster.jpg" },
      { type: "video", src: "/resources/Work 14/dia-do-orgulho.mp4", layout: "vertical", poster: "/resources/Work 14/dia-do-orgulho-poster.jpg" },
      { type: "image", src: "/resources/Work 14/dia-dos-namorados.jpg", layout: "portrait" },
      { type: "instagram", src: "https://www.instagram.com/p/DbBNl6ykQGu/embed" },
    ],
  },
];

export const clients = [
  { name: "Guaraná Jesus", logo: "/resources/brand-jesus.png" },
  { name: "Beck's", logo: "/resources/brand-becks.png" },
  { name: "Licor 43", logo: "/resources/brand-licor43.png" },
  { name: "Splenda", logo: "/resources/brand-splenda.png" },
  { name: "Nestlé", logo: "/resources/brand-nestle.png" },
];

// Helper function to get project by id
export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

// Helper function to get other projects (excluding current)
export function getOtherProjects(currentId: string, limit: number = 3): Project[] {
  return projects.filter((project) => project.id !== currentId).slice(0, limit);
}
