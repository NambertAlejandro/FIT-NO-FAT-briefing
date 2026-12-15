# FIT NO FAT — Direção criativa e arquitetura

> Briefing de implementação para Claude. Construir um cardápio digital de comida e doces fitness com identidade streetwear esportiva, utilizando somente HTML, CSS e JavaScript puro. A imagem `referencia-visual.png` é a referência principal de composição, não um site pronto nem uma imagem a ser usada como fundo integral.

## 1. Objetivo e escopo

Criar uma página única, funcional e responsiva para a marca fictícia **FIT NO FAT**, voltada a jovens adultos que gostam de esporte, skate, moda urbana e comida saborosa. A experiência deve parecer uma campanha de uma marca esportiva independente que também vende comida, e não um template de academia, um restaurante infantil ou uma loja genérica.

O projeto é básico do ponto de vista de programação: HTML semântico, CSS organizado e **uma única interação JavaScript: filtrar os produtos por categoria**. A qualidade deve vir da direção artística, da fotografia, da tipografia e da composição, não da complexidade de código.

Não criar carrinho, busca, login, checkout, API, banco de dados, modais, carrossel, menu hambúrguer controlado por JS, animações controladas por JS ou outras funcionalidades. Não usar React, Tailwind, Bootstrap, bibliotecas JS, bundlers ou servidor obrigatório. Não implementar pedidos reais. Links internos e estados CSS de hover/focus são permitidos. O botão de abertura do cardápio é apenas uma âncora HTML.

## 2. Direção artística

### Personalidade

- Jovem, urbana, atlética, madura, energética e confiante.
- Referências conceituais: campanhas esportivas da Nike, fotografia de skate, editoriais streetwear, cartazes urbanos e publicidade gastronômica premium. Criar identidade própria: não copiar logotipos, slogans ou layouts de marcas existentes.
- A comida é a protagonista. O lifestyle urbano reforça a identidade, mas não deve transformar o site em uma loja de roupas ou academia.
- Evitar mascotes, desenhos infantis, ilustrações fofas, emojis decorativos, excesso de cantos arredondados, neon indiscriminado, gradientes chamativos e estética de painel futurista. Evitar também linguagem de culpa alimentar ou promessas de emagrecimento.

### Paleta sugerida

| Token | Cor | Aplicação |
|---|---|---|
| `--bg` | `#0C0D0C` | Fundo geral |
| `--surface` | `#171817` | Superfícies dos cards |
| `--accent` | `#D4FF40` | CTA, categoria ativa, detalhes |
| `--text` | `#F3F1ED` | Texto principal |
| `--muted` | `#B6B8B2` | Descrições e textos secundários |
| `--line` | `#393B36` | Bordas e separadores |

Verde-limão como acento, não como fundo dominante. A fotografia precisa trazer tons quentes naturais de alimentos, contrastando com a interface escura. Texturas discretas de concreto, grão e papel podem aparecer no hero; manter o cardápio limpo e legível.

### Tipografia

- Títulos: fonte condensada e robusta, como Barlow Condensed ou Anton, em caixa alta; usar itálico pontualmente, se adequado.
- Texto e interface: sans-serif limpa, como Inter ou Barlow, com fallback `Arial, sans-serif`.
- Usar fontes locais licenciadas quando disponíveis; se não estiverem disponíveis, usar fallbacks. Fontes externas são opcionais e não devem impedir a página de funcionar offline.
- Título hero entre 56 e 96 px no desktop (com `clamp()`), reduzido adequadamente em celular. Texto de descrição com leitura confortável.

## 3. Roteiro da página

### A. Cabeçalho

Marca textual **FIT NO FAT** com tratamento tipográfico forte, sem imitar logotipos comerciais. Navegação curta: Cardápio, Sobre, Contato. Links de âncora para seções existentes. Sem ícones de carrinho ou busca que não funcionem; a imagem conceitual os contém, mas não fazem parte deste escopo. No mobile, simplificar ou empilhar os links sem depender de JavaScript.

