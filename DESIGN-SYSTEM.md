# Design system de cores — Akio Orestes

Valores lidos do CSS real. Tipografia: Inter. Contraste conforme WCAG 2.2 (texto 4,5:1, texto grande 3:1, contornos de campos 3:1).

## Dark mode (padrão)

Fundo **#2B2B2B** · Texto **#E3E3E1**

### Base

| Token | Cor | Uso |
|---|---|---|
| `--bg` | #2B2B2B | Fundo da página, do menu móvel e da barra do navegador |
| `--fg` | #E3E3E1 | Texto principal, ícones, foco do teclado, linhas ativas |
| `--muted` | #A3A3A0 | Texto secundário: categorias, ano, descrições, datas |

### Superfícies e linhas

| Token | Cor | Uso |
|---|---|---|
| `--card` | #363636 | Painel do formulário de contato, cards e fundo de autopreenchimento |
| `--card-2` | #444444 | Hover/ativo sobre cards |
| `--footer` | #222222 | Fim do degradê do rodapé (começa no fundo da página) |
| `--line` | #3D3D3D | Divisórias e linhas de seção |
| `--line-strong` | #90908F (alfa 55%) | Contornos de campos, chips e botões de rede social (fg a 55%) |

### Menu

| Token | Cor | Uso |
|---|---|---|
| `--menu-bg` | #363636 | Fundo do menu, do seletor Light/Dark e do dropdown (tablet/mobile) |
| `--menu-active` | #444444 | Item ativo ou em hover no menu |
| `--menu-muted` | #A3A3A0 | Opção inativa do seletor de tema e contador do menu |

### Botões

| Token | Cor | Uso |
|---|---|---|
| `--pill` | #E3E3E1 | Botão "Contact me" (nos dois modos). No dark mode também: Send message, VIEW, Back to home |
| `--pill-text` | #2B2B2B | Texto sobre o botão --pill |

### Texto de apoio

| Token | Cor | Uso |
|---|---|---|
| `--ink-soft` | #BBBBB9 | Rótulos do formulário (fg a 78%) |
| `--ink-faint` | #A4A4A3 | Placeholders dos campos |
| `(calculada)` | #C9C9C8 | Parágrafos das páginas de projeto (fg a 86%) |

### Derivadas

| Token | Cor | Uso |
|---|---|---|
| `(calculada)` | #C9C9C8 | Hover do botão "Contact me" (--pill a 86% sobre o fundo) |
| `(calculada)` | #626262 | Contorno dos pills da animação da Home (fg a 30%) |

### Botões

| Botão | Fundo | Texto | Onde |
|---|---|---|---|
| Botão preenchido | #E3E3E1 | #2B2B2B | Send message, VIEW, Back to home (hover: opacidade 85%) |
| Botão "Contact me" | #E3E3E1 | #2B2B2B | Menu (hover: tom 86%) |
| Botão suave | #363636 | #E3E3E1 | Visit (hover: card-2) |

### Contraste

| Par | Cores | Razão | Nível |
|---|---|---|---|
| Texto principal sobre o fundo | #E3E3E1 / #2B2B2B | 11.0:1 | AAA |
| Texto secundário (muted) sobre o fundo | #A3A3A0 / #2B2B2B | 5.6:1 | AA |
| Texto secundário sobre card | #A3A3A0 / #363636 | 4.8:1 | AA |
| Rótulos de formulário sobre card | #BBBBB9 / #363636 | 6.3:1 | AA |
| Placeholders sobre card | #A4A4A3 / #363636 | 4.9:1 | AA |
| Texto do menu sobre o fundo do menu | #E3E3E1 / #363636 | 9.4:1 | AAA |
| Texto do menu no item ativo/hover | #E3E3E1 / #444444 | 7.6:1 | AAA |
| Texto secundário do menu (inativo, contador) | #A3A3A0 / #363636 | 4.8:1 | AA |
| Texto do botão "Contact me" | #2B2B2B / #E3E3E1 | 11.0:1 | AAA |
| Linha dos campos / contornos sobre card (UI ≥ 3:1) | #959594 / #363636 | 4.0:1 | AA |

## Light mode

Fundo **#D9D7D1** · Texto **#2B2B2B**

### Base

| Token | Cor | Uso |
|---|---|---|
| `--bg` | #D9D7D1 | Fundo da página, do menu móvel e da barra do navegador |
| `--fg` | #2B2B2B | Texto principal, ícones, foco do teclado, linhas ativas |
| `--muted` | #5C5B57 | Texto secundário: categorias, ano, descrições, datas |

### Superfícies e linhas

| Token | Cor | Uso |
|---|---|---|
| `--card` | #E4E2DD | Painel do formulário de contato, cards e fundo de autopreenchimento |
| `--card-2` | #CDCBC5 | Hover/ativo sobre cards |
| `--footer` | #CAC8C1 | Fim do degradê do rodapé (começa no fundo da página) |
| `--line` | #B9B7B1 | Divisórias e linhas de seção |
| `--line-strong` | #797876 (alfa 55%) | Contornos de campos, chips e botões de rede social (fg a 55%) |

