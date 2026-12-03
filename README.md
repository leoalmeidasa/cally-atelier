# Cally Atelier — catálogo com pedido pelo WhatsApp

Site estático (GitHub Pages) para o link da bio do Instagram
[@cally.atelier](https://www.instagram.com/cally.atelier/). Mostra os produtos com
fotos e vídeos, filtro por categoria, visualização ampliada e botão de pedido pelo
WhatsApp com o nome do produto já na mensagem.

Site: https://www.callyatelier.com.br/

## Identidade visual

Tirada do logo do perfil (`assets/logo.png`).

| Uso | Cor |
|---|---|
| Fundo (creme do logo) | `#FCE7D1` |
| Texto e botões (marrom do "Cally") | `#5B2D10` |
| Detalhes (dourado) | `#E4AC53` |
| Preços (dourado escuro, legível) | `#B9822F` |

Fontes: Playfair Display (títulos), Great Vibes (frases cursivas), Montserrat (texto).
Elementos: moldura dourada fina e linha com coração, como nas artes do ateliê.
As cores ficam em variáveis no topo de `css/style.css`.

## Estrutura

```
index.html            página
css/style.css         estilos
js/config.js          número, textos e lista de produtos  ← edite aqui
js/app.js             lógica (não precisa mexer)
assets/catalogo/      artes dos produtos à venda
assets/trabalhos/     fotos e vídeos de trabalhos já feitos
```

## Adicionar produtos

1. Coloque as fotos e vídeos em `assets/catalogo/` (produtos à venda) ou `assets/trabalhos/` (trabalhos já feitos, lista `portfolio`).
2. Em `js/config.js`, adicione um item em `products`:

```js
{
  name: "Bolsa de crochê",
  category: "Bolsas",
  description: "Feita à mão em fio de algodão.",
  price: "R$ 120,00",
  media: [
    { type: "image", src: "assets/catalogo/bolsa-1.jpg" },
    { type: "image", src: "assets/catalogo/bolsa-2.jpg" },
    { type: "video", src: "assets/catalogo/bolsa.mp4", poster: "assets/catalogo/bolsa-1.jpg" },
  ],
},
```

A primeira mídia aparece no card. Todas aparecem ao tocar no produto.

### Preço e formulário de pedido

"Quero este" abre um formulário: quantidade, personalização, nome, data de
retirada e observações. O ateliê trabalha só com retirada. O site calcula o total e monta a mensagem
para o WhatsApp com um código de pedido (ex.: `#CA261203-K7P`), útil para controlar
as vendas.

O cálculo usa o campo `pricing` de cada produto:

```js
pricing: { unit: 15 }                                  // R$ 15,00 cada
pricing: { unit: 7, min: 5 }                           // mínimo de 5 unidades
pricing: { unit: 4, tiers: [{ from: 25, unit: 3 }] }   // R$ 3,00 cada a partir de 25
pricing: { packs: [{ qty: 10, price: 7 }, { qty: 20, price: 12 }] }  // pacotes
```

Sem `pricing`, o formulário vira pedido de orçamento (sem total). É o caso dos
trabalhos realizados ("Quero um assim").

### Tamanho dos arquivos

- Imagem: `.jpg` ou `.webp`, ~1200 px no lado maior, até ~300 KB.
- Vídeo: `.mp4` (H.264), vertical, até ~15 s e ~5 MB, sem áudio.
- O GitHub recusa arquivos acima de 100 MB. O Pages tem limite de 1 GB por site.

Para comprimir um vídeo com `ffmpeg`:

```bash
ffmpeg -i original.mp4 -vf "scale=720:-2" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart assets/catalogo/produto.mp4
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

`js/config.js` e `js/app.js` sempre carregam a versão mais nova. Ao mudar
`css/style.css`, troque o `?v=` no `index.html` para os navegadores baixarem o novo
estilo (senão podem usar o antigo por até 10 minutos).
