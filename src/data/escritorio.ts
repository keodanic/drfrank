/**
 * Fonte única de verdade dos dados oficiais do escritório.
 * Origem: DESIGN.md, Seção 1 (dados verificados em CNA/OAB, OAB/MA, Google Maps e perfis oficiais).
 *
 * Restrições éticas (Provimento OAB nº 205/2021) aplicadas aqui:
 * - Sem histórico eleitoral, sem inscrição na OAB/PI, sem faculdade de Direito não confirmada.
 * - Sem promessa de resultado, gratuidade, valores, descontos ou superlativos.
 */

export const escritorio = {
  nomeProfissional: "Dr. Frank Robson",
  nomeEscritorio: "Frank Robson Advocacia",
  nomeCompleto: "Frank Robson Rego Lima",
  oab: "OAB/MA 22.988",
  oabSubsecao: "Subseção Timon",
  areaPrincipal: "Direito Previdenciário (INSS)",
  abrangencia: "Atendimento presencial em Timon - MA e online no Maranhão e Piauí",
  tribunais: ["TRF-1", "TJ-MA"],
  credenciais: {
    cargoOab:
      "Secretário-Geral da Comissão de Assistência e Prerrogativas da OAB Subseção Timon",
    posseOab: "Dezembro de 2025",
    docencia:
      "Professor Universitário e especialista em Educação a Distância e Docência no Ensino Superior em Direito Previdenciário",
    formacaoConfirmada: "Licenciatura em Física — Instituto Federal do Piauí (IFPI)",
    eventos: [
      "Jornada Previdenciária 2026 — OAB Subseção Timon",
      "Podcast Recorte Jurídico — entrevista educativa (2025)",
    ],
    perfilHumano: "Advogado Previdenciário, Professor, Cristão e Pai",
  },
  endereco: {
    logradouro: "Av. Jaime Rios, 297",
    bairro: "Parque Piauí",
    cidade: "Timon",
    uf: "MA",
    cep: "65631-210",
    completo: "Av. Jaime Rios, 297 — Parque Piauí, Timon - MA, CEP 65631-210",
    curto: "Av. Jaime Rios, 297 — Parque Piauí, Timon - MA",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Frank+Robson+Advocacia+Av.+Jaime+Rios+297+Parque+Piau%C3%AD+Timon+MA",
  },
  horario: {
    resumido: "Seg a Sáb, 08h00 às 18h00",
    completo: "Segunda a Sábado, das 08h00 às 18h00",
    compacto: "Seg–Sáb 08h–18h",
  },
  contato: {
    whatsappNumero: "5586999902860",
    telefoneFormatado: "(86) 99990-2860",
    telefoneHref: "tel:+5586999902860",
  },
  redes: {
    instagramHandle: "@frankrobson.advogado",
    instagram: "https://www.instagram.com/frankrobson.advogado/",
    threads: "https://www.threads.com/@frankrobson.advogado",
    linkedin: "https://br.linkedin.com/in/frank-robson-rego-lima-65b55b158",
  },
  notaEtica:
    "Conteúdo de caráter estritamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.",
} as const;

