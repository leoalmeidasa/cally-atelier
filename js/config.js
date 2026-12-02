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
  tagline: "Papelaria & Personalizados. Criamos lembranças que contam histórias.",
  instagram: "cally.atelier",

  // Caminho da foto do logo (ex.: "assets/logo.jpg"). Vazio mostra a inicial.
  logo: "assets/logo.jpg",

  // DDI + DDD + número, só dígitos. Ex.: 5511999998888
  phone: "5500000000000",

  // Mensagem do botão principal
  defaultMessage: "Olá! Vim pelo Instagram da Cally Atelier e gostaria de fazer uma encomenda 😊",

  // Mensagem do botão de cada produto. {produto} vira o nome do produto.
  productMessage: "Olá! Vi \"{produto}\" no catálogo da Cally Atelier e gostaria de encomendar 😊",

  products: [
    {
      name: "Kit Noite do Pijama",
      category: "Kits para festas",
      description: "Sacolinhas personalizadas, caixinha de lápis de cor e livrinho de atividades no tema da festa.",
      price: "",
      media: [
        { type: "image", src: "assets/produtos/kit-noite-do-pijama-1.webp", alt: "Sacolinhas, lápis de cor e livrinho do kit Noite do Pijama" },
        { type: "image", src: "assets/produtos/kit-noite-do-pijama-2.webp", alt: "Detalhe do kit Noite do Pijama" },
        { type: "video", src: "assets/produtos/kit-noite-do-pijama.mp4", poster: "assets/produtos/kit-noite-do-pijama-video.jpg" },
      ],
    },
    {
      name: "Caderno personalizado",
      category: "Cadernos e cadernetas",
      description: "Caderno espiral com capa exclusiva, acabamento fino e pingente. Feito com o tema e o nome que você escolher.",
      price: "",
      media: [
        { type: "video", src: "assets/produtos/caderno-personalizado.mp4", poster: "assets/produtos/caderno-personalizado.jpg" },
      ],
    },
    {
      name: "Caderneta de Saúde personalizada",
      category: "Cadernos e cadernetas",
      description: "Capa para a caderneta de saúde do bebê, com nome, ilustração e pingente.",
      price: "",
      media: [
        { type: "image", src: "assets/produtos/caderneta-de-saude-1.jpg", alt: "Caderneta de Saúde personalizada com capa rosa" },
        { type: "image", src: "assets/produtos/caderneta-de-saude-2.jpg", alt: "Outra foto da Caderneta de Saúde personalizada" },
      ],
    },
    {
      name: "Cesta personalizada",
      category: "Cestas e presentes",
      description: "Cesta única, montada de acordo com o gosto de quem vai receber. Para aniversário, café da manhã ou surpresa.",
      price: "",
      media: [
        { type: "video", src: "assets/produtos/cesta-personalizada.mp4", poster: "assets/produtos/cesta-personalizada.jpg" },
      ],
    },
  ],
};
