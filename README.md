# Sensé Perfumes — Monstruário (Catálogo)

Projeto estático (HTML + CSS + JS) com:
- **index.html**: catálogo com cards + busca + **modal de expansão** (sem sair da tela)
- **contato.html**: formulário de contato (envio demo)
- Botão flutuante de **WhatsApp**
- Rodapé com links e copy: **"O site foi desenvolvido por Suellen Santana."**
- Espaços reservados para **publicidade**
- Dados dos produtos em JSON local: `data/products.json`

## Estrutura
- `css/styles.css` — estilos
- `js/app.js` — catálogo + modal
- `js/data.js` — loader de JSON + helpers
- `data/products.json` — base de produtos (links de compra, notas, etc.)
- `assets/logo.jpeg` — logo
- `assets/perfumes/*.jpg` — imagens placeholder (substitua pelas fotos reais)

## Como rodar
Por ser um projeto com `fetch()` de JSON, rode em um servidor local:

### Opção 1) VS Code Live Server
- Instale a extensão **Live Server**
- Clique com botão direito em `index.html` → **Open with Live Server**

### Opção 2) Python
```bash
python -m http.server 5173
```
Acesse: `http://localhost:5173/sense-perfumes/index.html`

## Ajustes rápidos
- WhatsApp: troque o número no link `https://wa.me/55...` em `index.html` e `contato.html`
- Mídias sociais: atualize URLs no rodapé
- Marketplaces: troque os links em `data/products.json`
- Publicidade: substitua os blocos `.ad-slot` por imagens, iframes ou tags do seu adserver

## Monstruário em vídeo (Instagram/TikTok)
- Seção com carrossel horizontal + botões anterior/próximo.
- Substitua os `iframe src="about:blank"` pelos embeds reais.
- Alternativa recomendada (mais leve): thumbnails + link para abrir na rede social.
