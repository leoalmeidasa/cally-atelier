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
  tagline: "Peças feitas à mão com carinho.",
  instagram: "cally.atelier",

  // Caminho da foto do logo (ex.: "assets/logo.jpg"). Vazio mostra a inicial.
  logo: "",

  // DDI + DDD + número, só dígitos. Ex.: 5511999998888
  phone: "5500000000000",

  // Mensagem do botão principal
  defaultMessage: "Olá! Vim pelo Instagram da Cally Atelier e gostaria de mais informações 😊",

  // Mensagem do botão de cada produto. {produto} vira o nome do produto.
  productMessage: "Olá! Vi o produto \"{produto}\" no site da Cally Atelier e gostaria de saber mais 😊",

  products: [
    {
      name: "Produto exemplo 1",
      category: "Categoria A",
      description: "Descrição curta do produto.",
      price: "R$ 0,00",
      media: [
        // { type: "image", src: "assets/produtos/produto-1.jpg" },
        // { type: "video", src: "assets/produtos/produto-1.mp4", poster: "assets/produtos/produto-1-capa.jpg" },
      ],
    },
    {
      name: "Produto exemplo 2",
      category: "Categoria A",
      description: "Descrição curta do produto.",
      price: "",
      media: [],
    },
    {
      name: "Produto exemplo 3",
      category: "Categoria B",
      description: "Descrição curta do produto.",
      price: "",
      media: [],
    },
    {
      name: "Produto exemplo 4",
      category: "Categoria B",
      description: "Descrição curta do produto.",
      price: "",
      media: [],
    },
  ],
};
