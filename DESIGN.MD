# DESIGN SYSTEM & ARQUITETURA MULTI-PÁGINA: Dr. Frank Robson — Frank Robson Advocacia

> **REGRA OBRIGATÓRIA DE OVERRIDE DINÂMICO DE CORES:**
> Se o usuário informar uma paleta customizada no prompt, substitua os tokens de cor mantendo o contraste mínimo WCAG AA/AAA (fundamental para a leitura confortável de idosos e segurados do INSS). Caso contrário, aplique exatamente a paleta padrão *Tailored Charcoal, Warm Parchment & Bordeaux* definida neste documento.

---

## 1. Dados Oficiais do Escritório (Fonte da Verdade — Centralizar em `src/data/escritorio.ts`)
- **Nome Profissional:** Dr. Frank Robson (`Frank Robson Advocacia`)
- **Nome Completo Confirmado (CNA/OAB):** Frank Robson Rego Lima
- **Registro Profissional (Obrigatório no Top Bar, Hero e Rodapé — Provimento OAB 205/2021):** `OAB/MA 22.988` (Subseção Timon — situação regular no CNA)
- **Cargo Institucional & Credenciais Verificadas:**
  - **Secretário-Geral da Comissão de Assistência e Prerrogativas** da OAB Subseção Timon (posse em dezembro de 2025).
  - **Professor Universitário** e especialista em Educação a Distância e Docência no Ensino Superior em **Direito Previdenciário** (apresentado institucionalmente pela OAB/MA).
  - Participação ativa em eventos técnicos da área, incluindo a **Jornada Previdenciária 2026** (OAB/MA) e entrevistas educativas (*Podcast Recorte Jurídico*).
  - Atuação jurídica no **TRF-1** (Tribunal Regional Federal da 1ª Região) e **TJ-MA**, atendendo clientes no **Maranhão e Piauí** (presencial em Timon – MA e online).
  - **Perfil Humano:** Advogado Previdenciário, Professor, Cristão e Pai — comunicação pautada pela didática, clareza e acolhimento.
- **6 Benefícios Principais (Direito Previdenciário / INSS):**
  1. **BPC / LOAS (Idoso e Pessoa com Deficiência):** Benefício assistencial de um salário mínimo mensal para idosos a partir de 65 anos ou pessoas com deficiência/impedimento de longo prazo em situação de vulnerabilidade socioeconômica.
  2. **Salário-Maternidade (Urbano e Rural):** Amparo financeiro às mães seguradas urbanas, autônomas, desempregadas no período de graça e trabalhadoras rurais (agricultoras e pescadoras artesanais).
  3. **Aposentadoria (Urbana e Rural):** Planejamento e requerimento de aposentadoria por idade, tempo de contribuição, especial ou rural, com análise criteriosa de provas e CNIS.
  4. **Auxílio-Doença (Incapacidade Temporária):** Orientação, pedido administrativo, recurso e ação judicial quando o segurado precisa se afastar do trabalho por motivo de saúde ou teve o benefício indeferido/cessado.
  5. **Auxílio-Acidente:** Benefício indenizatório para trabalhadores que sofreram acidente (de trabalho ou de qualquer natureza) e ficaram com sequela permanente que reduz a capacidade laboral.
  6. **Pensão por Morte:** Garantia de proteção financeira aos dependentes (cônjuge, companheiro(a), filhos ou pais dependentes) após o falecimento do segurado urbano ou rural.
- **Atuação Complementar (Exibir em bloco secundário discreto na Página 3, sem diluir o protagonismo Previdenciário):**
  - **Direito do Consumidor:** Cobranças indevidas, golpes bancários/Pix, descontos em empréstimo consignado, negativação indevida e corte irregular de serviços essenciais.
  - **Direito Trabalhista:** Verbas rescisórias, revisão de rescisão, acidente de trabalho e defesa dos direitos do trabalhador.