### B. Hero publicitário

Headline sugerida:

**COMBUSTÍVEL DE VERDADE.**

Subtítulo: “Refeições, lanches e doces fitness com sabor real, para o seu ritmo de vida.”

CTA: **VER CARDÁPIO** — link `href="#cardapio"`.

Composição: texto forte à esquerda, fotografia lifestyle urbana no centro ou como camada de fundo e fotografia grande de um bowl de frango grelhado à direita. Sobreposições podem ser feitas com CSS Grid, posicionamento absoluto moderado, gradientes escuros de legibilidade e um pequeno detalhe gráfico em verde-limão. Usar um selo nutricional apenas se os dados forem identificados como ilustrativos. Não reproduzir toda a referência como imagem: reconstruir a interface com HTML/CSS, preservando a edição de textos e responsividade.

O hero pode usar uma foto composta em uma única imagem de fundo se ela não contiver texto ou controles da interface. A comida deve permanecer visível e apetitosa no celular, sem texto sobre áreas visualmente carregadas.

### C. Cardápio

Título: **ESCOLHA SEU FUEL.** ou **O QUE VAI HOJE?**

Categorias: Todos, Refeições, Lanches, Doces fitness, Bebidas. São botões reais, com categoria ativa em verde-limão e as demais neutras. Permitir quebra de linha em telas estreitas. Esta é a única interação JS.

Cards com fotografia realista, categoria, nome, descrição, proteína/calorias (dados fictícios de demonstração) e preço em texto destacado. Nada de botão de comprar sem funcionalidade. No desktop, usar 3 colunas; no tablet, 2; no celular, 1. Cards podem ser verticais ou horizontais conforme o espaço, sem comprometer o tamanho da foto. Bordas discretas e raios pequenos. Hover simples em CSS, sem deslocamento excessivo.

Produtos iniciais (valores ilustrativos, não validados nutricionalmente):

| Categoria | Produto | Descrição | Proteína | Energia | Preço |
|---|---|---|---:|---:|---:|
| Refeições | Bowl Performance | Frango grelhado, quinoa, vegetais e molho da casa | 42 g | 520 kcal | R$ 29,90 |
| Refeições | Beef Fuel | Carne grelhada, arroz e legumes | 38 g | 550 kcal | R$ 34,90 |
| Lanches | Wrap Fit | Frango, cream cheese light e folhas frescas | 36 g | 410 kcal | R$ 24,90 |
| Lanches | Smash Protein | Hambúrguer de carne, pão e salada | 32 g | 480 kcal | R$ 27,90 |
| Doces fitness | Brownie Protein | Brownie de chocolate com whey | 18 g | 280 kcal | R$ 16,90 |
| Doces fitness | Cookie Power | Cookie de aveia e gotas de chocolate | 12 g | 230 kcal | R$ 12,90 |
| Bebidas | Shake de chocolate | Bebida cremosa de cacau com whey | 25 g | 240 kcal | R$ 19,90 |
| Bebidas | Citrus Fresh | Bebida refrescante de limão e hortelã | 0 g | 65 kcal | R$ 9,90 |

Incluir nota visível: “Cardápio demonstrativo. Preços e informações nutricionais ilustrativos.” Não afirmar “zero açúcar” ou outros benefícios nutricionais sem dados de receita e comprovação.

### D. Faixa de marca e rodapé

Uma faixa editorial curta, por exemplo “SABOR REAL. NO SEU RITMO.”, com linhas, detalhes de tipografia e talvez uma segunda foto de doce. Seção Sobre com um parágrafo da marca; seção Contato indicando que é um projeto demonstrativo, sem inventar endereço, telefone ou perfil social. Rodapé simples. Não criar seções de planos ou pedidos se não houver conteúdo real.

