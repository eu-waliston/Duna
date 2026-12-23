# DUNA — A Saga do Deserto

<p align="center">
  <strong>Um guia visual pelo universo de Arrakis.</strong>
  <br />
  História, personagens, casas, política, cronologia e curiosidades do universo criado por Frank Herbert.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Estrutura-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Estilização-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Status-Em%20evolução-C9A227?style=for-the-badge" alt="Em evolução" />
</p>

---

## Sobre o projeto

**DUNA** é um projeto independente de fã desenvolvido para apresentar e organizar informações sobre o universo de *Duna*, de Frank Herbert. A proposta é reunir, em uma única experiência, os principais elementos da saga: sua história, seus personagens, as grandes casas, as facções, a linha do tempo e os conceitos que tornam Arrakis um dos universos mais marcantes da ficção científica.

A interface combina uma atmosfera escura com referências visuais ao deserto, à especiaria e às disputas políticas do Império. O projeto é construído com tecnologias nativas da web, sem frameworks ou dependências obrigatórias.

## Conteúdo

O site está organizado em seções temáticas:

| Seção | O que apresenta |
| --- | --- |
| **História** | Contexto da obra, Frank Herbert e a expansão da saga para outras mídias. |
| **Duna em números** | Indicadores apresentados em contadores animados. |
| **Personagens** | Personagens centrais e seus intérpretes nas adaptações cinematográficas. |
| **Casas e facções** | Atreides, Harkonnen, Corrino, Bene Gesserit, Fremen e Guilda Espacial. |
| **Duna: Parte Três** | Informações sobre o terceiro filme da trilogia de Denis Villeneuve. |
| **Linha do tempo** | Eventos importantes da história do universo, da Jihad Butleriana aos períodos posteriores. |
| **Ordem cronológica** | Guia para localizar filmes e séries dentro da cronologia ficcional. |
| **Curiosidades** | Fatos sobre os livros, as adaptações e os bastidores. |
| **Glossário** | Termos fundamentais como Arrakis, Mélange, Shai-Hulud e Muad'Dib. |
| **Galeria** | Pôsteres e referências visuais das adaptações. |

## Funcionalidades

- Navegação por âncoras entre as seções.
- Menu adaptado para telas menores.
- Barra de progresso de leitura.
- Cabeçalho compacto durante a rolagem.
- Revelação de conteúdo com Intersection Observer.
- Contadores numéricos animados.
- Efeito sutil de movimento no fundo da seção principal.
- Cards com estados de interação e efeitos de foco visual.
- Layout responsivo com pontos de quebra para diferentes larguras de tela.

## Tecnologias

| Tecnologia | Responsabilidade |
| --- | --- |
| **HTML5** | Estrutura semântica e conteúdo das páginas. |
| **CSS3** | Identidade visual, layout responsivo, animações e efeitos. |
| **JavaScript (Vanilla)** | Menu, progresso de leitura, observadores de interseção, contadores e parallax. |
| **Google Fonts** | Tipografia Cinzel e Inter. |
| **Wikimedia Commons** | Hospedagem de parte das imagens utilizadas. |

Não há framework, gerenciador de pacotes ou etapa de compilação obrigatória.

## Estrutura do projeto

```text
Duna/
├── index.html       # Conteúdo e estrutura da página
├── css/
│   └── style.css    # Paleta, componentes, layout e responsividade
├── js/
│   └── scripts.js   # Interações e animações
└── README.md        # Documentação do projeto
```

## Executar localmente

Você só precisa de Git e de um servidor HTTP local.

**1. Clone o repositório:**

```bash
git clone https://github.com/eu-waliston/Duna.git
cd Duna
```

**2. Inicie um servidor local:**

Com Python 3:

```bash
python3 -m http.server 5500
```

**3. Abra no navegador:**

```text
http://localhost:5500
```

Também é possível abrir o `index.html` diretamente no navegador, mas utilizar um servidor local é a forma mais consistente de visualizar o projeto.

## Direção visual

A identidade atual parte de uma combinação de azul profundo, dourado, areia e tons escuros. A evolução visual proposta busca aproximar a experiência da linguagem cinematográfica de *Duna*, com uma estética mais editorial e imersiva.

Alguns caminhos planejados:

- **Arrakis:** paisagens panorâmicas, dunas, tempestades de areia e uma seção principal cinematográfica.
- **Casas do Imperium:** emblemas próprios, cores de facção e cards com composições visuais distintas.
- **Arquivo imperial:** tipografia editorial, linhas finas, divisores ornamentais e hierarquia visual mais marcante.
- **Especiaria:** detalhes luminosos em âmbar, microinterações e animações discretas.
- **Atlas de Arrakis:** conteúdos organizados como registros, mapas e entradas de um arquivo de universo.

## Roadmap

As próximas melhorias estão organizadas por impacto na experiência:

- [ ] Criar uma identidade visual mais cinematográfica para Arrakis.
- [ ] Desenvolver uma hero section com imagem panorâmica e composição tipográfica própria.
- [ ] Substituir os avatares genéricos por retratos adequados e imagens otimizadas.
- [ ] Criar emblemas visuais para as grandes casas e facções.
- [ ] Atualizar pôsteres, elenco e informações das produções.
- [ ] Transformar a linha do tempo em uma experiência visual mais imersiva.
- [ ] Adicionar busca e filtros ao glossário e aos personagens.
- [ ] Melhorar acessibilidade, navegação por teclado e suporte a movimento reduzido.
- [ ] Otimizar imagens, carregamento e desempenho em dispositivos móveis.
- [ ] Adicionar metadados para compartilhamento e um favicon próprio.

## Créditos e direitos

Este é um projeto independente, não oficial e sem vínculo com Frank Herbert, seus representantes, Warner Bros., Legendary Pictures, HBO ou outras empresas responsáveis pelas adaptações.

*Duna* e seus elementos relacionados pertencem aos respectivos titulares de direitos. Imagens e materiais de terceiros mantêm seus próprios direitos e condições de uso. As imagens atualmente carregadas por links externos podem mudar de endereço ou deixar de estar disponíveis.

O repositório não declara, neste momento, uma licença de código específica.

---

<p align="center">
  <strong>O deserto não esquece.</strong>
  <br />
  <sub>Feito com código, curiosidade e uma quantidade pouco razoável de especiaria.</sub>
</p>