- **Endereço, Horário e Contatos Oficiais:**
  - **Endereço:** `Av. Jaime Rios, 297 — Parque Piauí, Timon - MA, CEP 65631-210`
  - **Horário de Atendimento:** `Segunda a Sábado, das 08h00 às 18h00`
  - **WhatsApp Oficial (`wa.me`):** `https://wa.me/5586999902860` (Telefone formatado: `(86) 99990-2860`)
  - **Instagram Oficial:** `@frankrobson.advogado` (`https://www.instagram.com/frankrobson.advogado/`)
  - **Threads:** `@frankrobson.advogado` (`https://www.threads.com/@frankrobson.advogado`)
  - **LinkedIn:** `https://br.linkedin.com/in/frank-robson-rego-lima-65b55b158`
- **RESTRIÇÕES CRÍTICAS DE DADOS E ÉTICA OAB (NUNCA VIOLAR):**
  - **NUNCA** exibir "Dr. Frankrin" no site (esse é apenas o nome da pasta local de imagens; o nome correto é **Dr. Frank Robson**).
  - **NÃO** incluir histórico eleitoral (candidaturas a vereador ou dados do TSE) no portal advocatício.
  - **NÃO** afirmar inscrição suplementar na OAB/PI (exibir apenas `OAB/MA 22.988` e informar atuação presencial em Timon – MA e atendimento no Maranhão, Piauí e online).
  - **NÃO** inventar instituição ou ano de graduação em Direito (não confirmados em fonte aberta; citar apenas a docência/especialização em Direito Previdenciário apresentada pela OAB/MA e a formação acadêmica confirmada).
  - **Ética OAB (Provimento 205/2021):** Tom didático, humano e estritamente informativo. Proibido usar *"causa ganha"*, *"aprovação garantida"*, *"consulta grátis"*, *"desconto"*, valores (`R$`) ou superlativos mercantilistas (*"o melhor advogado"*).

---

## 2. Mapeamento Obrigatório de Imagens (Zero Placeholders ou Avatares de Iniciais)
Copiar os arquivos das pastas locais para `public/images/frank-robson/` e renomear para slugs limpos (ou manter os nomes exatos mapeados em `src/data/escritorio.ts`), respeitando rigorosamente a resolução e o papel editorial de cada imagem:

### A) Retratos de Estúdio (Origem: `Documentos\shifttab-utils\Clientes\Dr.Frankrin\imagens\`)
1. `Gemini_Generated_Image_429cxu429cxu429c.jpeg` *(retrato waist-up, terno carvão, camisa branca, gravata vinho, fundo taupe)*:
   - **Uso:** **Foto Principal da Hero (Página 1)** (`aspect-[3/4] object-cover object-top`) e **base para `og:image`** (`app/opengraph-image` / metadata).
2. `Gemini_Generated_Image_ewjh9vewjh9vewjh.jpeg` *(retrato waist-up, terno azul-marinho, braços cruzados, fundo off-white)*:
   - **Uso:** **Seção "Sobre o Dr. Frank" na Home (Página 1)** (`aspect-[4/5] object-cover object-top`).
3. `Gemini_Generated_Image_hj9oh1hj9oh1hj9o.jpeg` *(retrato sentado, colete azul-marinho, camisa branca, fundo cinza-quente)*:
   - **Uso:** **Retrato principal da Página 2 (Sobre)** e **Cartão de Atendimento na Página 5 (Contato & Agendamento)**.

### B) Fotos Reais Institucionais (Origem: `C:\Users\Victor\ShiftTab\Shared\conteudo\` — ou verificar se há cópias na pasta do cliente)
4. `frank-robson-jornada-oab.jpg` (`1200x1600` — Jornada Previdenciária 2026):
   - **Uso:** Card de destaque na seção **Atuação Institucional & OAB** (Página 1 e Página 2 — Sobre).
