# Guia de imagens e direção de arte

## O que já existe
- `referencia-visual.png`: mockup principal, somente referência.
- `referencias/identidade-inicial.jpeg`: referência inicial de branding, não copiar o logo de terceiros.
- `assets/produtos/`: seis fotos individuais em WebP (bowl, wrap, brownie, torta-cookie, smoothie e panquecas), além de nove recortes da prancha alternativa. Os recortes têm resolução menor; preferir fotos individuais nos destaques.
- `assets/backgrounds/`: nove recortes de fundos, incluindo concreto, fumaça, pedestal, gotas e partículas. Alguns têm vermelho, que não faz parte da paleta aprovada; usar os fundos neutros ou substituir os detalhes vermelhos por verde-limão em novas imagens. Não misturar as duas paletas sem autorização.
- `referencias/`: pranchas originais em PNG para referência e eventuais recortes melhores.

Os arquivos fornecidos são imagens geradas para o conceito (exceto a referência de identidade inicial, cuja licença não foi verificada). Não tratar a referência de terceiros como asset de produção. As fotos são ilustrativas; não comprovam valores nutricionais.

## O que falta — Claude deve gerar ou selecionar
Prioridade 1:
1. Hero lifestyle em 16:9 ou mais largo: adulto jovem de streetwear preto com skate em cenário de concreto urbano, foto editorial realista, composição com espaço escuro para texto à esquerda; sem texto, sem marca de terceiros. Se não houver gerador, buscar foto licenciada e combinar com o bowl separado. Evitar estética de academia caricata.
2. Bowl do hero em PNG/WebP transparente, se possível: frango grelhado, quinoa, vegetais, prato preto, fotografia apetitosa com luz lateral. Pode usar a foto local com fundo, se a composição ficar melhor.
3. Logotipo próprio FIT NO FAT: wordmark condensado, esportivo, inclinado, sem imitar Nike; versões branca, preta e verde-limão, preferencialmente SVG. Sem símbolo ® para marca fictícia. Pode ser texto HTML com CSS, caso não haja asset adequado.
4. Grafismos transparentes individuais: pincelada seca verde-limão #D4FF40, seta desenhada, riscos diagonais, respingos discretos, textura de papel rasgado branco. PNG/WebP transparente ou SVG autoral, sem bordas falsas. Usar em hero e faixa editorial sem poluir cards.

Prioridade 2:
5. Ingredientes isolados: chocolate quebrado, cacau, amendoim, folhas, frutas vermelhas. Preferir transparência real. Colocar nas extremidades, nunca atrapalhar leitura.
6. Embalagens FIT NO FAT: copo, caixa preta, sacola kraft/preta com wordmark original e detalhes lima. Fotografia editorial opcional para Sobre ou faixa de marca.
7. Lifestyle secundário: jovem adulto tomando smoothie ou comendo brownie após skate ou treino; expressão natural, textura real, luz urbana. Sem marcas alheias.
8. Completar fotos dos produtos do briefing que não correspondem aos assets fornecidos: Beef Fuel (recorte alternativo disponível), Smash Protein (o recorte de burger parece frango, não usar como carne bovina sem ajuste), Cookie Power (recorte alternativo disponível), shake de chocolate e Citrus Fresh (faltantes). Gerar/buscar fotos corretas ou adaptar o cardápio aos produtos disponíveis, documentando a decisão e mantendo todas as categorias. Não usar smoothie vermelho como shake de chocolate nem torta como cookie simples. Os valores nutricionais e preços permanecem ilustrativos.

## Busca e geração
- Buscar em acervos com licença adequada, por exemplo Unsplash/Pexels, conferindo a licença da foto e restrições de marcas/pessoas. Não copiar resultados aleatórios de Google Imagens, Behance, Nike ou Pinterest. Registrar URL, autor, licença e arquivo local no README. Não usar hotlink, marca d'água nem fingir ter acessado uma fonte.
- Prompts de imagem: fotografia de campanha street-performance premium, fundo carvão/concreto, luz lateral dramática, acentos verde-limão, cores naturais da comida, textura e pequenas imperfeições realistas, sem texto. Para cards usar proporção 4:3; para hero, 16:9 ou mais largo. As fotos dos doces devem valorizar textura do chocolate e recheios sem aparência plástica.
- Salvar fotos em WebP otimizado, transparências em PNG/WebP/SVG. Usar assets locais, alt descritivo, dimensões e object-fit. Evitar ampliar demais os recortes pequenos. Diretórios vazios são destinos para novos arquivos, não assets concluídos.

## Efeitos CSS permitidos
Camadas com background-image, gradientes escuros de legibilidade, pseudo-elementos, position absolute, hover com transform/transition e animação CSS discreta opcional. Respeitar prefers-reduced-motion. Nada de efeitos dirigidos por JS. O cardápio e os preços devem ser legíveis, com foco de teclado e sem scroll horizontal. O filtro é a única interação JavaScript.
