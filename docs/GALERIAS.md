# Imagens e modelos do catálogo

A primeira imagem de cada família vem de `catalogImage`. Os cartões só montam as vistas secundárias quando há interação. O visualizador 3D só carrega ao abrir o diálogo. Todos os arquivos ficam no domínio da loja.

## Vistas por família

- Em 20 famílias, as duas vistas adicionais são renderizações de modelos próprios. A lista está em `scripts/catalog-models.mjs`. Para recriar os GLBs, execute `node scripts/catalog-models.mjs` na raiz. A câmera do model-viewer usou órbitas `-20deg 38deg 120%` e `29deg 117deg 118%`, campo de visão de 27 graus, ambiente neutral, exposição 0,91, sem sombra e PNG transparente. Exportação WebP quadrada com 920 px e qualidade 91 em `public/products/gallery/<id>.webp` e `public/products/gallery/<id>-base.webp`.
- As malhas são aproximações visuais dos perfis e cores nas imagens de catálogo. A referência dos munhões foi a foto da dupla reta e angulada enviada pela equipe. Não representam um SKU específico. Não usar como CAD, para fabricação, planejamento clínico ou confirmação de encaixe, rosca ou dimensões. A seleção de medida continua independente do modelo. Mini Pilar CM mantém o visualizador que já existia e usa a nova malha só para as imagens estáticas.
- O kit, o mini pilar angulado, os implantes e as limas têm uma perspectiva ilustrativa e uma ampliação da capa. Lumina tem dois recortes de detalhe da foto original para preservar as embalagens. A oferta Mini Pilar Reto reutiliza as vistas CM. Os enquadramentos estão em `lib/product-gallery.ts`.
- A marca na chave do kit é uma simulação visual. Conferir a gravação, as inscrições e os componentes com a equipe antes de usar como especificação comercial.

## Geração de imagens

ImageGen integrado com transparência. As imagens WebP abaixo foram exportadas a partir dos PNGs gerados. Os prompts estão registrados por arquivo.

### public/products/white/kit-extrator.webp

Referências da equipe em `codex-clipboard-60208ee0-af77-4646-a32f-7cf46e3d8fba.png` e `public/brand/adapta-prime-logo.png`.

> Edit reference 1, the real product photo. Preserve the exact same straight-on overhead camera angle, shapes and materials. Keep every part of the kit EXACTLY intact with no changes to the tools, positioning, labels, colors, blue translucent lid or ten holes. Replace the small old WF Cirúrgicos logo on the silver wrench with the exact logo in reference 2: the circular six curved-blade swirl then the word ADAPTAPRIME in uppercase geometric font, AS A REALISTIC DARK GRAPHITE LASER ETCH centered flat along the long, wider section of the metal wrench handle. Use a single color dark gray etched into the brushed steel, elegant, crisp and legible, the whole engraving is 40% of the wrench length. No rectangular label. Remove all old WF logos and CIRÚRGICOS text on black tray and lid reflection, keep those areas clean. Keep the two rows of six colored sockets and the tiny white markings directly under each in their exact sequence: top row "BROCA MD" "BROCA MD" "MINI RETRIVER." "GUIA HE 3.3" "GUIA HE 4.1" "GUIA HE 5.1", bottom row "BROCA MD" "GUIA HI 3.75" "GUIA CM 11.5°" "GUIA CM 16°" "GUIA CM 21°" "GUIA MP". No new text outside of the tool. True transparent background, isolated full object with 5% empty transparent padding on all sides, no cutting the edges, no cast shadow, no floor. High-resolution portrait packshot.

### public/products/gallery/kit-extrator.webp

Referências na capa personalizada e em `public/brand/adapta-prime-logo.png`.

> Rephotograph this same exact Adapta Prime screw extractor kit (first picture) from a visibly different camera angle, slightly oblique from viewer's right, looking down at 55 degrees, lid open at the back and to the right, tray towards the lower left. Preserve the entire black tray, transparent cobalt lid with two rows of 5 holes and blue clips and the single star wrench resting horizontally in the clips. The actual engraved logo reference is image 2, exactly SIX swoosh blades and the text ADAPTAPRIME engraved in a subtle single tone of dark graphite on the wide end of the silver wrench. Keep the exact two rows of six tools each with same ring colors in this order: silver, silver, silver, orange, burgundy, blue; silver, turquoise, black, lilac, yellow, red. Preserve the original tiny white labels. No additions or extra text. Square frame, full item with clear margin. True transparent background, no floor, no cast shadow, impeccable clean catalog photography.

### Aplicação final da marca nas duas imagens do kit

O acabamento foi aplicado depois de limpar as duas bases com o ImageGen integrado e o prompt abaixo. A arte original de `public/brand/adapta-prime-logo.png` foi posicionada em monocromia sobre a área limpa na exportação WebP quadrada de 1254 px. Na capa, centro (814, 722), largura 281 e giro de −0,82°. Na perspectiva, centro (709, 758), largura 213 e giro de 23,6°.

> Local edit of the first reference photograph. Remove the graphite mark, symbol and lettering from ONLY the silver metallic wrench so its handle is plain clean brushed steel. Do not alter the position, lighting, perspective or scale of anything in the photo. Keep the exact square 1:1 frame and transparent background, full case from edge to edge vertically with narrow margin. Do not alter the tray or color, keep every original tiny white label on the black base intact: top row "BROCA MD" "BROCA MD" "MINI RETRIVER." "GUIA HE 3.3" "GUIA HE 4.1" "GUIA HE 5.1", bottom row "BROCA MD" "GUIA HI 3.75" "GUIA CM 11.5°" "GUIA CM 16°" "GUIA CM 21°" "GUIA MP". No logo or writing on wrench. Do not change anything else.

### Perspectivas adicionais

Usar a imagem de mesmo nome em `public/products/white/` e o texto comum seguido da instrução individual.

> Rephotograph the exact same dental product set as the attached reference for an alternate view in a Brazilian premium catalog. Keep the same number, shape, precise colors, proportions and materials of all items. Change the camera to a clearly different elevated three-quarter view. Transparent background with no floor, no shadows, no props, no text, no logos. Use a full square frame. Show every item completely with 9% clear margin. Large crisp realistic product packshot with clean softbox highlights.

#### public/products/gallery/implantes-cm-he.webp

> Lay these two titanium dental implants parallel on their sides, with their top ends pointing towards the camera to the lower left and tips to the upper right. The tops have simple round recessed openings. Preserve the smooth darker matte screw surface on the left and the detailed machined lighter perforated texture on the right.

#### public/products/gallery/limas-rotatorias.webp

> Show all SIX slim parallel endodontic instruments, separated in one diagonal row at a slight angle, handles in front lower left, blue slender fluted needles going towards top right. EXACTLY six: left to right colored stops on metallic shafts YELLOW, YELLOW, YELLOW, RED, RED, GREEN. All long handles silver, keep original form and number of handle stripes. No additions.

#### public/products/gallery/mini-pilar-angulado.webp

> The same one-piece angled polished silver miniature dental abutment. Show it lying obliquely on its side with its slanted hollow tapered cone and round rim to the lower left facing the camera, threaded screw to upper right. Preserve all original proportions and the distinctly angled cone, cylindrical neck and asymmetric wedge collar.