5. `frank-robson-comissao-oab.jpg` (`1320x812` — Diretoria da Comissão de Prerrogativas da OAB Subseção Timon):
   - **Uso:** Galeria institucional horizontal na **Página 2 (Sobre)** (`aspect-[16/10] object-cover`).
6. `frank-robson-posse-oab.jpg` (`582x777` — Recebendo portaria de nomeação como Secretário-Geral da Comissão de Prerrogativas):
   - **Uso:** Card vertical na **Página 2 (Sobre)** (`max-w-[360px] aspect-[3/4] object-cover object-top`).
7. `frank-robson-entrevista.jpg` (`360x640` — Podcast Recorte Jurídico):
   - **Uso:** **NUNCA** expandir em cards largos. Usar apenas em card vertical compacto (`max-w-[240px] aspect-[9/16] object-cover`) na seção de **Conteúdo Educativo & Imprensa** da Página 2 (Sobre), ou omitir se preferir manter apenas as 3 fotos institucionais de maior resolução.

---

## 3. Filosofia Visual e Proibições Estritas (Editorial Didático — Anti-Slop)
- **Conceito:** *Editorial Tailored Charcoal & Bordeaux* — evolui a marca atual do Instagram (`FR` em preto/grafite + dourado) para um padrão editorial sereno, acolhedor e respeitável, harmonizando diretamente com o terno carvão, a gravata vinho-bordô e o fundo taupe do retrato principal.
- **PROIBIÇÕES ABSOLUTAS:**
  - NUNCA use artes promocionais carregadas, dourado amarelo-metálico gritante, gradientes roxos/azuis de SaaS, sombras neon, fundo `#FFFFFF` chapado ou fonte Inter.
  - NUNCA use `rounded-xl`, `rounded-2xl` ou `rounded-3xl` em cards, fotos ou botões. Utilize **cantos precisos e sóbrios (`rounded-[2px]` ou `rounded-none`)**.
  - NUNCA aplique `tracking` negativo em parágrafos (`<p>` e `<li>` sempre com `tracking-normal`, tamanho mínimo `16px` / `md:text-[17px]` e `leading-relaxed` para máxima acessibilidade de idosos e trabalhadores rurais).
  - NUNCA use martelos, balanças 3D genéricas ou placeholders de iniciais.
- **ARQUITETURA MULTI-PÁGINA OBRIGATÓRIA (5 Páginas Independentes):**
  Navegação controlada pelo Header fixo e Footer (com `window.scrollTo({ top: 0, behavior: 'smooth' })` ao trocar de página e menu mobile funcional):
  1. `INÍCIO` (Top Bar OAB/MA, Hero 12 cols, Faixa de Credenciais, Grid dos 6 Benefícios do INSS, Seção *Sobre o Dr. Frank*, Faixa Institucional OAB Timon e Triagem Rápida clicável para WhatsApp)
  2. `SOBRE` (História humana e didática do Advogado e Professor, foto sentado, Galeria Institucional OAB/MA + Jornada Previdenciária 2026 + Comissão de Prerrogativas e 3 Pilares do Escritório)
  3. `BENEFÍCIOS DO INSS` (6 painéis detalhados alternando claro/escuro traduzindo direitos e documentos + bloco complementar de Consumidor/Trabalhista + Accordion de FAQ)
  4. `COMO FUNCIONA` (Jornada do Segurado em 4 passos sem juridiquês + comparativo Presencial em Timon-MA vs. Online no MA/PI)
  5. `CONTATO` (Configurador inteligente de benefício para WhatsApp `(86) 99990-2860` + cartão do escritório na Av. Jaime Rios, 297, horários de segunda a sábado e redes)

---

## 4. Paleta de Cores (Tailored Charcoal, Warm Parchment & Bordeaux — Ritmo Alternado)
Alternar seções claras em pergaminho/pedra quente (que garantem leitura leve e acolhedora) com blocos em carvão alfaiataria (que ancoram autoridade jurídica e valorizam o monograma `FR` em dourado fosco):

