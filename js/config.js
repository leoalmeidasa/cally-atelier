// =====================================================================
//  CONFIGURAÇÃO DO SITE — edite só este arquivo
// =====================================================================
//
//  Fotos e vídeos: coloque os arquivos em assets/produtos/ e aponte o
//  caminho em "media". Formatos recomendados:
//    - imagem: .jpg ou .webp, ~1200px no lado maior, até ~300 KB
//    - vídeo:  .mp4 (H.264), vertical, até ~15 s e ~5 MB, sem áudio
//              (o navegador só toca sozinho vídeos sem som)
//
//  Cada produto pode ter várias mídias. A primeira aparece no card;
//  todas aparecem ao abrir o produto.
//
//  Produto sem mídia mostra um bloco provisório com a inicial do nome.
// =====================================================================

window.SITE = {
  name: "Cally Atelier",
  // Frase em letra cursiva abaixo do logo
  tagline: "Criamos lembranças que contam histórias",
  instagram: "cally.atelier",

  // Logo redondo (PNG com fundo transparente)
  logo: "assets/logo.png",

  // DDI + DDD + número, só dígitos. Ex.: 5511999998888
  phone: "5500000000000",

  // Mensagem do botão principal
  defaultMessage: "Olá! Vim pelo Instagram da Cally Atelier e gostaria de fazer uma encomenda 😊",

  // Mensagem do botão de cada produto. {produto} vira o nome do produto.
  productMessage: "Olá! Vi \"{produto}\" no catálogo da Cally Atelier e gostaria de encomendar 😊",

  // Mensagem do botão de cada trabalho realizado.
  portfolioMessage: "Olá! Vi o trabalho \"{produto}\" no site da Cally Atelier e gostaria de um parecido 😊",

  // Catálogo: produtos à venda (botão "Quero este"). Vazio esconde a seção.
  catalogEyebrow: "Encomendas abertas",
  catalogTitle: "Catálogo de Natal",
  catalogSubtitle: "Garanta os mimos de fim de ano para clientes, amigos e família.",
  products: [
    {
      name: "Caixinha Natalina com Sabonete Natura",
      category: "Caixinhas",
      description: "Caixinha \"Feliz Natal\" já com o sabonete Natura.",
      price: "R$ 15,00",
      media: [{ type: "image", src: "assets/catalogo/caixinha-sabonete-natura.jpg", alt: "Caixinha Natalina aberta com sabonete Natura" }],
    },
    {
      name: "Caixa Natalina com 4 Bis",
      category: "Caixinhas",
      description: "Caixa \"Feliz Natal\" com 4 Bis embalados: Alegria, Paz, Esperança e Amor. Pedido mínimo de 5 unidades.",
      price: "R$ 7,00 cada",
      media: [{ type: "image", src: "assets/catalogo/caixa-4-bis.jpg", alt: "Caixa Natalina vermelha com 4 Bis embalados" }],
    },
    {
      name: "Card para Batom",
      category: "Cartões",
      description: "Card \"Feliz Natal e Próspero Ano Novo\" para encaixar um chocolate Batom. Não acompanha o chocolate. Pedido mínimo de 10 unidades.",
      price: "R$ 1,00 cada",
      media: [{ type: "image", src: "assets/catalogo/card-batom.jpg", alt: "Card de Natal com Papai Noel e chocolate Batom" }],
    },
    {
      name: "Cartão + Lixa de Unha",
      category: "Cartões",
      description: "Cartão \"Gratidão pela confiança! Boas Festas!\" com lixa de unha colorida e laço. 10 un. R$ 7,00 · 20 un. R$ 12,00 · 40 un. R$ 22,00.",
      price: "A partir de R$ 7,00 (10 un.)",
      media: [{ type: "image", src: "assets/catalogo/cartao-lixa-de-unha.jpg", alt: "Cartões de Natal com ursinho e lixa de unha" }],
    },
    {
      name: "Cartão + Escovinha de Sobrancelha",
      category: "Cartões",
      description: "Cartão \"Gratidão pela confiança! Boas Festas!\" com escovinha de sobrancelha e laço. 10 un. R$ 7,00 · 20 un. R$ 12,00 · 40 un. R$ 24,00.",
      price: "A partir de R$ 7,00 (10 un.)",
      media: [{ type: "image", src: "assets/catalogo/cartao-escovinha-sobrancelha.jpg", alt: "Cartões de Natal com ursinha e escovinha de sobrancelha" }],
    },
    {
      name: "Calendário + Bala personalizada",
      category: "Calendários",
      description: "Mini calendário com bala personalizada \"Um mimo de Natal para você!\". Inclui lapela e saquinho transparente. A partir de 25 un.: R$ 3,00 cada.",
      price: "R$ 4,00 cada",
      media: [{ type: "image", src: "assets/catalogo/calendarios.jpg", alt: "Calendário com bala personalizada e Calendário 2027" }],
    },
    {
      name: "Calendário 2027",
      category: "Calendários",
      description: "Mini calendário 2027 com tema de Natal. A partir de 20 un.: R$ 2,00 cada.",
      price: "R$ 3,50 cada",
      media: [{ type: "image", src: "assets/catalogo/calendarios.jpg", alt: "Calendário com bala personalizada e Calendário 2027" }],
    },
  ],

  // Trabalhos realizados: vitrine do que o ateliê já fez (botão "Quero um assim").
  portfolio: [
    {
      name: "Kit Noite do Pijama",
      category: "Kits para festas",
      description: "Sacolinhas personalizadas, caixinha de lápis de cor e livrinho de atividades no tema da festa.",
      price: "",
      media: [
        { type: "image", src: "assets/trabalhos/kit-noite-do-pijama-1.webp", alt: "Sacolinhas, lápis de cor e livrinho do kit Noite do Pijama" },
        { type: "image", src: "assets/trabalhos/kit-noite-do-pijama-2.webp", alt: "Detalhe do kit Noite do Pijama" },
        { type: "video", src: "assets/trabalhos/kit-noite-do-pijama.mp4", poster: "assets/trabalhos/kit-noite-do-pijama-video.jpg" },
      ],
    },
    {
      name: "Caderno personalizado",
      category: "Cadernos e cadernetas",
      description: "Caderno espiral com capa exclusiva, acabamento fino e pingente. Feito com o tema e o nome que você escolher.",
      price: "",
      media: [
        { type: "video", src: "assets/trabalhos/caderno-personalizado.mp4", poster: "assets/trabalhos/caderno-personalizado.jpg" },
      ],
    },
    {
      name: "Caderneta de Saúde personalizada",
      category: "Cadernos e cadernetas",
      description: "Capa para a caderneta de saúde do bebê, com nome, ilustração e pingente.",
      price: "",
      media: [
        { type: "image", src: "assets/trabalhos/caderneta-de-saude-1.jpg", alt: "Caderneta de Saúde personalizada com capa rosa" },
        { type: "image", src: "assets/trabalhos/caderneta-de-saude-2.jpg", alt: "Outra foto da Caderneta de Saúde personalizada" },
      ],
    },
    {
      name: "Cesta personalizada",
      category: "Cestas e presentes",
      description: "Cesta única, montada de acordo com o gosto de quem vai receber. Para aniversário, café da manhã ou surpresa.",
      price: "",
      media: [
        { type: "video", src: "assets/trabalhos/cesta-personalizada.mp4", poster: "assets/trabalhos/cesta-personalizada.jpg" },
      ],
    },
  ],
};