## 4. Fotografia e referências

A imagem `referencia-visual.png`, gerada como mockup, orienta hierarquia e atmosfera. Ela não deve ser recortada para simular cards nem substitui as fotografias finais. A referência original de branding também sugere o uso de contraste preto/lima, mas o resultado deve ser mais adulto.

Providenciar imagens próprias, geradas ou obtidas de fontes com licença apropriada. Salvar localmente em `assets/images/`; não depender de links aleatórios, URLs inventadas ou imagens quebradas. Caso não haja ferramenta de geração ou acesso a fotos, usar placeholders CSS claramente identificados e declarar o que falta. Não afirmar que uma fotografia existe antes de verificar o arquivo.

### Briefings para geração/seleção de fotos (sem textos, marcas ou marcas-d'água)

| Arquivo sugerido | Direção fotográfica |
|---|---|
| `hero-street.webp` | Editorial esportivo urbano, jovem adulto com roupa preta e skate em cenário de concreto, luz lateral cinematográfica, composição horizontal, textura natural, sem marcas visíveis. Reservar áreas escuras para sobreposição de texto. |
| `hero-bowl.webp` | Bowl preto com frango grelhado, quinoa, brócolis e batata-doce; close editorial, luz direcional quente, fundo escuro, textura real da comida. Recorte limpo ou fundo compatível com o hero. |
| `bowl-performance.webp` | Bowl de frango, quinoa e vegetais coloridos; visão 3/4, fundo carvão, fotografia de publicidade gastronômica. |
| `beef-fuel.webp` | Carne grelhada fatiada, arroz e legumes, luz quente, textura realista. |
| `wrap-fit.webp` | Wrap cortado ao meio mostrando frango e folhas, marcas de chapa, fundo escuro. |
| `smash-protein.webp` | Hambúrguer realista em pão tostado, carne e salada, fotografia esportiva premium. |
| `brownie-protein.webp` | Brownie de chocolate denso, cortado e empilhado, migalhas, brilho natural, close apetitoso. |
| `cookie-power.webp` | Cookies grossos de aveia com gotas de chocolate, bordas irregulares, fotografia macro. |
| `shake-chocolate.webp` | Shake de cacau em copo sem logotipo, condensação, luz lateral. |
| `citrus-fresh.webp` | Bebida cítrica com gelo, limão e hortelã, fundo escuro, condensação natural. |

Todas as fotografias: realismo gastronômico, imperfeições naturais, sem aparência plástica, sem excesso de saturação, direção de luz consistente. Produtos em proporção 4:3 ou 1:1; hero horizontal. Preferir WebP otimizado. Manter `alt` descritivo nas fotos de produtos; para texturas puramente decorativas, usar CSS ou `alt=""`.

## 5. Arquitetura técnica

```text
fit-no-fat/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   └── fonts/            # opcional
└── README.md
```

### HTML

`lang="pt-BR"`, meta viewport, título, `header`, `nav`, `main`, seções com IDs, `article` para produtos e `footer`. Um único `h1`, títulos de seção `h2`, títulos de produto `h3`. Carregar stylesheet e script externo com `defer`. Todos os produtos devem estar declarados em HTML (sem geração dinâmica de cards). Isso facilita o aprendizado e garante que o cardápio permaneça visível sem JS.

Estrutura de exemplo — adaptar ao design sem alterar o contrato de atributos:

