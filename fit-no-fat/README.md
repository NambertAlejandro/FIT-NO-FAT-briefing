# FIT NO FAT — Cardápio digital

Página única de cardápio para a marca fictícia **FIT NO FAT** (comida e doces fitness com identidade esportiva/streetwear). Feita só com **HTML, CSS e JavaScript puro**, sem frameworks nem bibliotecas.

## Como abrir

Dê dois cliques em `index.html`. Não precisa de servidor nem de internet.
(Com internet, o navegador baixa as fontes Anton, Barlow Condensed e Inter do Google Fonts. Sem internet, a página usa as fontes de reserva: Impact/Arial.)

## Estrutura

```text
fit-no-fat/
├── index.html          → todo o conteúdo (os 8 produtos estão escritos aqui)
├── css/style.css       → todo o visual, separado em 10 seções comentadas
├── js/script.js        → a única interação: o filtro do cardápio
├── assets/images/      → fotos e grafismos locais
└── README.md
```

## A única interação JavaScript: filtro de categorias

Os botões **Todos, Refeições, Lanches, Doces fitness e Bebidas** filtram os cards.

1. Cada botão tem `data-filter="..."` e cada card tem `data-category="..."`.
2. Ao clicar, o script marca o botão com `aria-pressed="true"` (os outros ficam `"false"`).
3. Cards de outra categoria recebem `hidden`; com "Todos", todos aparecem.
4. O CSS pinta o botão ativo de verde-limão (`[aria-pressed="true"]`) e esconde os cards com `[hidden]`.

O resto (menu, botão "Ver cardápio", efeitos de hover) é HTML e CSS. Sem JavaScript, o cardápio continua todo visível.

## Imagens: origem e licença

| Arquivo | Origem | Licença / observação |
|---|---|---|
| `bowl-performance.webp`, `wrap-fit.webp`, `brownie-protein.webp`, `torta-cookie.webp` | Kit do projeto (`assets/produtos/`), imagens geradas para o conceito | Fornecidas pelo kit; redimensionadas para 960×720 |
| `beef-fuel.webp` | Kit do projeto (`beef-fuel-alt.webp`, recorte da prancha) | Recortado para tirar a faixa vermelha (fora da paleta). A resolução original é baixa (545 px): foi ampliado para 720×540 e fica um pouco mais suave que as outras fotos |
| `hero-bowl.webp` | Kit do projeto (`bowl-performance.webp`) | Recorte quadrado com bordas esfumadas em transparência |
| `textura-concreto.webp` | Kit do projeto (`backgrounds/concreto-sombras.webp`) | Convertida para preto e branco (o vermelho original saiu) |
| `hero-street.webp` | Pexels — https://www.pexels.com/photo/2973552/ | Licença Pexels (uso gratuito, sem atribuição obrigatória). Convertida para P&B, recortada e com bordas transparentes |
| `smash-protein.webp` | Pexels — https://www.pexels.com/photo/17518459/ | Licença Pexels. Recorte 4:3, vinheta e ajuste de cor |
| `cookie-power.webp` | Pexels — https://www.pexels.com/photo/5436475/ | Licença Pexels. Recorte 4:3 e ajuste de cor |
| `shake-chocolate.webp` | Pexels — https://www.pexels.com/photo/11485258/ | Licença Pexels. Recorte 4:3 e ajuste de cor |
| `citrus-fresh.webp` | Pexels — https://www.pexels.com/photo/15153394/ | Licença Pexels. Recorte 4:3 e ajuste de cor |
| `pincelada.svg` | Desenho vetorial autoral feito para este projeto | Livre para o projeto |

Os arquivos do Pexels foram baixados do CDN oficial (`images.pexels.com`) e salvos aqui, sem hotlink. As páginas das fotos bloquearam o acesso automático, então **os nomes dos fotógrafos não foram conferidos**. A licença Pexels não exige crédito, mas vale abrir cada link acima e registrar o autor.

## Testes realizados

Testado no Chrome, com o projeto servido localmente:

- **Filtro:** cada categoria, volta a "Todos", clique repetido na mesma categoria e troca direta entre categorias. Os cards certos aparecem e só um botão fica com `aria-pressed="true"`.
- **Teclado:** Tab/Shift+Tab chega aos botões, Enter ativa o filtro e o contorno de foco verde aparece.
- **Larguras 1440, 1024, 768, 390 e 320 px:** sem scroll horizontal. O grid tem 3, 3, 2, 1 e 1 colunas. O título do hero fica em 2 linhas em todas as larguras.
- **Imagens:** as 11 imagens carregam, sem caminho quebrado.
- **Console:** sem erros.

## Decisões e limitações

- **Nenhuma imagem foi gerada por IA nesta etapa.** As ferramentas de geração disponíveis estavam sem créditos, então as fotos que faltavam vieram do Pexels, como permite o `GUIA-ASSETS.md`.
- **Hero lifestyle sem skate:** não achamos foto licenciada boa com skate, sem marcas e com o clima certo. A escolhida tem moletom preto e concreto urbano, mas não tem skate. Para trocar, basta substituir `hero-street.webp` por uma imagem com fundo transparente nas bordas.
- **Não foram criados:** logotipo em SVG (a marca é texto com CSS), ingredientes isolados, embalagens e lifestyle secundário (itens de prioridade 2 do guia).
- **Brownie em destaque:** no desktop, o card do Brownie Protein ocupa 2 colunas. Isso valoriza os doces e fecha o grid em 3 linhas completas.
- **Fora do escopo, de propósito:** ícones de carrinho/busca, item "Planos" e a faixa "Opções zero açúcar" do mockup. Eles não funcionariam, ou fariam promessas nutricionais sem comprovação.
- **Dados ilustrativos:** preços, proteína e calorias são fictícios. O selo do hero diz "Valores ilustrativos" e o cardápio tem a mesma nota.
