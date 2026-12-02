# Cally Atelier — link para WhatsApp

Página estática (GitHub Pages) para usar no link da bio do Instagram
[@cally.atelier](https://www.instagram.com/cally.atelier/). Mostra um botão para o
WhatsApp e redireciona sozinha após alguns segundos.

## Configurar

Edite o bloco `CONFIG` no fim de `index.html`:

- `phone`: DDI + DDD + número, só dígitos (ex.: `5511999998888`).
- `message`: texto que já vem digitado no WhatsApp.
- `autoRedirectSeconds`: segundos até redirecionar; `0` desativa.

## Publicar no GitHub Pages

```bash
git init
git add .
git commit -m "Página de link para WhatsApp"
git branch -M main
git remote add origin git@github.com:<usuario>/cally-atelier.git
git push -u origin main
```

No GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.

O site fica em `https://<usuario>.github.io/cally-atelier/`. Cole essa URL no campo
"Site" do perfil do Instagram.
