# DUNA — Arquivo Imperial de Arrakis

<p align="center">
  <strong>Um arquivo visual e interativo sobre o universo criado por Frank Herbert.</strong>
  <br>
  Personagens, casas, geografia, cronologia e conceitos do Imperium em uma experiência inspirada na atmosfera cinematográfica de Duna.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-estrutura-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-interface-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-interações-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111" alt="JavaScript">
  <img src="https://img.shields.io/badge/Status-em%20evolução-C78A36?style=for-the-badge" alt="Em evolução">
</p>

---

## Sobre o projeto

**DUNA — Arquivo Imperial** é um projeto independente de fã que reúne informações sobre o universo literário e audiovisual de *Duna*. A proposta é apresentar Arrakis como um arquivo consultável do Imperium: uma experiência editorial com linguagem visual cinematográfica, conteúdo organizado e interações leves.

O projeto utiliza HTML, CSS e JavaScript nativos. Não depende de frameworks, bundlers ou instalação de pacotes para funcionar.

## Experiência e funcionalidades

- **Hero cinematográfica:** apresentação panorâmica de Arrakis, com identidade visual inspirada no deserto e na especiaria.
- **Dossiês de personagens:** retratos, papéis e informações complementares em diálogos acessíveis.
- **Casas e facções:** cards com emblemas vetoriais próprios e identidade cromática.
- **Atlas de Arrakis:** mapa artístico com pontos interativos e notas de campo.
- **Cronologia:** sequência de acontecimentos relevantes da história do Imperium.
- **Genealogia:** relações familiares simplificadas da Casa Atreides e de seus aliados.
- **Codex Imperial:** busca textual e filtros por conceitos, facções e lugares.
- **Adaptações:** linha de referência das principais produções audiovisuais.
- **Galeria:** ampliação de imagens em lightbox com suporte a teclado.
- **Acessibilidade:** link para pular ao conteúdo, navegação por teclado, estados de foco, atributos ARIA, diálogos nativos e respeito à preferência por movimento reduzido.
- **SEO básico:** descrição, Open Graph, Twitter Card e tema do navegador.

## Tecnologias

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura semântica e conteúdo |
| CSS3 | Layout responsivo, tokens de design, animações e identidade visual |
| JavaScript Vanilla | Navegação, busca, filtros, dossiês, atlas, lightbox e indicadores de leitura |
| SVG | Logo, favicon, emblemas e mapa vetorial |
| Google Fonts | Cinzel, Inter e DM Mono |

## Estrutura

~~~text
Duna/
├── assets/
│   ├── arrakis-map.svg
│   ├── duna-mark.svg
│   └── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── scripts.js
├── index.html
└── README.md
~~~

## Executar localmente

Requisitos: Git e Python 3 (ou qualquer servidor HTTP estático).

~~~bash
git clone https://github.com/eu-waliston/Duna.git
cd Duna
python3 -m http.server 5500
~~~

Acesse <code>http://localhost:5500</code>.

Também é possível abrir o arquivo index.html diretamente, mas um servidor HTTP local oferece comportamento mais consistente para recursos e navegação.

## Direção visual

A interface utiliza uma paleta inspirada em Arrakis e no poder imperial:

| Token | Cor | Intenção |
| --- | --- | --- |
| Obsidiana | <code>#11100E</code> | Fundo e contraste |
| Areia | <code>#D2B48C</code> | Texto e superfícies |
| Marfim | <code>#EEE5D6</code> | Hierarquia tipográfica |
| Especiaria | <code>#C78A36</code> | Destaques e interação |
| Fremen | <code>#344C5C</code> | Referências ao povo de Arrakis |
| Harkonnen | <code>#702F29</code> | Referências à Casa Harkonnen |

A tipografia combina Cinzel para títulos, Inter para leitura e DM Mono para metadados e registros.

## Qualidade e acessibilidade

A página foi estruturada para funcionar sem bibliotecas JavaScript externas. O conteúdo continua visível quando JavaScript não está disponível; animações e interações são tratadas como aprimoramento progressivo.

A interface inclui:
- navegação responsiva com estado expandido anunciado por ARIA;
- fechamento de menu com Escape e ao selecionar um link;
- indicação de foco visível e link para pular ao conteúdo;
- diálogos HTML nativos para dossiês e galeria;
- suporte à preferência por movimento reduzido;
- imagens com textos alternativos e carregamento tardio, exceto a imagem principal;
- links externos com proteção contra acesso ao contexto de origem.

A validação automatizada em navegadores e dispositivos reais ainda deve ser executada antes de uma publicação de produção.

## Fontes e créditos visuais

O projeto é independente e não oficial. Informações de produções devem ser revisadas periodicamente e, sempre que possível, comparadas com fontes oficiais e referências editoriais reconhecidas.

As imagens de personagens e filmes são carregadas por URLs externas de publicações e distribuidores. Seus direitos permanecem com os respectivos titulares. Como imagens hospedadas por terceiros podem mudar de endereço, a disponibilidade visual depende desses serviços. Uma próxima melhoria recomendada é manter localmente apenas imagens com permissões de uso verificadas.

Referências utilizadas:
- [Dune: Part Three — site oficial](https://www.dunemovie.com/)
- [Legendary Pictures](https://www.legendary.com/film/dune-part-two/)
- [Encyclopaedia Britannica — Dune](https://www.britannica.com/topic/Dune-novel-by-Herbert)
- [Our Culture — Dune (2021) stills](https://ourculturemag.com/2022/01/10/15-of-the-best-stills-from-dune-2021/)
- [Salon — Chani em Dune: Part Two](https://www.salon.com/2024/03/09/dune-zendaya-chani-savior/)

## Roadmap

- [x] Fundação visual e nova identidade do Arquivo Imperial
- [x] Hero panorâmica e layout responsivo
- [x] Logo, favicon e mapa vetoriais
- [x] Dossiês de personagens
- [x] Emblemas das casas e facções
- [x] Atlas artístico interativo
- [x] Genealogia simplificada
- [x] Codex com busca e filtros
- [x] Galeria com lightbox
- [x] Metadados SEO e melhorias de acessibilidade
- [ ] Substituir links externos de imagens por uma biblioteca local de imagens com permissões verificadas
- [ ] Ampliar a cronologia com fontes por evento
- [ ] Adicionar páginas individuais para personagens, casas e produções
- [ ] Automatizar testes de acessibilidade, links e performance
- [ ] Executar testes manuais em navegadores e dispositivos reais

## Direitos e aviso

Este é um projeto independente, sem vínculo oficial com Frank Herbert, seus representantes, Warner Bros., Legendary Pictures, HBO ou outras empresas responsáveis pelas adaptações. *Duna* e seus elementos relacionados pertencem aos respectivos titulares. O material visual de terceiros mantém seus próprios direitos e condições de uso.

O repositório não declara uma licença de código específica.

---

<p align="center">
  <strong>O deserto não esquece.</strong>
  <br>
  <sub>Feito com código, curiosidade e uma quantidade pouco razoável de especiaria.</sub>
</p>