- **Fundo Claro Principal (Warm Parchment):** `#F5F2EC`
- **Surface Clara Secundária (Alabaster Linen):** `#FCFBF8` com borda `1px solid #E2DDD3`
- **Surface Taupe Suave (Harmoniza com o fundo do retrato Hero):** `#EAE4DA`
- **Fundo Escuro Principal (Tailored Charcoal):** `#1B1C1E`
- **Surface Escura Secundária (Graphite Slate):** `#25272A` com borda `1px solid rgba(184, 151, 98, 0.26)`
- **Accent Principal (Editorial Bordeaux — ecoa a gravata vinho do Hero):** `#72262E` (hover `#5B1D24`) — usar em CTAs principais, marcadores de destaque e bordas ativas sobre claro
- **Accent Editorial (Muted Gold / Dourado Fosco — evolui a marca FR):** `#B89762` (hover `#CCA972`) — usar em itálicos sobre escuro, monograma `FR`, linhas finas e eyebrows
- **Textos sobre Fundo Claro:**
  - Título: `#1B1C1E`
  - Corpo: `#3C3A38`
  - Metadados / Legendas: `#6C6862`
- **Textos sobre Fundo Escuro:**
  - Título: `#F5F2EC`
  - Corpo: `#D0CCC4`
  - Metadados / Legendas: `#97928A`

---

## 5. Tipografia e Regras de Estilo Editorial
Importar via `next/font/google`:
- **Títulos (`h1`, `h2`, `h3`) e Monograma `FR`:** `Libre Baskerville`, pesos `400`, `700` e `italic` (seriedade jurídica com calor acadêmico de professor).
- **Corpo, Botões e Interface:** `Work Sans`, pesos `400`, `500`, `600` (alta legibilidade para todos os públicos).
- **Registros OAB, Horários, Numeração e Tags:** `JetBrains Mono`, pesos `400`, `500`.

### Regras Tipográficas e Visuais Obrigatórias:
1. **Itálico Editorial Contrastado:** Em todo `h1` e `h2` principal, destacar 1 ou 2 palavras-chave com `<span className="italic font-normal text-[#72262E]">palavra</span>` (sobre claro) ou `text-[#B89762]` (sobre escuro).
2. **Monograma `<MonogramFR />`:** Componente tipográfico limpo em `Libre Baskerville` (`FR` dentro de moldura fina `w-9 h-9 border border-[#B89762]/65 bg-[#1B1C1E] text-[#F5F2EC]`), preservando o DNA da marca `FR` com refinamento editorial.
3. **Ícones:** `lucide-react` exclusivamente com `strokeWidth={1.5}` (`ShieldCheck`, `HeartHandshake`, `Baby`, `BriefcaseMedical`, `FileCheck2`, `Scale`, `BookOpen`, `Award`, `MapPin`, `Phone`, `Clock`, `ArrowRight`, `ChevronDown`, `Check`).

---

## 6. Especificação Detalhada das 5 Páginas

### PÁGINA 1: `INÍCIO` (7 Seções com Ritmo Claro / Escuro)
1. **Top Bar + Header Fixo (`#FCFBF8/95 backdrop-blur-md border-b border-[#E2DDD3]`):**
   - **Top Bar (`#1B1C1E`, `JetBrains Mono text-[11px] text-[#97928A]`):** `OAB/MA 22.988 • DIREITO PREVIDENCIÁRIO (INSS)` à esquerda | `TIMON - MA • ATUAÇÃO NO MARANHÃO, PIAUÍ E ONLINE • SEG–SÁB 08H ÀS 18H` à direita.
   - **Header Principal:**
     - Esquerda: `<MonogramFR />` + `FRANK ROBSON` (`Libre Baskerville text-base tracking-[0.06em] text-[#1B1C1E]`) + sub-label `ADVOCACIA PREVIDENCIÁRIA`.
     - Centro: 5 links (`INÍCIO`, `SOBRE`, `BENEFÍCIOS DO INSS`, `COMO FUNCIONA`, `CONTATO`). Link ativo com fio inferior de `2px` em `#72262E`.
     - Direita: Telefone `(86) 99990-2860` + Botão reto `#72262E` texto `#FCFBF8` (`hover:bg-[#5B1D24]`): `FALAR NO WHATSAPP`.
