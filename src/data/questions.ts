export type Difficulty = "facil" | "medio" | "dificil"
export type Question = { id: number; level: Difficulty; prompt: string; correct: string; options: string[]; explanation: string }

export const questions: Question[] = [
	{
		"id": 1,
		"level": "facil",
		"prompt": "Qual elemento é a base da química orgânica?",
		"correct": "Carbono",
		"options": [
			"Carbono",
			"Oxigênio",
			"Sódio",
			"Ferro"
		],
		"explanation": "O carbono forma o esqueleto dos compostos orgânicos."
	},
	{
		"id": 2,
		"level": "facil",
		"prompt": "Quantas ligações covalentes o carbono neutro normalmente completa?",
		"correct": "Quatro",
		"options": [
			"Quatro",
			"Duas",
			"Três",
			"Seis"
		],
		"explanation": "A tetravalência corresponde a quatro ligações, contando a ordem de ligação."
	},
	{
		"id": 3,
		"level": "facil",
		"prompt": "Qual fórmula representa o metano?",
		"correct": "CH₄",
		"options": [
			"CH₄",
			"C₂H₆",
			"CO₂",
			"CH₃OH"
		],
		"explanation": "O metano possui um carbono e quatro hidrogênios."
	},
	{
		"id": 4,
		"level": "facil",
		"prompt": "Qual cadeia não apresenta ciclo?",
		"correct": "Aberta",
		"options": [
			"Aberta",
			"Fechada",
			"Aromática",
			"Cíclica"
		],
		"explanation": "Cadeias abertas não formam anéis."
	},
	{
		"id": 5,
		"level": "facil",
		"prompt": "Qual ligação entre carbonos indica insaturação?",
		"correct": "C=C",
		"options": [
			"C=C",
			"C–C",
			"C–H",
			"C–O"
		],
		"explanation": "A ligação dupla entre carbonos caracteriza insaturação."
	},
	{
		"id": 6,
		"level": "facil",
		"prompt": "Quais elementos formam um hidrocarboneto?",
		"correct": "C e H",
		"options": [
			"C e H",
			"C e O",
			"H e O",
			"C e N"
		],
		"explanation": "Hidrocarbonetos têm exclusivamente carbono e hidrogênio."
	},
	{
		"id": 7,
		"level": "facil",
		"prompt": "Qual prefixo indica três carbonos?",
		"correct": "Prop",
		"options": [
			"Prop",
			"Met",
			"Et",
			"But"
		],
		"explanation": "Prop indica uma cadeia principal de três carbonos."
	},
	{
		"id": 8,
		"level": "facil",
		"prompt": "Qual grupo caracteriza um ácido carboxílico?",
		"correct": "–COOH",
		"options": [
			"–COOH",
			"–OH",
			"–NH₂",
			"–CHO"
		],
		"explanation": "A carboxila é o grupo –COOH."
	},
	{
		"id": 9,
		"level": "facil",
		"prompt": "Qual função está presente no etanol?",
		"correct": "Álcool",
		"options": [
			"Álcool",
			"Cetona",
			"Éter",
			"Amida"
		],
		"explanation": "O etanol possui OH ligado a carbono saturado."
	},
	{
		"id": 10,
		"level": "facil",
		"prompt": "Isômeros têm em comum qual característica?",
		"correct": "Fórmula molecular",
		"options": [
			"Fórmula molecular",
			"Todas as propriedades",
			"Mesma conectividade necessariamente",
			"Mesmo nome"
		],
		"explanation": "Isômeros compartilham fórmula molecular, mas diferem na estrutura."
	},
	{
		"id": 11,
		"level": "facil",
		"prompt": "O que significa cis em um exemplo simples de isomeria geométrica?",
		"correct": "Grupos de referência do mesmo lado",
		"options": [
			"Grupos de referência do mesmo lado",
			"Grupos em lados opostos",
			"Cadeia aberta",
			"Quatro grupos distintos"
		],
		"explanation": "Cis indica o mesmo lado."
	},
	{
		"id": 12,
		"level": "facil",
		"prompt": "Quantos grupos diferentes um carbono quiral tetraédrico possui?",
		"correct": "Quatro",
		"options": [
			"Quatro",
			"Um",
			"Dois",
			"Três"
		],
		"explanation": "O carbono quiral está ligado a quatro grupos diferentes."
	},
	{
		"id": 13,
		"level": "facil",
		"prompt": "Qual substância é um hidrocarboneto?",
		"correct": "Etano",
		"options": [
			"Etano",
			"Etanol",
			"Ácido acético",
			"Propanona"
		],
		"explanation": "Etano contém apenas carbono e hidrogênio."
	},
	{
		"id": 14,
		"level": "facil",
		"prompt": "Qual fórmula é de um composto normalmente inorgânico?",
		"correct": "CO₂",
		"options": [
			"CO₂",
			"CH₄",
			"C₂H₆",
			"C₂H₅OH"
		],
		"explanation": "O dióxido de carbono é uma exceção usual no estudo de compostos de carbono."
	},
	{
		"id": 15,
		"level": "facil",
		"prompt": "Qual é a função de CH₃–O–CH₃?",
		"correct": "Éter",
		"options": [
			"Éter",
			"Álcool",
			"Aldeído",
			"Ácido carboxílico"
		],
		"explanation": "O oxigênio conecta dois grupos carbônicos."
	},
	{
		"id": 16,
		"level": "medio",
		"prompt": "Classifique CH₃–CH₂–OH quanto à natureza da cadeia.",
		"correct": "Homogênea",
		"options": [
			"Homogênea",
			"Heterogênea",
			"Aromática",
			"Mista"
		],
		"explanation": "O O está na extremidade, não entre carbonos."
	},
	{
		"id": 17,
		"level": "medio",
		"prompt": "Qual é a natureza de CH₃–O–CH₃?",
		"correct": "Heterogênea",
		"options": [
			"Heterogênea",
			"Homogênea",
			"Aromática",
			"Cíclica"
		],
		"explanation": "O oxigênio está intercalado entre carbonos."
	},
	{
		"id": 18,
		"level": "medio",
		"prompt": "Qual é o tipo de carbono central em CH₃–CH(CH₃)–CH₃?",
		"correct": "Terciário",
		"options": [
			"Terciário",
			"Primário",
			"Secundário",
			"Quaternário"
		],
		"explanation": "O carbono central tem três vizinhos carbônicos."
	},
	{
		"id": 19,
		"level": "medio",
		"prompt": "Qual o nome de CH₃–CH=CH–CH₃?",
		"correct": "But-2-eno",
		"options": [
			"But-2-eno",
			"Butano",
			"But-1-eno",
			"Prop-1-eno"
		],
		"explanation": "São quatro carbonos e a dupla começa no carbono 2."
	},
	{
		"id": 20,
		"level": "medio",
		"prompt": "Qual o nome de CH₃–CH₂–C≡CH?",
		"correct": "But-1-ino",
		"options": [
			"But-1-ino",
			"But-2-ino",
			"But-1-eno",
			"Propino"
		],
		"explanation": "A tripla recebe o menor localizador: 1."
	},
	{
		"id": 21,
		"level": "medio",
		"prompt": "Qual é a fórmula molecular do propano?",
		"correct": "C₃H₈",
		"options": [
			"C₃H₈",
			"C₃H₆",
			"C₃H₄",
			"C₃H₁₀"
		],
		"explanation": "Para alcanos acíclicos, H = 2n + 2."
	},
	{
		"id": 22,
		"level": "medio",
		"prompt": "CH₃–CO–CH₃ pertence a qual função?",
		"correct": "Cetona",
		"options": [
			"Cetona",
			"Aldeído",
			"Éster",
			"Éter"
		],
		"explanation": "A carbonila liga-se a dois carbonos."
	},
	{
		"id": 23,
		"level": "medio",
		"prompt": "Qual fórmula representa um aldeído?",
		"correct": "CH₃–CHO",
		"options": [
			"CH₃–CHO",
			"CH₃–CO–CH₃",
			"CH₃–COOH",
			"CH₃–O–CH₃"
		],
		"explanation": "O grupo –CHO contém carbonila ligada a H."
	},
	{
		"id": 24,
		"level": "medio",
		"prompt": "Qual par é de isômeros de função?",
		"correct": "Etanol e metoximetano",
		"options": [
			"Etanol e metoximetano",
			"Butano e pentano",
			"Propano e propeno",
			"Etanol e propanol"
		],
		"explanation": "Ambos têm C₂H₆O, mas funções distintas."
	},
	{
		"id": 25,
		"level": "medio",
		"prompt": "Butano e 2-metilpropano apresentam qual isomeria?",
		"correct": "Cadeia",
		"options": [
			"Cadeia",
			"Posição",
			"Geométrica",
			"Óptica"
		],
		"explanation": "O esqueleto carbônico muda."
	},
	{
		"id": 26,
		"level": "medio",
		"prompt": "Qual molécula permite isomeria cis/trans na dupla?",
		"correct": "But-2-eno",
		"options": [
			"But-2-eno",
			"Eteno",
			"Propeno",
			"But-1-eno"
		],
		"explanation": "Cada carbono da dupla em but-2-eno tem H e CH₃."
	},
	{
		"id": 27,
		"level": "medio",
		"prompt": "Qual composto tem carbono quiral?",
		"correct": "Butan-2-ol",
		"options": [
			"Butan-2-ol",
			"Propan-2-ol",
			"Etanol",
			"Metano"
		],
		"explanation": "O carbono 2 do butan-2-ol tem quatro grupos diferentes."
	},
	{
		"id": 28,
		"level": "medio",
		"prompt": "Qual geometria está associada ao carbono sp³?",
		"correct": "Tetraédrica",
		"options": [
			"Tetraédrica",
			"Linear",
			"Trigonal plana",
			"Quadrada plana"
		],
		"explanation": "Quatro direções de ligação levam à geometria tetraédrica."
	},
	{
		"id": 29,
		"level": "medio",
		"prompt": "Qual função apresenta –CONH₂?",
		"correct": "Amida",
		"options": [
			"Amida",
			"Amina",
			"Éter",
			"Fenol"
		],
		"explanation": "O nitrogênio está diretamente ligado à carbonila."
	},
	{
		"id": 30,
		"level": "medio",
		"prompt": "Qual cadeia possui ligação C=O, mas é saturada quanto às ligações C–C?",
		"correct": "CH₃–CO–CH₃",
		"options": [
			"CH₃–CO–CH₃",
			"CH₂=CH₂",
			"HC≡CH",
			"CH₂=CH–CH₃"
		],
		"explanation": "Somente ligações múltiplas entre carbonos definem insaturação da cadeia."
	},
	{
		"id": 31,
		"level": "dificil",
		"prompt": "Classifique CH₃–O–CH₂–CH=CH₂.",
		"correct": "Aberta, normal, insaturada, heterogênea",
		"options": [
			"Aberta, normal, insaturada, heterogênea",
			"Aberta, ramificada, saturada, heterogênea",
			"Fechada, normal, insaturada, homogênea",
			"Aberta, normal, saturada, homogênea"
		],
		"explanation": "Não tem ciclo nem ramificação; tem C=C e O entre carbonos."
	},
	{
		"id": 32,
		"level": "dificil",
		"prompt": "Qual nome de CH₃–CH(CH₃)–CH₂–CH₃?",
		"correct": "2-metilbutano",
		"options": [
			"2-metilbutano",
			"3-metilbutano",
			"2-etilpropano",
			"Pentano"
		],
		"explanation": "A cadeia principal tem quatro carbonos e o metil recebe posição 2."
	},
	{
		"id": 33,
		"level": "dificil",
		"prompt": "Qual fórmula corresponde a um alcino acíclico com cinco carbonos e uma tripla?",
		"correct": "C₅H₈",
		"options": [
			"C₅H₈",
			"C₅H₁₂",
			"C₅H₁₀",
			"C₅H₆"
		],
		"explanation": "A fórmula geral é CₙH₂ₙ₋₂; para n = 5, H = 8."
	},
	{
		"id": 34,
		"level": "dificil",
		"prompt": "Qual carbono em C(CH₃)₄ é quaternário?",
		"correct": "O carbono central",
		"options": [
			"O carbono central",
			"Cada carbono CH₃",
			"Todos os carbonos",
			"Nenhum carbono"
		],
		"explanation": "O central possui quatro vizinhos carbônicos."
	},
	{
		"id": 35,
		"level": "dificil",
		"prompt": "Qual par é de isômeros de posição?",
		"correct": "Propan-1-ol e propan-2-ol",
		"options": [
			"Propan-1-ol e propan-2-ol",
			"Etanol e metoximetano",
			"Butano e 2-metilpropano",
			"Etano e eteno"
		],
		"explanation": "A posição da hidroxila muda, mas a função e a cadeia permanecem."
	},
	{
		"id": 36,
		"level": "dificil",
		"prompt": "Etoxietano e 1-metoxipropano são isômeros de qual tipo?",
		"correct": "Compensação",
		"options": [
			"Compensação",
			"Óptica",
			"Geométrica",
			"Função"
		],
		"explanation": "Ambos são éteres, com distribuição diferente dos carbonos em torno do O."
	},
	{
		"id": 37,
		"level": "dificil",
		"prompt": "Por que CH₂=C(CH₃)₂ não apresenta isomeria geométrica nessa dupla?",
		"correct": "Há substituintes iguais em carbonos da dupla",
		"options": [
			"Há substituintes iguais em carbonos da dupla",
			"Não há ligação dupla",
			"O carbono possui cinco ligações",
			"A molécula possui oxigênio"
		],
		"explanation": "O CH₂ tem dois H e o outro carbono tem dois CH₃."
	},
	{
		"id": 38,
		"level": "dificil",
		"prompt": "Quais grupos ligam-se ao carbono quiral do ácido lático, CH₃–CH(OH)–COOH?",
		"correct": "H, OH, CH₃ e COOH",
		"options": [
			"H, OH, CH₃ e COOH",
			"H, H, OH e CH₃",
			"OH, OH, H e COOH",
			"CH₃, CH₃, H e OH"
		],
		"explanation": "Os quatro substituintes do carbono central são distintos."
	},
	{
		"id": 39,
		"level": "dificil",
		"prompt": "Qual molécula não tem carbono quiral, apesar de ter um carbono ligado a OH?",
		"correct": "CH₃–CH(OH)–CH₃",
		"options": [
			"CH₃–CH(OH)–CH₃",
			"CH₃–CH(OH)–COOH",
			"CH₃–CH(OH)–CH₂–CH₃",
			"CH₃–CH(OH)–CH₂–CH₂–CH₃"
		],
		"explanation": "O propan-2-ol tem dois grupos metil iguais."
	},
	{
		"id": 40,
		"level": "dificil",
		"prompt": "Qual função está presente em CH₃–COO–CH₂–CH₃?",
		"correct": "Éster",
		"options": [
			"Éster",
			"Éter",
			"Ácido carboxílico",
			"Cetona"
		],
		"explanation": "O fragmento –COO– liga a carbonila a outro grupo carbônico através de O."
	},
	{
		"id": 41,
		"level": "dificil",
		"prompt": "Qual é a relação entre as formas cis e trans do but-2-eno?",
		"correct": "Estereoisômeros geométricos",
		"options": [
			"Estereoisômeros geométricos",
			"Isômeros de cadeia",
			"Isômeros de função",
			"Compostos com fórmulas moleculares diferentes"
		],
		"explanation": "As conexões são iguais, mas a disposição espacial difere."
	},
	{
		"id": 42,
		"level": "dificil",
		"prompt": "Qual carbono tem geometria linear?",
		"correct": "Cada carbono de HC≡CH",
		"options": [
			"Cada carbono de HC≡CH",
			"O carbono do CH₄",
			"O carbono do CH₃OH",
			"Cada carbono do CH₃–CH₃"
		],
		"explanation": "A tripla corresponde à hibridização sp."
	},
	{
		"id": 43,
		"level": "dificil",
		"prompt": "Qual par tem a mesma fórmula molecular C₃H₆O?",
		"correct": "Propanal e propanona",
		"options": [
			"Propanal e propanona",
			"Propanol e propano",
			"Etanal e propanona",
			"Propeno e propanal"
		],
		"explanation": "Aldeído e cetona desse par possuem três C, seis H e um O."
	},
	{
		"id": 44,
		"level": "dificil",
		"prompt": "Qual a relação entre dois enantiômeros?",
		"correct": "Imagens especulares não sobreponíveis",
		"options": [
			"Imagens especulares não sobreponíveis",
			"Fórmulas moleculares diferentes",
			"Conexões entre átomos diferentes",
			"Imagens especulares sempre sobreponíveis"
		],
		"explanation": "Enantiômeros possuem conectividade igual e relação especular não sobreponível."
	},
	{
		"id": 45,
		"level": "dificil",
		"prompt": "Quais funções existem em NH₂–CH₂–COOH?",
		"correct": "Amina e ácido carboxílico",
		"options": [
			"Amina e ácido carboxílico",
			"Amida e álcool",
			"Éter e cetona",
			"Aldeído e amina"
		],
		"explanation": "NH₂ está ligado a carbono saturado e COOH é carboxila."
	}
]