### Menu

| Token | Cor | Uso |
|---|---|---|
| `--menu-bg` | #CDCBC5 | Fundo do menu, do seletor Light/Dark e do dropdown (tablet/mobile) |
| `--menu-active` | #BDBBB5 | Item ativo ou em hover no menu |
| `--menu-muted` | #45443F | Opção inativa do seletor de tema e contador do menu |

### Botões

| Token | Cor | Uso |
|---|---|---|
| `--pill` | #2B2B2B | Botão "Contact me" (nos dois modos). No dark mode também: Send message, VIEW, Back to home |
| `--pill-text` | #E4E2DD | Texto sobre o botão --pill |

### Texto de apoio

| Token | Cor | Uso |
|---|---|---|
| `--ink-soft` | #515150 | Rótulos do formulário (fg a 78%) |
| `--ink-faint` | #555453 | Placeholders dos campos |
| `(calculada)` | #434342 | Parágrafos das páginas de projeto (fg a 86%) |

### Derivadas

| Token | Cor | Uso |
|---|---|---|
| `(calculada)` | #434342 | Hover do botão "Contact me" (--pill a 86% sobre o fundo) |
| `(calculada)` | #A5A39F | Contorno dos pills da animação da Home (fg a 30%) |

### Botões

| Botão | Fundo | Texto | Onde |
|---|---|---|---|
| Todos os botões | #CDCBC5 | #2B2B2B | Send message, Visit, VIEW, redes sociais, chips, Back to home |
| Hover dos botões | #BDBBB5 | #2B2B2B | Mesmo tom do item ativo do menu |
| Botão "Contact me" | #2B2B2B | #E4E2DD | Única exceção: continua escuro |

### Contraste

| Par | Cores | Razão | Nível |
|---|---|---|---|
| Texto principal sobre o fundo | #2B2B2B / #D9D7D1 | 9.8:1 | AAA |
| Texto secundário (muted) sobre o fundo | #5C5B57 / #D9D7D1 | 4.7:1 | AA |
| Texto secundário sobre card | #5C5B57 / #E4E2DD | 5.3:1 | AA |
| Rótulos de formulário sobre card | #515150 / #E4E2DD | 6.1:1 | AA |
| Placeholders sobre card | #555453 / #E4E2DD | 5.8:1 | AA |
| Texto do menu sobre o fundo do menu | #2B2B2B / #CDCBC5 | 8.7:1 | AAA |
| Texto do menu no item ativo/hover | #2B2B2B / #BDBBB5 | 7.4:1 | AAA |
| Texto secundário do menu (inativo, contador) | #45443F / #CDCBC5 | 6.0:1 | AA |
| Texto do botão "Contact me" | #E4E2DD / #2B2B2B | 10.9:1 | AAA |
| Linha dos campos / contornos sobre card (UI ≥ 3:1) | #7E7D7B / #E4E2DD | 3.2:1 | AA |

## Iguais nos dois modos

### Capas dos projetos

| Projeto | Cor principal | Mais claro (+14%) | Degradê claro (+22%) | Degradê escuro (−20%) |
|---|---|---|---|---|
| Petland | #84054B | #952864 | #9F3C73 | #6A043C |
| memo | #426BC2 | #5C80CB | #6C8CCF | #35569B |
| Public Diploma Registry Platform | #5936A4 | #7052B1 | #7E62B8 | #472B83 |
| Lumina Health | #F79009 | #F8A02B | #F9A83F | #C67307 |
| Skillpath | #45B277 | #5FBD8A | #6EC395 | #378E5F |
| Stayline | #CC322F | #D34F4C | #D75F5D | #A32826 |
| Metricly | #E8590C | #EB702E | #ED7E41 | #BA470A |
| Formora | #0E9F9A | #30ACA8 | #43B4B0 | #0B7F7B |

### Outras cores

| Uso | Cor | Onde |
|---|---|---|
| Ponto "Available for new projects" | #45B277 | Indicador de disponibilidade (pulsa), igual nos dois modos |
| Sombra do dropdown | rgba(0,0,0,.35) | Menu em tablet/mobile |
| Cor do navegador (theme-color) | dark #2B2B2B · light #D9D7D1 | Barra do navegador em celulares, troca com o tema |
| Logotipo — dark mode | #E3E3E1 | assets/img/logo-dark.svg (sem fundo) |
| Logotipo — light mode | #2B2B2B | assets/img/logo-light.svg (sem fundo) |
| Favicon | #2B2B2B + #E4E2DD | assets/img/favicon.svg (com fundo) |
| Imagem de compartilhamento | #2B2B2B · #E3E3E1 · #A3A3A0 | assets/img/og-image.png (1200×630) |

Logos das empresas (About): Senac São Paulo, Foco e CYBERMOON — imagens fornecidas, cores originais nos dois modos.