2. **Hero Section (`#F5F2EC` — Clareza, Autoridade e Acolhimento):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12 items-center py-16 lg:py-24`).
   - **Esquerda (7 cols):**
     - Eyebrow (`JetBrains Mono text-[11px] tracking-[0.16em] text-[#72262E] uppercase`): `DIREITO PREVIDENCIÁRIO • MARANHÃO E PIAUÍ`
     - H1 (`Libre Baskerville text-3xl sm:text-4xl lg:text-[48px] leading-[1.14] text-[#1B1C1E]`): `"Orientação clara e firme para garantir o seu <span class='italic font-normal text-[#72262E]'>benefício no INSS</span>"`
     - Subtítulo (`Work Sans text-base md:text-[17px] text-[#3C3A38] leading-relaxed tracking-normal max-w-xl`): Atuação dedicada em **BPC/LOAS, Salário-Maternidade, Aposentadoria urbana e rural, Auxílio-Doença, Auxílio-Acidente e Pensão por Morte**, explicando cada etapa do seu direito sem juridiquês.
     - 2 Botões Retos (`rounded-[2px]`):
       - Primário (`bg-[#72262E] text-[#FCFBF8] hover:bg-[#5B1D24]`): `ANALISAR MEU BENEFÍCIO NO WHATSAPP →`
       - Secundário (`border border-[#1B1C1E]/30 text-[#1B1C1E] hover:border-[#72262E]`): `VER BENEFÍCIOS DO INSS` (abre Página 3).
     - Assinatura de credenciais abaixo (`text-xs text-[#6C6862] tracking-normal`): `OAB/MA 22.988 • Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Timon • Professor em Direito Previdenciário`.
   - **Direita (5 cols):**
     - Foto principal `Gemini_Generated_Image_429cxu429cxu429c.jpeg` (`aspect-[3/4] object-cover object-top`) em moldura arquitetônica limpa (`border border-[#B89762]/50 p-2 bg-[#EAE4DA]`).
     - Placa editorial no canto inferior esquerdo (`bg-[#1B1C1E] text-[#F5F2EC] px-5 py-3.5 border-l-2 border-[#B89762]`): `Dr. Frank Robson` + `OAB/MA 22.988 • Especialista em INSS`.
3. **Faixa de Autoridade e Proximidade (`#1B1C1E`):**
   - Grid 4 colunas separadas por linhas verticais (`divide-y md:divide-y-0 md:divide-x divide-[#F5F2EC]/12`):
     - `OAB/MA 22.988` (`INSCRIÇÃO REGULAR • TRF-1 E TJ-MA`)
     - `COMISSÃO OAB` (`SECRETÁRIO-GERAL DE PRERROGATIVAS — TIMON`)
     - `PROFESSOR` (`DOCÊNCIA E DIDÁTICA EM PREVIDENCIÁRIO`)
     - `SEG A SÁB` (`PRESENCIAL EM TIMON - MA & ONLINE NO MA/PI`)
4. **Grid dos 6 Benefícios do INSS (`#F5F2EC`):**
   - Cabeçalho centralizado: Linha fina `#72262E` + Eyebrow `DIREITO PREVIDENCIÁRIO` + H2 `"Benefícios do INSS que <span class='italic font-normal text-[#72262E]'>defendemos</span> para você e sua família"`.
   - Grid `md:grid-cols-3 gap-6`:
     - **Card 01 (Destaque em `#1B1C1E` com texto claro e acento `#B89762`):** *BPC / LOAS (Idoso e Pessoa com Deficiência)*.
     - **Card 02 (`#FCFBF8` com borda superior `2px solid #72262E`):** *Salário-Maternidade (Urbano e Rural)*.
     - **Cards 03 a 06 (`#FCFBF8` com borda `1px solid #E2DDD3`):** *Aposentadoria (Urbana e Rural)*, *Auxílio-Doença (Incapacidade Temporária)*, *Auxílio-Acidente*, *Pensão por Morte*.
   - Cada card traz código (`01 //` a `06 //`), explicação acessível (`tracking-normal`) e ação `ENTENDER ESTE DIREITO →` (abre Página 3).
5. **Seção "Sobre o Dr. Frank Robson" na Home (`#1B1C1E`):**
   - Grid 12 colunas (`items-center gap-12`):
   - **Esquerda (5 cols):** Retrato `Gemini_Generated_Image_ewjh9vewjh9vewjh.jpeg` (`aspect-[4/5] object-cover object-top`) em moldura fina `border border-[#B89762]/40 p-2 bg-[#25272A]`.
   - **Direita (7 cols):** Eyebrow `ADVOGADO, PROFESSOR E COMPROMISSO HUMANO` + H2 `"Técnica previdenciária explicada com <span class='italic font-normal text-[#B89762]'>clareza e respeito</span>"` + texto destacando a união entre o rigor da advocacia previdenciária (TRF-1 e TJ-MA), a didática de professor universitário e os valores pessoais (cristão, pai e próximo das famílias de Timon, Maranhão e Piauí) + citação em `Libre Baskerville italic`: *"Quando o segurado entende o seu direito com clareza, o medo da burocracia dá lugar à segurança."* + botão `CONHECER TRAJETÓRIA COMPLETA →` (Página 2).
6. **Faixa de Presença Institucional na OAB (`#EAE4DA`):**
   - Bloco compacto com a foto real `frank-robson-jornada-oab.jpg` (`max-w-[280px] aspect-[3/4] object-cover`) ao lado do texto destacando sua atuação como **Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Subseção Timon** e participação na **Jornada Previdenciária 2026**, reforçando credibilidade real fora das telas.
7. **Triagem Rápida "Qual benefício você precisa avaliar hoje?" (`#1B1C1E`):**
   - 6 botões retangulares (`bg-[#25272A] border border-[#F5F2EC]/12 hover:border-[#B89762]`):
     - *"Quero saber se tenho direito ao BPC / LOAS (Idoso ou PcD)"*
     - *"Quero dar entrada no Salário-Maternidade (Urbano ou Rural)"*
     - *"Quero avaliar minha Aposentadoria (Urbana ou Rural)"*
     - *"Preciso de Auxílio-Doença ou meu benefício foi negado/cortado"*
     - *"Sofri acidente e quero avaliar Auxílio-Acidente"*
     - *"Preciso de orientação sobre Pensão por Morte"*
   - Clicar leva à Página 5 já com o benefício pré-selecionado para o WhatsApp `(86) 99990-2860`.

---

### PÁGINA 2: `SOBRE` (História, Didática e Galeria Institucional OAB)
1. **Inner Hero (`#1B1C1E`):** Breadcrumb `INÍCIO / SOBRE` + H1 `"Dr. Frank <span class='italic font-normal text-[#B89762]'>Robson</span>"` + `OAB/MA 22.988 • Advogado Previdenciário e Professor`.
2. **Biografia e Propósito (`#F5F2EC`):**
   - Grid 12 colunas (`gap-12 items-start`):
   - **Esquerda (5 cols):** Retrato sentado `Gemini_Generated_Image_hj9oh1hj9oh1hj9o.jpeg` (`aspect-[3/4] object-cover object-top`) em moldura editorial `border border-[#B89762]/45 p-2 bg-[#FCFBF8]`.
   - **Direita (7 cols):** História profissional e humana destacando o trabalho junto a trabalhadores urbanos, agricultores, idosos e mães no Maranhão e Piauí, sua atuação como professor universitário e especialista em Docência no Ensino Superior em Direito Previdenciário, sua formação acadêmica (Licenciatura em Física pelo IFPI, base analítica rigorosa) e sua atuação institucional na OAB Subseção Timon.
3. **Os 3 Pilares do Escritório (`#1B1C1E`):**
   - 3 cards em `#25272A` com topo `#B89762`: **Didática sem Juridiquês**, **Análise Previdenciária Rigorosa** e **Acolhimento e Transparência**.
4. **Atuação Institucional & Eventos OAB (`#F5F2EC`):**
   - Galeria editorial limpa com as fotos reais da pasta de conteúdo (sem distorcer proporções):
     - `frank-robson-comissao-oab.jpg` — *Diretoria da Comissão de Assistência e Prerrogativas — OAB Subseção Timon*
     - `frank-robson-posse-oab.jpg` — *Posse como Secretário-Geral da Comissão de Prerrogativas (Dez/2025)*
     - `frank-robson-jornada-oab.jpg` — *Participação na Jornada Previdenciária 2026 — OAB/MA*

---

### PÁGINA 3: `BENEFÍCIOS DO INSS` (Detalhamento Didático + FAQ)
1. **Inner Hero (`#1B1C1E`):** Breadcrumb `INÍCIO / BENEFÍCIOS DO INSS` + H1 `"Guia claro dos seus <span class='italic font-normal text-[#B89762]'>direitos no INSS</span>"`.
2. **6 Painéis Detalhados em Alternância Claro (`#FCFBF8`) / Escuro (`#1B1C1E`):**
   - Cada painel em 2 colunas: à esquerda, explicação didática (como se o professor estivesse explicando na mesa do escritório) de quem costuma ter direito e os erros comuns que fazem o INSS negar + botão `AVALIAR ESTE BENEFÍCIO NO WHATSAPP →`; à direita, checklist de **4 a 5 pontos essenciais** (ex.: *Análise do CadÚnico e renda familiar*, *Laudos médicos atualizados*, *Provas de atividade rural*, *Extrato CNIS*).
3. **Bloco Complementar: Apoio em Direito do Consumidor e Trabalhista (`#EAE4DA`):**
   - Seção sóbria de 2 colunas informando que o escritório também auxilia clientes em demandas relacionadas a **Direito do Consumidor** (golpes bancários/Pix, descontos indevidos em consignado, SPC/Serasa, corte de água/energia) e **Direito Trabalhista** (rescisão, verbas atrasadas e acidente de trabalho).
4. **Perguntas Frequentes em Accordion (`#1B1C1E`):**
   - Acordeão interativo respondendo dúvidas reais:
     - *Meu benefício foi negado pelo INSS. Ainda posso recorrer ou entrar na Justiça?*
     - *Trabalhador rural sem carteira assinada consegue aposentadoria ou salário-maternidade?*
     - *Idoso que nunca contribuiu para o INSS pode receber BPC/LOAS?*
     - *Qual a diferença entre Auxílio-Doença e Auxílio-Acidente?*
     - *Moro no Piauí ou no interior do Maranhão. Posso ser atendido online?*

---

### PÁGINA 4: `COMO FUNCIONA` (Jornada do Segurado em 4 Passos)
1. **Inner Hero (`#1B1C1E`):** Breadcrumb `INÍCIO / COMO FUNCIONA` + H1 `"Do primeiro contato ao <span class='italic font-normal text-[#B89762]'>acompanhamento</span> no INSS"`.
2. **Jornada em 4 Etapas (`#F5F2EC`):**
   - Grid 4 colunas com numeração `01 //` a `04 //` e fio superior `#72262E`:
     - `01 // Escuta e Triagem`: Você envia sua dúvida pelo WhatsApp ou visita o escritório em Timon.
     - `02 // Análise Documental`: Revisão cuidadosa do CNIS, laudos, provas rurais ou cartas de indeferimento.
     - `03 // Estratégia Jurídica`: Definição clara do melhor caminho (requerimento administrativo, recurso ou ação judicial no TRF-1).
     - `04 // Acompanhamento Próximo`: Atualizações em linguagem simples sobre cada passo do processo até a decisão.
3. **Atendimento Presencial (Seg a Sáb) ou 100% Online (`#1B1C1E`):**
   - Comparativo em 2 colunas destacando a conveniência do atendimento aos sábados em Timon (`Av. Jaime Rios, 297`) e a praticidade do atendimento digital pelo WhatsApp para todo o Maranhão e Piauí.

---

### PÁGINA 5: `CONTATO` (WhatsApp Inteligente + Escritório em Timon)
1. **Inner Hero (`#1B1C1E`):** Breadcrumb `INÍCIO / CONTATO` + H1 `"Fale com a <span class='italic font-normal text-[#B89762]'>Frank Robson Advocacia</span>"`.
2. **Configurador de Pré-Atendimento + Cartão do Escritório (`#F5F2EC`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12`):
   - **Esquerda (7 cols — Formulário Direto para WhatsApp):**
     - Seleção do Benefício/Assunto (`BPC / LOAS`, `Salário-Maternidade`, `Aposentadoria Urbana ou Rural`, `Auxílio-Doença`, `Auxílio-Acidente`, `Pensão por Morte`, `Consumidor / Trabalhista`).
     - Modalidade (`Atendimento Presencial — Timon/MA` ou `Atendimento Online — MA/PI/Brasil`).
     - Campos: `Seu Nome *`, `Cidade / Estado`, `Conte brevemente sua situação (ex: pedido novo, benefício negado, dúvida sobre documentos)`.
     - Botão reto `#72262E` (`hover:bg-[#5B1D24]`): `ENVIAR MENSAGEM NO WHATSAPP →` (monta mensagem estruturada e abre `https://wa.me/5586999902860?text=...`).
   - **Direita (5 cols — Cartão do Escritório):**
     - Cabeçalho do cartão com miniatura do retrato `Gemini_Generated_Image_hj9oh1hj9oh1hj9o.jpeg` (`w-20 h-20 object-cover object-top border border-[#B89762]/50`) ao lado de `Dr. Frank Robson` e `OAB/MA 22.988`.
     - Endereço: `Av. Jaime Rios, 297 — Parque Piauí, Timon - MA, CEP 65631-210` + botão `ABRIR NO GOOGLE MAPS`.
     - WhatsApp Direto: `(86) 99990-2860`.
     - Horário: `Segunda a Sábado, das 08h00 às 18h00`.
     - Redes oficiais: `@frankrobson.advogado` (Instagram e Threads) e LinkedIn.

---

## 7. Rodapé Global (`#141517` — Presente nas 5 Páginas)
- Grid 4 colunas (`border-t border-[#F5F2EC]/10`):
  1. **Identidade:** `<MonogramFR />` + `Frank Robson Advocacia`, resumo de atuação previdenciária e `Dr. Frank Robson Rego Lima — OAB/MA 22.988`.
  2. **Navegação:** Links para as 5 páginas do portal.
  3. **Benefícios (INSS):** BPC/LOAS, Salário-Maternidade, Aposentadoria, Auxílio-Doença, Auxílio-Acidente e Pensão por Morte.
  4. **Escritório & Contato:** `Av. Jaime Rios, 297 — Parque Piauí, Timon - MA`, `(86) 99990-2860`, `Seg–Sáb 08h–18h` e `@frankrobson.advogado`.
- Barra inferior de copyright + nota ética OAB (`Conteúdo de caráter estritamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.`).