```html
<section id="cardapio" aria-labelledby="titulo-cardapio">
  <h2 id="titulo-cardapio">O que vai hoje?</h2>
  <div class="filters" role="group" aria-label="Filtrar cardápio">
    <button type="button" data-filter="todos" aria-pressed="true">Todos</button>
    <button type="button" data-filter="refeicoes" aria-pressed="false">Refeições</button>
    <button type="button" data-filter="lanches" aria-pressed="false">Lanches</button>
    <button type="button" data-filter="doces" aria-pressed="false">Doces fitness</button>
    <button type="button" data-filter="bebidas" aria-pressed="false">Bebidas</button>
  </div>
  <div class="menu-grid">
    <article class="menu-card" data-category="doces">
      <img src="assets/images/brownie-protein.webp" alt="Brownie de chocolate cortado em quadrados" loading="lazy" width="640" height="480">
      <h3>Brownie Protein</h3>
      <p>Brownie de chocolate com whey.</p>
      <p>18 g de proteína · 280 kcal</p>
      <p class="price">R$ 16,90</p>
    </article>
    <!-- Demais produtos, com a categoria correspondente. -->
  </div>
</section>
```

### CSS

Organizar em seções comentadas: tokens, reset/base, layout, cabeçalho, hero, filtros, cards, rodapé, responsividade. Utilizar Flexbox e Grid, `max-width`, `clamp()`, `aspect-ratio`, `object-fit`, media queries e propriedades customizadas. Trabalhar mobile-first. Preservar foco visível no teclado, contraste suficiente e redução de movimento com `prefers-reduced-motion`. Imagens com dimensões declaradas quando conhecidas, evitando saltos de layout. O hero não deve usar lazy loading para sua imagem principal; fotos abaixo da dobra podem usar.

### JavaScript — exatamente um comportamento

Filtrar produtos ao clicar nas categorias e atualizar o estado visual/acessível do botão ativo. É uma única funcionalidade, mesmo com vários botões. Não usar JS para o restante da página. Preferir lógica clara para iniciante, sem classes, abstrações desnecessárias ou `innerHTML`.

```js
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.menu-card');

filters.forEach(function (button) {
  button.addEventListener('click', function () {
    const selectedCategory = button.dataset.filter;

    filters.forEach(function (filter) {
      filter.setAttribute('aria-pressed', 'false');
    });
    button.setAttribute('aria-pressed', 'true');

    cards.forEach(function (card) {
      const matches = selectedCategory === 'todos' ||
        card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});
```

CSS correspondente:

```css
.menu-card[hidden] { display: none; }
.filters button[aria-pressed="true"] {
  background: var(--accent);
  color: var(--bg);
}
```

A implementação pode ajustar nomes de classes, mas deve manter o comportamento simples e o HTML dos produtos. Não adicionar JS inline, dependências nem persistência. Não colocar animação de filtro acima da clareza do código.

## 6. Processo de execução e critérios de aceite

1. Preparar as fotos ou identificar precisamente as que não estão disponíveis.
2. Construir HTML semântico completo e os oito produtos.
3. Implementar CSS com base na referência e nas restrições. Priorizar o hero e a apetitosidade das fotos, não a quantidade de efeitos.
4. Implementar o filtro único e testar cada categoria, retorno a Todos e cliques repetidos.
5. Se houver navegador disponível, verificar em 1440 px, 1024 px, 768 px, 390 px e 320 px. Confirmar ausência de scroll horizontal, texto cortado, fotos distorcidas e botões sem ação. Conferir console e caminhos das imagens. Testar teclado e estado ativo. Não declarar testes executados se não foram executados.
6. Revisar visualmente: parece uma marca esportiva/streetwear de comida jovem e madura? Brownie e outros doces são tão valorizados quanto pratos salgados? Os textos e preços estão legíveis? Remover enfeites infantis ou elementos não funcionais.
7. Entregar os arquivos completos, `README.md` com instruções para abrir `index.html`, descrição da interação única e lista das fontes/licenças das imagens quando aplicável. Informar limitações e arquivos faltantes. Não transformar o briefing em um framework nem adicionar recursos sem autorização.

**Resultado esperado:** um cardápio digital com acabamento de campanha publicitária, código que um estudante iniciante consegue ler e modificar e somente uma interação JavaScript. A referência é uma direção, não autorização para reproduzir todos os elementos de interface que aparecem no mockup.