/** Monta o link oficial do WhatsApp com mensagem opcional. */
export function whatsappLink(mensagem?: string): string {
  const base = `https://wa.me/${escritorio.contato.whatsappNumero}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

export const imagens = {
  hero: {
    src: "/images/frank-robson/Gemini_Generated_Image_429cxu429cxu429c.jpeg",
    alt: "Dr. Frank Robson, advogado previdenciário, de terno carvão, camisa branca e gravata vinho",
    width: 1752,
    height: 2336,
  },
  sobreHome: {
    src: "/images/frank-robson/Gemini_Generated_Image_ewjh9vewjh9vewjh.jpeg",
    alt: "Dr. Frank Robson de terno azul-marinho e braços cruzados",
    width: 1752,
    height: 2336,
  },
  sentado: {
    src: "/images/frank-robson/Gemini_Generated_Image_hj9oh1hj9oh1hj9o.jpeg",
    alt: "Dr. Frank Robson sentado, de colete azul-marinho e camisa branca",
    width: 1752,
    height: 2336,
  },
  jornada: {
    src: "/images/frank-robson/frank-robson-jornada-oab.jpg",
    alt: "Dr. Frank Robson na Jornada Previdenciária 2026 da OAB Subseção Timon",
    width: 1200,
    height: 1600,
  },
  comissao: {
    src: "/images/frank-robson/frank-robson-comissao-oab.jpg",
    alt: "Diretoria da Comissão de Assistência e Prerrogativas da OAB Subseção Timon, com o Dr. Frank Robson",
    width: 1320,
    height: 812,
  },
  posse: {
    src: "/images/frank-robson/frank-robson-posse-oab.jpg",
    alt: "Dr. Frank Robson recebendo a portaria de nomeação como Secretário-Geral da Comissão de Prerrogativas da OAB Timon",
    width: 582,
    height: 777,
  },
  entrevista: {
    src: "/images/frank-robson/frank-robson-entrevista.jpg",
    alt: "Dr. Frank Robson em entrevista educativa ao Podcast Recorte Jurídico",
    width: 360,
    height: 640,
  },
} as const;

export type BeneficioId =
  | "bpc-loas"
  | "salario-maternidade"
  | "aposentadoria"
  | "auxilio-doenca"
  | "auxilio-acidente"
  | "pensao-por-morte"
  | "consumidor-trabalhista";

export type Beneficio = {
  id: Exclude<BeneficioId, "consumidor-trabalhista">;
  codigo: string;
  titulo: string;
  subtitulo: string;
  resumo: string;
  quemTemDireito: string;
  errosComuns: string;
  checklist: string[];
  triagem: string;
  rotuloContato: string;
};

export const beneficios: Beneficio[] = [
  {
    id: "bpc-loas",
    codigo: "01",
    titulo: "BPC / LOAS",
    subtitulo: "Idoso e Pessoa com Deficiência",
    resumo:
      "Benefício assistencial de um salário mínimo mensal para idosos a partir de 65 anos ou pessoas com deficiência ou impedimento de longo prazo em situação de vulnerabilidade socioeconômica.",
    quemTemDireito:
      "Pessoas idosas a partir de 65 anos e pessoas com deficiência ou doença que causa impedimento de longo prazo, cuja família tenha renda baixa. Não é preciso ter contribuído para o INSS: trata-se de um benefício assistencial.",
    errosComuns:
      "Cadastro Único desatualizado, cálculo errado da renda da família e laudos médicos que não descrevem as limitações do dia a dia estão entre os motivos mais frequentes de negativa.",
    checklist: [
      "Cadastro Único (CadÚnico) atualizado nos últimos 2 anos",
      "Análise da renda e da composição do grupo familiar",
      "Laudos e relatórios médicos recentes, com CID e limitações descritas",
      "Documentos pessoais de todos que moram na casa",
      "Comprovante de residência atualizado",
    ],
    triagem: "Quero saber se tenho direito ao BPC / LOAS (Idoso ou PcD)",
    rotuloContato: "BPC / LOAS",
  },
  {
    id: "salario-maternidade",
    codigo: "02",
    titulo: "Salário-Maternidade",
    subtitulo: "Urbano e Rural",
    resumo:
      "Amparo financeiro às mães seguradas urbanas, autônomas, desempregadas no período de graça e trabalhadoras rurais, como agricultoras e pescadoras artesanais.",
    quemTemDireito:
      "Mães com carteira assinada, contribuintes individuais, MEIs, desempregadas que ainda mantêm a qualidade de segurada e trabalhadoras rurais em regime de economia familiar. Também vale para adoção e guarda judicial.",
    errosComuns:
      "Falta de prova da atividade rural, contribuições em atraso ou pedido feito depois do prazo costumam levar o INSS a negar o benefício.",
    checklist: [
      "Certidão de nascimento da criança ou termo de adoção/guarda",
      "Extrato CNIS com o histórico de contribuições",
      "Provas de atividade rural (declarações, notas, cadastros)",
      "Verificação do período de graça para desempregadas",
    ],
    triagem: "Quero dar entrada no Salário-Maternidade (Urbano ou Rural)",
    rotuloContato: "Salário-Maternidade",
  },
  {
    id: "aposentadoria",
    codigo: "03",
    titulo: "Aposentadoria",
    subtitulo: "Urbana e Rural",
    resumo:
      "Planejamento e requerimento de aposentadoria por idade, tempo de contribuição, especial ou rural, com análise criteriosa de provas e do CNIS.",
    quemTemDireito:
      "Trabalhadores urbanos e rurais que atingiram a idade e o tempo exigidos pelas regras atuais ou pelas regras de transição da Reforma da Previdência, além de quem trabalhou exposto a agentes nocivos.",
    errosComuns:
      "Vínculos faltando no CNIS, períodos rurais sem documentos e a escolha de uma regra menos vantajosa podem atrasar ou reduzir a aposentadoria.",
    checklist: [
      "Extrato CNIS completo e conferido vínculo a vínculo",
      "Carteiras de trabalho e carnês de contribuição",
      "Provas de atividade rural ou de atividade especial (PPP)",
      "Simulação das regras de transição aplicáveis",
      "Planejamento da data mais adequada para o pedido",
    ],
    triagem: "Quero avaliar minha Aposentadoria (Urbana ou Rural)",
    rotuloContato: "Aposentadoria Urbana ou Rural",
  },
  {
    id: "auxilio-doenca",
    codigo: "04",
    titulo: "Auxílio-Doença",
    subtitulo: "Incapacidade Temporária",
    resumo:
      "Orientação, pedido administrativo, recurso e ação judicial quando o segurado precisa se afastar do trabalho por motivo de saúde ou teve o benefício indeferido ou cessado.",
    quemTemDireito:
      "Segurados que ficaram temporariamente incapazes para o trabalho por doença ou acidente e que cumprem a carência exigida, com exceções previstas em lei para doenças graves e acidentes.",
    errosComuns:
      "Atestados genéricos, perícia sem documentos de apoio e perda da qualidade de segurado são causas frequentes de indeferimento ou de corte do benefício.",
    checklist: [
      "Laudos, exames e receitas que comprovem a incapacidade",
      "Carta de indeferimento ou de cessação do INSS, se houver",
      "Extrato CNIS para conferir a qualidade de segurado",
      "Preparação para a perícia médica",
    ],
    triagem: "Preciso de Auxílio-Doença ou meu benefício foi negado/cortado",
    rotuloContato: "Auxílio-Doença",
  },
  {
    id: "auxilio-acidente",
    codigo: "05",
    titulo: "Auxílio-Acidente",
    subtitulo: "Sequela que reduz a capacidade",
    resumo:
      "Benefício indenizatório para trabalhadores que sofreram acidente, de trabalho ou de qualquer natureza, e ficaram com sequela permanente que reduz a capacidade de trabalho.",
    quemTemDireito:
      "Empregados, trabalhadores avulsos, empregados domésticos e segurados especiais rurais que, após um acidente, ficaram com sequela permanente. O benefício pode ser recebido junto com o salário.",
    errosComuns:
      "Muitos trabalhadores voltam ao serviço sem saber desse direito. A falta de exames que mostrem a sequela também costuma levar à negativa.",
    checklist: [
      "Registro do acidente (CAT, boletim de ocorrência ou prontuário)",
      "Exames e laudos que descrevam a sequela permanente",
      "Histórico de auxílio-doença anterior, se houver",
      "Documentos do vínculo de trabalho na data do acidente",
    ],
    triagem: "Sofri acidente e quero avaliar Auxílio-Acidente",
    rotuloContato: "Auxílio-Acidente",
  },
  {
    id: "pensao-por-morte",
    codigo: "06",
    titulo: "Pensão por Morte",
    subtitulo: "Proteção aos dependentes",
    resumo:
      "Proteção financeira aos dependentes — cônjuge, companheiro(a), filhos ou pais dependentes — após o falecimento do segurado urbano ou rural.",
    quemTemDireito:
      "Dependentes de quem era segurado do INSS ou já estava aposentado na data do falecimento. A ordem dos dependentes e o tempo de pagamento seguem regras específicas.",
    errosComuns:
      "Dificuldade em provar a união estável, dúvida sobre a qualidade de segurado do falecido e pedido fora do prazo podem reduzir ou impedir a pensão.",
    checklist: [
      "Certidão de óbito e documentos do falecido",
      "Provas de casamento, união estável ou dependência econômica",
      "Extrato CNIS do segurado falecido",
      "Provas de atividade rural, quando for o caso",
      "Atenção ao prazo para pagamento desde a data do óbito",
    ],
    triagem: "Preciso de orientação sobre Pensão por Morte",
    rotuloContato: "Pensão por Morte",
  },
];

/** Opções do configurador de pré-atendimento (Página 5). */
export const assuntosContato: { id: BeneficioId; rotulo: string }[] = [
  ...beneficios.map((b) => ({ id: b.id, rotulo: b.rotuloContato })),
  { id: "consumidor-trabalhista", rotulo: "Consumidor / Trabalhista" },
];

export const modalidades = [
  { id: "presencial", rotulo: "Atendimento Presencial — Timon/MA" },
  { id: "online", rotulo: "Atendimento Online — MA/PI/Brasil" },
] as const;

export const atuacaoComplementar = [
  {
    titulo: "Direito do Consumidor",
    itens: [
      "Golpes bancários e golpes do Pix",
      "Descontos indevidos em empréstimo consignado",
      "Negativação indevida no SPC/Serasa",
      "Cobranças indevidas",
      "Corte irregular de água ou energia",
    ],
  },
  {
    titulo: "Direito Trabalhista",
    itens: [
      "Verbas rescisórias e revisão de rescisão",
      "Verbas atrasadas",
      "Acidente de trabalho",
      "Defesa dos direitos do trabalhador",
    ],
  },
];

export const faq = [
  {
    pergunta: "Meu benefício foi negado pelo INSS. Ainda posso recorrer ou entrar na Justiça?",
    resposta:
      "Sim. A negativa do INSS não encerra o seu direito. Dependendo do caso, é possível apresentar recurso administrativo ao Conselho de Recursos da Previdência Social ou ingressar com ação judicial. O primeiro passo é ler com atenção a carta de indeferimento e entender o motivo exato da negativa, para então reunir as provas que faltaram.",
  },
  {
    pergunta:
      "Trabalhador rural sem carteira assinada consegue aposentadoria ou salário-maternidade?",
    resposta:
      "Sim. O trabalhador rural em regime de economia familiar é segurado especial e pode ter direito mesmo sem carteira assinada e sem contribuições mensais. O ponto central é a prova da atividade rural: documentos como declarações, notas de venda da produção, cadastros e outros registros ajudam a comprovar o tempo de trabalho no campo.",
  },
  {
    pergunta: "Idoso que nunca contribuiu para o INSS pode receber BPC/LOAS?",
    resposta:
      "Pode. O BPC/LOAS é um benefício assistencial e não exige contribuição. Para pessoas a partir de 65 anos, a análise se concentra na renda da família e na situação de vulnerabilidade. É importante manter o Cadastro Único atualizado e com as informações corretas de todos que moram na casa.",
  },
  {
    pergunta: "Qual a diferença entre Auxílio-Doença e Auxílio-Acidente?",
    resposta:
      "O Auxílio-Doença é pago enquanto a pessoa está temporariamente incapaz de trabalhar. Já o Auxílio-Acidente é uma indenização para quem, depois de um acidente, voltou a trabalhar mas ficou com uma sequela permanente que reduz a capacidade. Por isso, o Auxílio-Acidente pode ser recebido junto com o salário.",
  },
  {
    pergunta: "Moro no Piauí ou no interior do Maranhão. Posso ser atendido online?",
    resposta:
      "Sim. O escritório atende presencialmente em Timon - MA, de segunda a sábado, e também realiza atendimento online pelo WhatsApp para clientes do Maranhão e do Piauí. Os documentos podem ser enviados por foto ou PDF, e cada etapa é explicada em linguagem simples.",
  },
];

export const navegacao = [
  { href: "/", rotulo: "Início" },
  { href: "/sobre", rotulo: "Sobre" },
  { href: "/beneficios", rotulo: "Benefícios do INSS" },
  { href: "/como-funciona", rotulo: "Como Funciona" },
  { href: "/contato", rotulo: "Contato" },
] as const;
