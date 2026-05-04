# Legatus Grill - Bio Premium

Página de links premium para o Legatus Grill, desenvolvida com HTML, Tailwind CSS e Lucide Icons.

## Como colocar e trocar a sua logo

Organizamos os arquivos de forma profissional. Para que a sua logo apareça:

1.  Abra a pasta **`assets`**.
2.  Abra a pasta **`img`**.
3.  Coloque a sua imagem lá dentro com o nome exato: **`logo.jpg`**.

**Importante:** O código está configurado para ler apenas o arquivo `assets/img/logo.jpg`. Se você usar outro nome ou pasta, ela não aparecerá.

**Estrutura Final:**
- `index.html`
- `assets/`
  - `img/`
    - `logo.jpg` (Sua imagem deve ficar aqui)

## Características
- Design Dark Mode Premium.
- Efeitos de brilho e animações de entrada.
- Botões com micro-interações.
- Otimizado para WhatsApp e Cardápios Digitais.

## Como hospedar no GitHub Pages

1. Faça o upload de todos os arquivos (`index.html` e `logo.jpg`) para um repositório no seu GitHub.
2. No GitHub, vá em **Settings** > **Pages**.
3. Em **Build and deployment**, selecione a branch `main` e a pasta `/` (root).
4. Clique em **Save**. Após alguns minutos, seu site estará no ar!

## Personalização de Links

Os links podem ser alterados no final do arquivo `index.html`:

```javascript
const links = {
  cardapio: "https://menu.cardapioweb.com/legatusgrill",
  whatsapp: "https://wa.me/message/D5BFOVFBE5UAN1"
};
```
