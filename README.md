# Cally Atelier — catálogo com pedido pelo WhatsApp

Site estático (GitHub Pages) para o link da bio do Instagram
[@cally.atelier](https://www.instagram.com/cally.atelier/). Mostra os produtos com
fotos e vídeos, filtro por categoria, visualização ampliada e botão de pedido pelo
WhatsApp com o nome do produto já na mensagem.

Site: https://leoalmeidasa.github.io/cally-atelier/

## Estrutura

```
index.html            página
css/style.css         estilos
js/config.js          número, textos e lista de produtos  ← edite aqui
js/app.js             lógica (não precisa mexer)
assets/produtos/      fotos e vídeos dos produtos
```

## Adicionar produtos

1. Coloque as fotos e vídeos em `assets/produtos/`.
2. Em `js/config.js`, adicione um item em `products`:

```js
{
  name: "Bolsa de crochê",
  category: "Bolsas",
  description: "Feita à mão em fio de algodão.",
  price: "R$ 120,00",
  media: [
    { type: "image", src: "assets/produtos/bolsa-1.jpg" },
    { type: "image", src: "assets/produtos/bolsa-2.jpg" },
    { type: "video", src: "assets/produtos/bolsa.mp4", poster: "assets/produtos/bolsa-1.jpg" },
  ],
},
```

A primeira mídia aparece no card. Todas aparecem ao tocar no produto.

### Tamanho dos arquivos

- Imagem: `.jpg` ou `.webp`, ~1200 px no lado maior, até ~300 KB.
- Vídeo: `.mp4` (H.264), vertical, até ~15 s e ~5 MB, sem áudio.
- O GitHub recusa arquivos acima de 100 MB. O Pages tem limite de 1 GB por site.

Para comprimir um vídeo com `ffmpeg`:

```bash
ffmpeg -i original.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart assets/produtos/produto.mp4
```

## Outras opções em `js/config.js`

- `phone`: DDI + DDD + número, só dígitos (ex.: `5511999998888`).
- `defaultMessage`: mensagem do botão principal.
- `productMessage`: mensagem do botão de cada produto; `{produto}` vira o nome.
- `logo`: caminho da foto do logo; vazio mostra a inicial.

## Publicar alterações

```bash
git add .
git commit -m "Atualiza produtos"
git push
```

O GitHub Pages atualiza o site em 1–2 minutos.
