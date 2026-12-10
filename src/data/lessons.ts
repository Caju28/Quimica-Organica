export const lessons = [
	{
		"id": "introducao",
		"number": "01",
		"title": "Fundamentos da química orgânica",
		"description": "Entenda o carbono, suas ligações e as formas de representar moléculas.",
		"concept": "Carbono",
		"sections": [
			{
				"heading": "O que a química orgânica estuda?",
				"body": "É o ramo da química dedicado principalmente aos compostos de carbono. O carbono forma milhões de estruturas porque consegue ligar-se a outros carbonos e a elementos como hidrogênio, oxigênio e nitrogênio. Nem todo composto com carbono é orgânico: CO₂, CO e carbonatos são exemplos normalmente estudados na química inorgânica.",
				"formula": "",
				"detail": "O carbono possui quatro elétrons de valência, o que favorece a formação de ligações covalentes. Essa capacidade, combinada à catenação (ligação entre átomos de carbono), permite construir cadeias com diferentes comprimentos, anéis e ramificações. O nome orgânico não significa que uma substância tenha sido produzida por um ser vivo. Compostos orgânicos também podem ser sintetizados.",
				"worked": "Exemplo: glicose (C₆H₁₂O₆), celulose e polietileno têm estruturas carbônicas diferentes."
			},
			{
				"heading": "Tetravalência e ligações covalentes",
				"body": "Em moléculas orgânicas neutras comuns, o carbono completa quatro ligações covalentes. Uma ligação simples conta como uma, uma dupla como duas e uma tripla como três. O metano, CH₄, possui quatro ligações simples; o eteno possui uma dupla entre dois carbonos.",
				"formula": "CH₄ · CH₂=CH₂ · HC≡CH",
				"detail": "Para verificar a tetravalência, conte a ordem de cada ligação separadamente: C–C vale 1, C=C vale 2, C≡C vale 3. No eteno, CH₂=CH₂, cada carbono possui duas ligações C–H e uma dupla C=C: 1 + 1 + 2 = 4. No etino, HC≡CH, cada carbono possui uma ligação C–H e uma tripla C≡C: 1 + 3 = 4.",
				"worked": "Não confunda número de ligações com número de átomos vizinhos."
			},
			{
				"heading": "Representação das moléculas",
				"body": "A fórmula molecular informa a quantidade de cada elemento; a estrutural mostra as conexões. Na fórmula condensada, agrupamos os hidrogênios junto ao carbono. Na fórmula em linhas, cada extremidade ou vértice não identificado representa um carbono e os hidrogênios ligados a ele ficam implícitos.",
				"formula": "C₂H₆O → CH₃–CH₂–OH",
				"detail": "Para ler uma fórmula em linhas, conte cada vértice e extremidade sem símbolo. Em uma cadeia aberta de quatro carbonos com ligações simples, as extremidades correspondem a CH₃ e os dois carbonos internos a CH₂. Átomos diferentes de carbono são indicados explicitamente, assim como os hidrogênios ligados a eles quando necessário.",
				"worked": "C₄H₁₀ = CH₃–CH₂–CH₂–CH₃; a fórmula molecular não informa a conectividade."
			},
			{
				"heading": "Geometria do carbono",
				"body": "O carbono com quatro ligações simples costuma apresentar geometria tetraédrica (sp³); com uma dupla, trigonal plana (sp²); com uma tripla ou duas duplas, linear (sp). Os ângulos ideais são aproximadamente 109,5°, 120° e 180°.",
				"formula": "sp³: 109,5° | sp²: 120° | sp: 180°",
				"detail": "A geometria depende das regiões de ligação ao redor do carbono. Quatro regiões orientam-se no espaço em direção aos vértices de um tetraedro; três regiões distribuem-se aproximadamente no mesmo plano; duas ficam em direções opostas. Uma ligação múltipla conta como uma região para essa análise.",
				"worked": "Compare CH₄ (tetraédrica), CH₂=CH₂ (trigonal plana em cada C) e HC≡CH (linear)."
			},
			{
				"heading": "História e definição moderna",
				"body": "Durante muito tempo, imaginava-se que compostos orgânicos só poderiam ser produzidos por organismos vivos. A síntese da ureia por Friedrich Wöhler, em 1828, tornou-se um marco na revisão dessa ideia. A ureia já era conhecida como uma substância presente em organismos, mas foi obtida em laboratório a partir de um composto considerado inorgânico.",
				"detail": "A história mostra que a origem de uma substância não é suficiente para classificá-la. Hoje, o estudo das moléculas orgânicas inclui tanto substâncias naturais quanto materiais produzidos industrialmente.",
				"formula": "NH₂–CO–NH₂",
				"worked": "A ureia apresenta carbono, oxigênio, nitrogênio e hidrogênio. A natureza das ligações e da estrutura é mais importante do que a origem."
			},
			{
				"heading": "Valências dos elementos mais comuns",
				"body": "Além do carbono, é importante reconhecer as valências habituais de outros elementos em moléculas orgânicas neutras: hidrogênio e halogênios fazem uma ligação, oxigênio faz duas e nitrogênio costuma fazer três. Esses valores ajudam a completar fórmulas e detectar desenhos incoerentes.",
				"detail": "Em CH₃OH, o carbono estabelece quatro ligações, o oxigênio liga-se ao carbono e ao hidrogênio, e cada H faz apenas uma ligação. Em CH₃NH₂, o nitrogênio liga-se a um carbono e a dois hidrogênios.",
				"formula": "C: 4 · H: 1 · O: 2 · N: 3 · Cl: 1",
				"worked": "Em estruturas com carga ou situações especiais, as regras podem ser diferentes. Verifique a valência de cada átomo antes de contar a fórmula molecular."
			},
			{
				"heading": "Como contar os átomos de uma fórmula em linhas",
				"body": "Os vértices e as extremidades sem símbolo representam carbonos. Um segmento é uma ligação entre dois átomos. Para completar os hidrogênios de cada carbono, subtraia de quatro a soma das ordens das ligações que já estão desenhadas.",
				"detail": "Uma linha em zigue-zague com três segmentos representa quatro carbonos. Os extremos possuem três H cada, e os dois vértices internos, dois H cada. Assim, 3 + 2 + 2 + 3 = 10 hidrogênios. Se uma das ligações se tornar dupla, o total diminui em dois H.",
				"formula": "C₄H₁₀ → C₄H₈ (uma dupla)",
				"worked": "O comprimento visual do segmento não informa a quantidade de átomos. Cada vértice ou extremidade conta uma vez."
			},
			{
				"heading": "Ligação sigma e ligação pi",
				"body": "Uma ligação simples entre carbonos é uma ligação sigma (σ). Uma dupla é formada por uma sigma e uma pi (π); uma tripla, por uma sigma e duas pi. Essa distinção explica por que uma dupla restringe a rotação e ajuda a preparar o estudo de isomeria geométrica.",
				"detail": "No eteno, há uma ligação sigma e uma pi entre os carbonos e quatro ligações sigma C–H. No etino, há uma sigma e duas pi entre os carbonos e duas sigma C–H. O número total de ligações sigma e pi depende de todas as ligações da molécula.",
				"formula": "Simples: σ · dupla: σ + π · tripla: σ + 2π",
				"worked": "Eteno: 5 σ e 1 π; etino: 3 σ e 2 π. Não conte uma dupla como duas ligações sigma."
			}
		],
		"daily": "O etanol e os carboidratos são exemplos de substâncias orgânicas presentes no cotidiano.",
		"example": "O carbono do CH₃–CH₃ faz uma ligação C–C e três ligações C–H, completando quatro.",
		"map": [
			"Tetravalência",
			"Ligações covalentes",
			"Fórmulas",
			"Geometria"
		],
		"video": "9LIrh4UFSV0",
		"source": "https://brasilescola.uol.com.br/quimica/quimica-organica.htm",
		"nodes": [
			{
				"title": "Carbono",
				"formula": "4 ligações covalentes",
				"example": "CH₄",
				"detail": "Conta a ordem de cada ligação."
			},
			{
				"title": "Catenação",
				"formula": "C–C–C–C",
				"example": "Cadeias e anéis",
				"detail": "Carbono liga-se a outros carbonos."
			},
			{
				"title": "Ligações",
				"formula": "C–C / C=C / C≡C",
				"example": "simples / dupla / tripla",
				"detail": "Ordens 1, 2 e 3."
			},
			{
				"title": "Representações",
				"formula": "C₂H₆O",
				"example": "CH₃–CH₂–OH",
				"detail": "Molecular versus estrutural."
			},
			{
				"title": "Geometria",
				"formula": "sp³ · sp² · sp",
				"example": "109,5° · 120° · 180°",
				"detail": "Tetraédrica, plana e linear."
			},
			{
				"title": "Exceções",
				"formula": "CO₂ / CO / carbonatos",
				"example": "Na₂CO₃",
				"detail": "Contêm carbono, mas são inorgânicos."
			}
		],
		"miniIds": [
			2,
			3,
			14
		]
	},
	{
		"id": "cadeias",
		"number": "02",
		"title": "Cadeias carbônicas",
		"description": "Aprenda a identificar cadeias abertas, fechadas, ramificadas e heterogêneas.",
		"concept": "Cadeias",
		"sections": [
			{
				"heading": "Aberta, fechada ou mista",
				"body": "Uma cadeia aberta não forma ciclo. A fechada possui um ciclo; a mista reúne um ciclo e uma porção aberta ligada a ele. Uma cadeia fechada pode ser aromática (como a do benzeno) ou não aromática (como a do ciclohexano).",
				"formula": "CH₃–CH₂–CH₃ · ciclohexano · metilciclohexano",
				"detail": "Uma cadeia mista, como a do metilciclohexano, apresenta uma parte cíclica ligada a uma parte aberta. As cadeias fechadas podem ser aromáticas ou não aromáticas. O benzeno é o exemplo clássico de anel aromático: não basta existir uma dupla ligação para classificar um composto como aromático.",
				"worked": "Ciclohexano: anel não aromático. Benzeno: anel aromático."
			},
			{
				"heading": "Normal ou ramificada",
				"body": "Uma cadeia aberta normal tem um único percurso de carbonos, sem ramificações. Uma ramificada apresenta uma ou mais cadeias laterais ligadas à principal. Observe a conectividade, e não a forma como a fórmula foi desenhada.",
				"formula": "CH₃–CH₂–CH₂–CH₃ / CH₃–CH(CH₃)–CH₃",
				"detail": "A ramificação é uma cadeia lateral de carbono. Um grupo –OH ou –Cl ligado à cadeia não é, por si só, uma ramificação carbônica. Em uma fórmula condensada, parênteses podem indicar grupos ligados ao carbono imediatamente anterior.",
				"worked": "CH₃–CH(CH₃)–CH₃ tem quatro carbonos no total, mas três na cadeia principal."
			},
			{
				"heading": "Saturada ou insaturada",
				"body": "Cadeias saturadas não possuem ligações duplas ou triplas entre carbonos. As insaturadas possuem pelo menos uma delas. Uma ligação C=O não torna a cadeia carbônica insaturada por si só.",
				"formula": "CH₃–CH₃ / CH₂=CH₂",
				"detail": "Uma molécula pode apresentar uma carbonila (C=O) e ainda ter cadeia saturada, pois a classificação analisa as ligações entre carbonos. Para anéis aromáticos, reconheça também a classificação aromática.",
				"worked": "CH₃–CO–CH₃ tem carbonila, mas somente ligações simples C–C."
			},
			{
				"heading": "Homogênea ou heterogênea",
				"body": "A cadeia heterogênea contém um heteroátomo, como O ou N, intercalado entre carbonos. Se o oxigênio estiver apenas na extremidade, como no etanol, a cadeia continua homogênea.",
				"formula": "CH₃–O–CH₃ (heterogênea) / CH₃–CH₂–OH (homogênea)",
				"detail": "Um heteroátomo é um átomo diferente de carbono inserido na sequência da cadeia. O oxigênio entre dois carbonos do éter torna a cadeia heterogênea; o oxigênio terminal do álcool não. Em uma cadeia cíclica, um heteroátomo também pode fazer parte do anel.",
				"worked": "Compare CH₃–O–CH₃ e CH₃–CH₂–OH."
			},
			{
				"heading": "Classificação dos carbonos",
				"body": "Conte os carbonos diretamente ligados ao carbono analisado: um = primário; dois = secundário; três = terciário; quatro = quaternário. Não conte hidrogênios, oxigênios ou ligações repetidas como novos vizinhos.",
				"formula": "CH₃–CH(CH₃)–CH₃: carbono central terciário",
				"detail": "No butano, os dois carbonos das extremidades são primários, e os dois internos são secundários. No 2-metilpropano, o carbono central é terciário; no 2,2-dimetilpropano, é quaternário. Um carbono ligado por dupla a outro carbono conta apenas um vizinho carbônico.",
				"worked": "Roteiro: circule o carbono analisado, conte os carbonos vizinhos, classifique."
			},
			{
				"heading": "Cadeias cíclicas: aromáticas e alicíclicas",
				"body": "Uma cadeia fechada não aromática é chamada alicíclica. O ciclohexano tem seis carbonos ligados em anel por ligações simples; o ciclohexeno possui uma dupla, mas não apresenta aromaticidade. O benzeno é um composto aromático clássico, representado por um hexágono com três duplas alternadas ou um círculo interno.",
				"detail": "Aromaticidade não é uma propriedade associada ao cheiro. No ensino médio, o reconhecimento do anel benzênico é o ponto de partida. Também existem outros compostos aromáticos, inclusive heterocíclicos, embora não sejam o foco desta aula.",
				"formula": "Ciclohexano: C₆H₁₂ · benzeno: C₆H₆",
				"worked": "Um anel de seis carbonos não é automaticamente aromático. Compare o desenho do anel e suas ligações."
			},
			{
				"heading": "Como classificar uma molécula completa",
				"body": "As categorias não competem entre si: uma cadeia pode ser aberta, ramificada, insaturada e heterogênea ao mesmo tempo. Faça a classificação em uma ordem constante: presença de ciclo; ramificação carbônica; ligação múltipla entre carbonos; presença de heteroátomo na sequência.",
				"detail": "Em CH₃–CH(CH₃)–CH₂–O–CH=CH₂ não existe ciclo, há um metil lateral, existe C=C e o O está ligado a dois carbonos. Portanto, a cadeia é aberta, ramificada, insaturada e heterogênea. Já o grupo OH terminal do etanol não interrompe a cadeia.",
				"formula": "CH₃–CH(CH₃)–CH₂–O–CH=CH₂",
				"worked": "Quatro classificações podem ser atribuídas à mesma estrutura. Analise cada critério separadamente."
			},
			{
				"heading": "Carbonos em cadeias cíclicas e insaturadas",
				"body": "O grau de um carbono depende de quantos outros carbonos estão diretamente ligados a ele, não da quantidade de ligações ou de hidrogênios. Em um anel de ciclohexano não substituído, cada carbono está ligado aos dois vizinhos do anel e é secundário.",
				"detail": "Em CH₂=CH–CH₃, o carbono da extremidade da dupla tem apenas um vizinho carbônico, o carbono central possui dois e o CH₃ final possui um. Em C(CH₃)₄, o carbono central tem quatro vizinhos, e os quatro carbonos dos grupos metil são primários.",
				"formula": "Propeno: 2 primários e 1 secundário",
				"worked": "Metano não possui vizinhos carbônicos; não force a classificação em primário. Conte os vizinhos, não a ordem das ligações."
			}
		],
		"daily": "Óleos vegetais contêm cadeias de ácidos graxos que podem apresentar ligações duplas entre carbonos.",
		"example": "CH₃–O–CH₂–CH₃ é aberta, normal, saturada e heterogênea.",
		"map": [
			"Fechamento",
			"Ramificação",
			"Saturação",
			"Heteroátomos",
			"Carbonos"
		],
		"video": "Wyn7a8x5Lxk",
		"source": "https://brasilescola.uol.com.br/quimica/classificacao-das-cadeias-carbonicas-tipos-ligacao.htm",
		"nodes": [
			{
				"title": "Fechamento",
				"formula": "Aberta: C–C–C",
				"example": "Fechada: anel · Mista: anel + cadeia",
				"detail": "Identifique ciclos."
			},
			{
				"title": "Ramificação",
				"formula": "CH₃–CH(CH₃)–CH₃",
				"example": "2-metilpropano",
				"detail": "Cadeia lateral carbônica."
			},
			{
				"title": "Saturação",
				"formula": "C–C / C=C / C≡C",
				"example": "CH₃–CH₃ / CH₂=CH₂",
				"detail": "Apenas múltiplas entre C contam."
			},
			{
				"title": "Natureza",
				"formula": "C–O–C / C–C–OH",
				"example": "Éter / álcool",
				"detail": "O intercalado é heteroátomo."
			},
			{
				"title": "Carbono primário e secundário",
				"formula": "C₁°–C₂°–C₂°–C₁°",
				"example": "Butano",
				"detail": "Um ou dois vizinhos."
			},
			{
				"title": "Terciário e quaternário",
				"formula": "CH(CH₃)₃ / C(CH₃)₄",
				"example": "3 ou 4 vizinhos",
				"detail": "Conte apenas carbonos."
			}
		],
		"miniIds": [
			16,
			18,
			31
		]
	},
	{
		"id": "hidrocarbonetos",
		"number": "03",
		"title": "Hidrocarbonetos e nomenclatura",
		"description": "Reconheça alcanos, alcenos, alcinos e aprenda a nomear cadeias simples.",
		"concept": "Hidrocarbonetos",
		"sections": [
			{
				"heading": "Famílias dos hidrocarbonetos",
				"body": "São compostos formados somente por C e H. Alcanos acíclicos apresentam apenas ligações simples (CₙH₂ₙ₊₂); alcenos acíclicos com uma dupla, CₙH₂ₙ; alcinos acíclicos com uma tripla, CₙH₂ₙ₋₂. Cicloalcanos monocíclicos saturados têm CₙH₂ₙ. Aromáticos incluem o benzeno.",
				"formula": "CH₄ · CH₂=CH₂ · HC≡CH · C₆H₆",
				"detail": "As fórmulas gerais valem sob as condições indicadas: uma cadeia aberta com uma única dupla ou tripla. Dois alcenos e cicloalcanos podem ter a mesma fórmula molecular, mas conectividades diferentes. Reconhecer o tipo de ligação é mais seguro do que depender apenas da fórmula molecular.",
				"worked": "C₃H₈: propano; C₃H₆: propeno ou ciclopropano; C₃H₄: propino, entre outros isômeros."
			},
			{
				"heading": "Como montar o nome",
				"body": "O prefixo informa o número de carbonos da cadeia principal: met (1), et (2), prop (3), but (4), pent (5), hex (6), hept (7), oct (8), non (9), dec (10). O infixo indica as ligações: an (simples), en (dupla), in (tripla). O sufixo dos hidrocarbonetos é o.",
				"formula": "but + an + o = butano",
				"detail": "Monte o nome em três etapas: número de carbonos, natureza das ligações e terminação da função. Para uma cadeia com cinco carbonos e somente ligações simples, use pent + an + o. Com uma dupla começando no carbono 2, use pent-2-eno. Os números indicam a posição do primeiro carbono da ligação múltipla.",
				"worked": "met 1 · et 2 · prop 3 · but 4 · pent 5 · hex 6 · hept 7 · oct 8 · non 9 · dec 10"
			},
			{
				"heading": "Numeração e ramificações",
				"body": "Em hidrocarbonetos simples, escolha a cadeia principal que contenha a ligação múltipla quando houver. Numere para dar o menor localizador à insaturação, depois às ramificações. Metil tem um carbono e etil tem dois. Use números para indicar posições e di-, tri- quando necessário.",
				"formula": "CH₃–CH=CH–CH₃ → but-2-eno",
				"detail": "Em cadeias simples, primeiro escolha a cadeia que inclui a ligação múltipla e respeita os critérios de nomenclatura. Depois compare a numeração nas duas direções. Se houver apenas ramificações, escolha a menor sequência de localizadores; não escolha automaticamente a direção em que o desenho foi escrito.",
				"worked": "CH₃–CH₂–CH=CH₂ recebe but-1-eno, não but-3-eno."
			},
			{
				"heading": "Exemplo resolvido",
				"body": "Em CH₃–CH(CH₃)–CH₂–CH₃, a maior cadeia possui quatro carbonos. Numere pelo lado mais próximo da ramificação. O grupo metil está no carbono 2; portanto, o nome é 2-metilbutano.",
				"formula": "2-metilbutano",
				"detail": "Compare a contagem total de carbonos com a quantidade da cadeia principal. No exemplo, há cinco carbonos no total, quatro na cadeia principal e um na ramificação. A posição da ramificação é 2, portanto o nome não é pentano, nem 3-metilbutano.",
				"worked": "Passo 1: quatro C na cadeia. Passo 2: somente simples. Passo 3: metil no C2."
			},
			{
				"heading": "Alcadienos, cicloalcanos e aromáticos",
				"body": "Alcadienos são hidrocarbonetos com duas duplas C=C, como buta-1,3-dieno. Os cicloalcanos têm uma cadeia fechada e saturada, como ciclopropano e ciclohexano. O benzeno é a referência para os aromáticos e possui fórmula C₆H₆.",
				"detail": "A fórmula geral CₙH₂ₙ pode representar um cicloalcano monocíclico ou um alceno acíclico com uma dupla. Assim, propeno e ciclopropano têm C₃H₆, mas pertencem a famílias estruturais diferentes.",
				"formula": "CH₂=CH–CH=CH₂ · C₃H₆ · C₆H₆",
				"worked": "Buta-1,3-dieno é um exemplo de duas duplas em uma cadeia aberta. Identifique ciclos e ligações antes de usar a fórmula geral."
			},
			{
				"heading": "Ramificações repetidas e ordem alfabética",
				"body": "Quando uma ramificação aparece mais de uma vez, empregam-se prefixos multiplicativos como di, tri e tetra. Cada ocorrência precisa de seu localizador. Quando há grupos diferentes, os nomes das ramificações são apresentados em ordem alfabética, sem considerar di-, tri- ou tetra- na ordenação.",
				"detail": "Em CH₃–C(CH₃)₂–CH₂–CH₃, a cadeia principal tem quatro carbonos e dois metis no carbono 2. O nome é 2,2-dimetilbutano. A vírgula separa números, enquanto o hífen separa número e palavra.",
				"formula": "2,2-dimetilbutano",
				"worked": "A cadeia principal tem 4 carbonos, embora a molécula tenha 6. Escolha a cadeia principal antes de contar as ramificações."
			},
			{
				"heading": "Propriedades físicas e aplicações",
				"body": "Hidrocarbonetos tendem a ser pouco solúveis em água porque suas moléculas são predominantemente apolares. Dentro de uma série de alcanos semelhantes, o aumento do número de carbonos geralmente aumenta a temperatura de ebulição, devido ao fortalecimento das forças de dispersão.",
				"detail": "Entre isômeros de alcanos, uma cadeia mais ramificada geralmente tem menor ponto de ebulição do que a cadeia normal de mesma fórmula molecular. Essas diferenças ajudam a compreender por que o petróleo é separado em frações com diferentes faixas de ebulição.",
				"formula": "Metano: −161,5 °C · etano: −88,6 °C · propano: −42,1 °C (1 atm, valores aproximados)",
				"worked": "A série mostra uma tendência, não uma relação linear. Não confunda temperatura de ebulição com a temperatura em que a substância queima."
			}
		],
		"daily": "O polietileno, usado em embalagens, é produzido a partir de unidades de eteno.",
		"example": "CH₃–CH₂–C≡CH: numere a partir da extremidade da tripla → but-1-ino.",
		"map": [
			"Prefixo",
			"Infixo",
			"Sufixo",
			"Numeração"
		],
		"video": "xaUvImkJVaQ",
		"source": "https://brasilescola.uol.com.br/quimica/identificacao-das-funcoes-organicas.htm",
		"nodes": [
			{
				"title": "Alcanos",
				"formula": "C–C · CₙH₂ₙ₊₂",
				"example": "CH₃–CH₃ (etano)",
				"detail": "Abertos e saturados."
			},
			{
				"title": "Alcenos",
				"formula": "C=C · CₙH₂ₙ",
				"example": "CH₂=CH₂ (eteno)",
				"detail": "Uma dupla em cadeia aberta."
			},
			{
				"title": "Alcinos",
				"formula": "C≡C · CₙH₂ₙ₋₂",
				"example": "HC≡CH (etino)",
				"detail": "Uma tripla em cadeia aberta."
			},
			{
				"title": "Cíclicos e aromáticos",
				"formula": "C₆H₁₂ / C₆H₆",
				"example": "Ciclohexano / benzeno",
				"detail": "Nem todo ciclo é aromático."
			},
			{
				"title": "Nomenclatura",
				"formula": "but + an + o",
				"example": "Butano",
				"detail": "Prefixo + infixo + sufixo."
			},
			{
				"title": "Ramificações",
				"formula": "CH₃–CH(CH₃)–CH₃",
				"example": "2-metilpropano",
				"detail": "Menores localizadores."
			}
		],
		"miniIds": [
			7,
			19,
			33
		]
	},
	{
		"id": "funcoes",
		"number": "04",
		"title": "Funções orgânicas",
		"description": "Identifique os grupos funcionais mais importantes e suas aplicações.",
		"concept": "Grupos funcionais",
		"sections": [
			{
				"heading": "O que é grupo funcional?",
				"body": "É uma parte da molécula que ajuda a determinar suas propriedades químicas. A mesma molécula pode apresentar mais de uma função. Nas fórmulas abaixo, R representa um grupo carbônico.",
				"formula": "R–OH · R–COOH",
				"detail": "A função não é determinada apenas pela presença de determinado elemento. Álcool, éter e aldeído podem conter oxigênio, mas diferem na forma como ele se liga à cadeia. R e R′ são representações genéricas de grupos carbônicos e Ar indica grupo aromático.",
				"worked": "Uma molécula com –NH₂ e –COOH pode apresentar duas funções ao mesmo tempo."
			},
			{
				"heading": "Álcool, fenol e éter",
				"body": "Álcool possui hidroxila (–OH) ligada a carbono saturado; fenol possui –OH ligado diretamente a anel aromático; éter tem oxigênio entre dois grupos carbônicos. O etanol é um álcool; CH₃–O–CH₃ é um éter.",
				"formula": "R–OH / Ar–OH / R–O–R′",
				"detail": "O sufixo -ol identifica álcoois simples, como etanol e propan-2-ol. Em fenóis, a hidroxila deve estar diretamente ligada ao anel aromático. Nos éteres, o O estabelece duas ligações simples com grupos carbônicos. Para nomear éteres simples, pode-se usar a forma alcóxi + alcano, como metoximetano.",
				"worked": "CH₃CH₂OH: álcool; C₆H₅OH: fenol; CH₃OCH₃: éter."
			},
			{
				"heading": "Aldeído e cetona",
				"body": "Ambos têm carbonila (C=O). No aldeído, o carbono da carbonila está ligado a pelo menos um H (–CHO). Na cetona, está ligado a dois carbonos. Etanal e propanona são exemplos.",
				"formula": "CH₃–CHO / CH₃–CO–CH₃",
				"detail": "Procure primeiro a carbonila C=O. Se o carbono da carbonila tem um H diretamente ligado, trata-se de aldeído, com sufixo -al nos casos simples. Se está ligado a dois carbonos, é cetona, com sufixo -ona. A carbonila da cetona não pode estar na extremidade de uma cadeia acíclica simples.",
				"worked": "CH₃CH₂CHO = propanal; CH₃COCH₃ = propanona. Ambos têm C₃H₆O."
			},
			{
				"heading": "Ácido carboxílico e éster",
				"body": "O ácido carboxílico possui carboxila (–COOH). O éster possui a ligação –COO– entre grupos, com o carbono da carbonila ligado a O e este ligado a outro carbono. O ácido acético está no vinagre; muitos ésteres contribuem para aromas de frutas.",
				"formula": "CH₃–COOH / CH₃–COO–CH₃",
				"detail": "Na carboxila, o mesmo carbono está ligado a O por dupla e a OH por simples. No éster, o H desse OH é substituído por um grupo carbônico. Ácidos simples recebem o nome ácido + prefixo + anoico; ésteres simples recebem nomes como etanoato de metila.",
				"worked": "CH₃COOH = ácido etanoico; CH₃COOCH₃ = etanoato de metila."
			},
			{
				"heading": "Amina e amida",
				"body": "Amina deriva formalmente da amônia pela substituição de hidrogênios por grupos carbônicos. Amida apresenta nitrogênio diretamente ligado ao carbono de uma carbonila. As ligações entre aminoácidos nas proteínas são ligações amida.",
				"formula": "CH₃–NH₂ / CH₃–CONH₂",
				"detail": "Em uma amina, o N pode estar ligado a um, dois ou três grupos carbônicos, como CH₃NH₂, (CH₃)₂NH e (CH₃)₃N. Uma amida é reconhecida pelo fragmento C(=O)–N. A diferença mais importante está na presença de uma carbonila diretamente ligada ao nitrogênio.",
				"worked": "CH₃NH₂ = metilamina; CH₃CONH₂ = etanamida."
			},
			{
				"heading": "Outras funções",
				"body": "Haletos orgânicos têm halogênio ligado ao carbono. Nitrilas apresentam o grupo –C≡N. Nitrocompostos possuem grupo –NO₂ ligado a carbono. Para o ensino médio, priorize reconhecer os grupos nas fórmulas.",
				"formula": "R–Cl / R–C≡N / R–NO₂",
				"detail": "Nos haletos orgânicos, F, Cl, Br ou I ligam-se diretamente a um carbono. Nas nitrilas, o fragmento C≡N contém carbono e nitrogênio unidos por tripla. Nos nitrocompostos, o N do grupo nitro está ligado ao carbono. Diferencie nitro de nitrila pela composição e conectividade do grupo.",
				"worked": "CH₃Cl: haleto; CH₃C≡N: nitrila; CH₃NO₂: nitrocomposto."
			},
			{
				"heading": "Enol, álcool e fenol: três estruturas com OH",
				"body": "A hidroxila pode participar de funções diferentes dependendo do carbono ao qual está ligada. No álcool, está ligada a carbono saturado; no fenol, diretamente a um anel aromático; no enol, a um carbono de uma dupla C=C não aromática.",
				"detail": "O etanol tem OH ligado ao CH₂ saturado. O fenol tem OH diretamente no anel benzênico. O etenol, CH₂=CH–OH, é exemplo de enol. A presença do grupo OH não é suficiente para chamar toda molécula de álcool.",
				"formula": "CH₃CH₂OH / C₆H₅OH / CH₂=CH–OH",
				"worked": "Compare o carbono que recebe a hidroxila. Se OH estiver ligado ao CH₂ fora do anel, a função é álcool, mesmo que exista um anel próximo."
			},
			{
				"heading": "Álcoois: posição e número de hidroxilas",
				"body": "Os álcoois podem ter uma, duas ou mais hidroxilas ligadas a carbonos saturados. A classificação primário, secundário ou terciário considera quantos carbonos estão ligados ao carbono que sustenta o OH. No metanol, esse carbono não tem outros carbonos vizinhos, sendo usualmente agrupado com álcoois primários nas classificações escolares.",
				"detail": "O propan-1-ol é primário e o propan-2-ol é secundário. O 2-metilpropan-2-ol é terciário. O etano-1,2-diol contém duas hidroxilas; o propano-1,2,3-triol, conhecido como glicerol, contém três.",
				"formula": "CH₃CH₂CH₂OH / CH₃CH(OH)CH₃",
				"worked": "Glicerol: HOCH₂–CH(OH)–CH₂OH. A classificação do álcool é sobre o carbono ligado ao OH."
			},
			{
				"heading": "Tabela de reconhecimento: carbono e oxigênio",
				"body": "Carbonila é o grupo C=O, presente em diversas funções. A identificação depende das ligações do carbono da carbonila. Um H caracteriza aldeído; dois grupos carbônicos caracterizam cetona; OH caracteriza ácido carboxílico; O ligado a carbono caracteriza éster; N caracteriza amida.",
				"detail": "A propanona é cetona, o propanal é aldeído, o ácido etanoico é ácido carboxílico e o etanoato de metila é éster. Compare cuidadosamente as duas posições ao redor de C=O. Não confunda a carbonila com a carboxila, que inclui também OH.",
				"formula": "R–CHO · R–CO–R′ · R–COOH · R–COOR′ · R–CONH₂",
				"worked": "CH₃–CO–O–CH₃ não é éter: possui carbonila adjacente ao oxigênio. Localize C=O primeiro e observe seus vizinhos."
			},
			{
				"heading": "Moléculas com mais de uma função",
				"body": "Nem toda estrutura pertence exclusivamente a uma função. Um aminoácido como a glicina contém um grupo amina e um ácido carboxílico na representação neutra. O ácido lático possui hidroxila ligada a carbono saturado e carboxila. Observe cada grupo separadamente.",
				"detail": "A vanilina, associada ao aroma de baunilha, reúne um aldeído, um fenol e um éter. Uma mesma estrutura pode apresentar diferentes regiões reativas e propriedades associadas a mais de uma função.",
				"formula": "NH₂–CH₂–COOH · CH₃–CH(OH)–COOH",
				"worked": "Glicina: amina e ácido carboxílico; ácido lático: álcool e ácido carboxílico. Uma função não elimina a presença de outra."
			},
			{
				"heading": "Polaridade, solubilidade e interações",
				"body": "Os grupos funcionais alteram a interação entre moléculas. Álcoois e ácidos carboxílicos podem estabelecer ligações de hidrogênio; hidrocarbonetos não apresentam essa interação entre suas próprias moléculas. O tamanho da porção carbônica também influencia a solubilidade em água.",
				"detail": "O etanol é miscível em água, enquanto álcoois de cadeia muito mais longa tendem a ser menos solúveis. A diferença resulta do equilíbrio entre a hidroxila polar e a região carbônica pouco polar. A presença de oxigênio, isoladamente, não garante que uma substância seja muito solúvel.",
				"formula": "CH₃CH₂OH (etanol) versus CH₃(CH₂)₇OH (octan-1-ol)",
				"worked": "As propriedades dependem da molécula inteira, não de um único átomo. Identifique tanto o grupo funcional quanto o comprimento da cadeia."
			}
		],
		"daily": "O ácido cítrico das frutas tem grupos carboxila; o etanol de produtos de higiene tem hidroxila.",
		"example": "CH₃–CO–CH₃ é uma cetona: a carbonila está entre dois carbonos.",
		"map": [
			"Oxigenadas",
			"Nitrogenadas",
			"Halogenadas",
			"Grupo funcional"
		],
		"video": "fxowiXQNP1E",
		"source": "https://brasilescola.uol.com.br/quimica/funcoes-organicas.htm",
		"nodes": [
			{
				"title": "Álcool",
				"formula": "R–OH",
				"example": "CH₃–CH₂–OH · etanol",
				"detail": "OH ligado a C saturado."
			},
			{
				"title": "Fenol",
				"formula": "Ar–OH",
				"example": "C₆H₅–OH · fenol",
				"detail": "OH diretamente no anel."
			},
			{
				"title": "Éter",
				"formula": "R–O–R′",
				"example": "CH₃–O–CH₃",
				"detail": "Oxigênio entre carbonos."
			},
			{
				"title": "Aldeído",
				"formula": "R–C(=O)H",
				"example": "CH₃–CHO · etanal",
				"detail": "Carbonila ligada a H."
			},
			{
				"title": "Cetona",
				"formula": "R–C(=O)–R′",
				"example": "CH₃–CO–CH₃ · propanona",
				"detail": "Carbonila entre carbonos."
			},
			{
				"title": "Ácido carboxílico",
				"formula": "R–C(=O)–OH",
				"example": "CH₃–COOH · ácido etanoico",
				"detail": "Grupo carboxila."
			},
			{
				"title": "Éster",
				"formula": "R–C(=O)–O–R′",
				"example": "CH₃–COO–CH₃",
				"detail": "Etanoato de metila."
			},
			{
				"title": "Amina",
				"formula": "R–NH₂",
				"example": "CH₃–NH₂ · metilamina",
				"detail": "N sem carbonila adjacente."
			},
			{
				"title": "Amida",
				"formula": "R–C(=O)–NH₂",
				"example": "CH₃–CONH₂ · etanamida",
				"detail": "N ligado diretamente à carbonila."
			},
			{
				"title": "Haleto",
				"formula": "R–X",
				"example": "CH₃–Cl · clorometano",
				"detail": "X = F, Cl, Br, I."
			},
			{
				"title": "Nitrila",
				"formula": "R–C≡N",
				"example": "CH₃–C≡N · etanonitrila",
				"detail": "Tripla carbono–nitrogênio."
			},
			{
				"title": "Nitrocomposto",
				"formula": "R–NO₂",
				"example": "CH₃–NO₂ · nitrometano",
				"detail": "Grupo nitro."
			}
		],
		"miniIds": [
			8,
			22,
			40
		]
	},
	{
		"id": "isomeria",
		"number": "05",
		"title": "Isomeria plana",
		"description": "Descubra como uma mesma fórmula molecular pode representar estruturas diferentes.",
		"concept": "Isomeria",
		"sections": [
			{
				"heading": "O que é isomeria?",
				"body": "Isômeros são compostos com a mesma fórmula molecular, mas estruturas diferentes. Na isomeria plana (constitucional), os átomos estão conectados de maneira diferente. Na espacial, a conectividade é igual, mas muda a disposição no espaço.",
				"formula": "C₂H₆O: CH₃–CH₂–OH / CH₃–O–CH₃",
				"detail": "Antes de classificar um par, confirme a fórmula molecular de cada estrutura. Se a quantidade de qualquer elemento for diferente, não são isômeros. Se a fórmula for igual, compare a ordem das conexões. A mudança da conectividade caracteriza isomeria plana, também chamada constitucional.",
				"worked": "C₂H₆O pode representar etanol ou metoximetano."
			},
			{
				"heading": "Cadeia e posição",
				"body": "Na isomeria de cadeia, muda o esqueleto carbônico. Na de posição, muda a localização de um grupo funcional, ramificação ou insaturação, mantendo o tipo de cadeia e função.",
				"formula": "butano / 2-metilpropano; propan-1-ol / propan-2-ol",
				"detail": "No butano e no 2-metilpropano, ambos têm C₄H₁₀ e pertencem à mesma função, mas um tem cadeia normal e outro ramificada. Na isomeria de posição, o esqueleto permanece: no propan-1-ol e propan-2-ol, o que muda é a localização de OH.",
				"worked": "CH₃CH₂CH₂OH / CH₃CH(OH)CH₃: posição."
			},
			{
				"heading": "Função e compensação",
				"body": "Na isomeria de função, os compostos pertencem a funções distintas. Na compensação (metameria), muda a distribuição dos carbonos em torno de um heteroátomo ou grupo funcional, mantendo a função.",
				"formula": "etanol / metoximetano; etoxietano / 1-metoxipropano",
				"detail": "No caso de compensação, compare quantos carbonos existem de cada lado do heteroátomo. O etoxietano possui dois de cada lado do O; o 1-metoxipropano tem um de um lado e três do outro. Ambos são éteres e têm fórmula C₄H₁₀O.",
				"worked": "2 + 2 carbonos em torno de O versus 1 + 3."
			},
			{
				"heading": "Tautomeria",
				"body": "É um caso especial de isomeria em equilíbrio, com rearranjo de um hidrogênio e de uma ligação dupla. Um exemplo clássico é o equilíbrio entre uma forma cetônica e uma enólica. Basta reconhecer a ideia neste nível.",
				"formula": "CH₃–CHO ⇌ CH₂=CH–OH",
				"detail": "Na tautomeria, as formas coexistem em equilíbrio químico. Em um exemplo ceto-enólico, a posição de H e a localização da ligação dupla mudam. Não se trata simplesmente de redesenhar a mesma estrutura, mas de duas conectividades diferentes em equilíbrio.",
				"worked": "CH₃–CO–CH₃ ⇌ CH₂=C(OH)–CH₃."
			},
			{
				"heading": "Construindo os isômeros de C₄H₁₀",
				"body": "Comece com quatro carbonos ligados em sequência, obtendo butano. Depois, organize três carbonos em uma sequência e ligue o quarto ao carbono central, obtendo 2-metilpropano. Essas são as duas conectividades possíveis para um alcano acíclico com quatro carbonos.",
				"detail": "Desenhar o mesmo butano com o zigue-zague invertido não cria um isômero. A diferença deve ser real na conectividade. Numere ou percorra a cadeia para verificar se os desenhos são equivalentes.",
				"formula": "CH₃CH₂CH₂CH₃ / CH₃CH(CH₃)CH₃",
				"worked": "Ambos têm C₄H₁₀, mas o segundo é ramificado. Girar ou espelhar o desenho no papel não basta para criar um isômero plano."
			},
			{
				"heading": "Um caso com três isômeros: C₃H₈O",
				"body": "A fórmula C₃H₈O admite, entre os compostos neutros simples, dois álcoois e um éter. Propan-1-ol e propan-2-ol são isômeros de posição. Metoxietano é isômero de função de cada um dos dois álcoois.",
				"detail": "Ao classificar uma questão, compare sempre o par indicado. A mesma fórmula pode ter várias estruturas, e a relação entre elas pode mudar de acordo com o par escolhido.",
				"formula": "CH₃CH₂CH₂OH / CH₃CH(OH)CH₃ / CH₃OCH₂CH₃",
				"worked": "Posição entre os dois álcoois; função entre álcool e éter. Não atribua um único tipo de isomeria a todas as moléculas de uma fórmula."
			},
			{
				"heading": "Relação entre estrutura e propriedades",
				"body": "Isômeros constitucionais têm a mesma composição elementar e a mesma massa molar, mas não necessariamente o mesmo ponto de ebulição, solubilidade ou comportamento químico. O tipo de ligação, a forma e o grupo funcional modificam as interações entre moléculas.",
				"detail": "Etanol e metoximetano compartilham C₂H₆O. O etanol possui OH e pode formar ligações de hidrogênio entre suas moléculas; o metoximetano não possui OH. Em condições próximas de 1 atm, o etanol ferve perto de 78 °C e o metoximetano perto de −25 °C.",
				"formula": "C₂H₆O: álcool ou éter",
				"worked": "A mesma fórmula não implica propriedades idênticas. Use o grupo funcional para explicar as diferenças."
			}
		],
		"daily": "Etanol e metoximetano têm a mesma fórmula molecular, mas propriedades físicas distintas.",
		"example": "But-1-eno e but-2-eno são isômeros de posição, pois muda apenas a posição da dupla.",
		"map": [
			"Cadeia",
			"Posição",
			"Função",
			"Compensação",
			"Tautomeria"
		],
		"video": "42GtqwTYrnc",
		"source": "https://brasilescola.uol.com.br/quimica/quimica-organica.htm",
		"nodes": [
			{
				"title": "Cadeia",
				"formula": "C₄H₁₀",
				"example": "butano / 2-metilpropano",
				"detail": "Esqueleto diferente."
			},
			{
				"title": "Posição",
				"formula": "C₃H₈O",
				"example": "propan-1-ol / propan-2-ol",
				"detail": "Muda a posição do OH."
			},
			{
				"title": "Função",
				"formula": "C₂H₆O",
				"example": "etanol / metoximetano",
				"detail": "Álcool versus éter."
			},
			{
				"title": "Compensação",
				"formula": "C₄H₁₀O",
				"example": "etoxietano / metoxipropano",
				"detail": "Redistribuição em torno do O."
			},
			{
				"title": "Tautomeria",
				"formula": "C₃H₆O",
				"example": "CH₃COCH₃ ⇌ CH₂=C(OH)CH₃",
				"detail": "Equilíbrio ceto-enólico."
			},
			{
				"title": "Como distinguir",
				"formula": "Fórmula igual?",
				"example": "Compare a conectividade",
				"detail": "Se a fórmula muda, não é isomeria."
			}
		],
		"miniIds": [
			24,
			25,
			36
		]
	},
	{
		"id": "geometrica",
		"number": "06",
		"title": "Isomeria geométrica",
		"description": "Visualize o arranjo espacial cis e trans nas moléculas.",
		"concept": "Cis e trans",
		"sections": [
			{
				"heading": "Por que ocorre?",
				"body": "Uma ligação dupla C=C restringe a rotação. Para haver isomeria geométrica nesse caso, cada carbono da dupla precisa estar ligado a dois substituintes diferentes. Ciclos também podem restringir a rotação e permitir isomeria geométrica.",
				"formula": "CH₃–CH=CH–CH₃",
				"detail": "Uma ligação dupla possui uma ligação sigma e uma pi; a rotação livre quebraria a sobreposição responsável pela ligação pi. Por isso os grupos ligados aos carbonos não podem trocar facilmente de posição. Nos ciclos, a própria estrutura do anel pode restringir a disposição dos substituintes.",
				"worked": "No but-2-eno, os grupos metil podem ficar do mesmo lado ou em lados opostos."
			},
			{
				"heading": "Cis e trans",
				"body": "Em exemplos simples, cis indica grupos iguais ou de referência no mesmo lado da dupla ou do plano do ciclo; trans indica lados opostos. No but-2-eno, os dois grupos CH₃ ficam juntos na forma cis e em lados opostos na forma trans.",
				"formula": "cis-but-2-eno / trans-but-2-eno",
				"detail": "Cis e trans têm a mesma fórmula molecular e a mesma conectividade. O que muda é a orientação relativa dos grupos. Compare os grupos de referência, em vez de comparar a direção em que o desenho aparece na página. Para alcenos com quatro substituintes diferentes, existe a nomenclatura E/Z, além do escopo básico desta aula.",
				"worked": "Cis: CH₃ e CH₃ do mesmo lado; trans: em lados opostos."
			},
			{
				"heading": "Como verificar",
				"body": "Observe separadamente os dois carbonos da dupla. Se algum deles tiver dois substituintes iguais, não há isomeria geométrica nessa dupla. But-1-eno tem um carbono CH₂ na dupla, então não apresenta cis/trans.",
				"formula": "CH₂=CH–CH₂–CH₃",
				"detail": "Analise cada carbono da dupla separadamente. No propeno, o primeiro carbono é CH₂ e possui dois hidrogênios iguais, impedindo cis/trans. No pent-2-eno, cada carbono da dupla tem um H e um grupo carbônico diferente de H, permitindo duas configurações.",
				"worked": "CH₂=CH–CH₃: não. CH₃–CH=CH–CH₂–CH₃: sim."
			},
			{
				"heading": "Isomeria em cadeias fechadas",
				"body": "Uma estrutura cíclica com substituintes em carbonos diferentes pode apresentar cis/trans mesmo sem dupla ligação. Os substituintes podem estar orientados para a mesma face do anel ou para faces opostas. A disposição relativa não se altera apenas girando o desenho.",
				"detail": "No 1,2-dimetilciclohexano, cis indica os dois grupos metil voltados para a mesma face; trans, um de cada lado. A representação pode usar cunhas cheias e tracejadas para indicar direções em relação ao plano de referência.",
				"formula": "cis-1,2-dimetilciclohexano / trans-1,2-dimetilciclohexano",
				"worked": "Um anel sem substituintes não gera automaticamente um par cis/trans. Verifique quais substituintes podem ter arranjos relativos diferentes."
			},
			{
				"heading": "Análise de uma dupla passo a passo",
				"body": "Identifique os dois carbonos unidos pela dupla. Liste os dois substituintes de cada carbono, ignorando o outro carbono da dupla na lista. Compare os dois grupos de um mesmo lado e repita no outro carbono.",
				"detail": "No pent-2-eno, o carbono 2 possui H e CH₃; o carbono 3 possui H e CH₂CH₃. Ambos têm substituintes diferentes. No 2-metilprop-1-eno, o carbono terminal possui dois H e o outro dois CH₃. Não há cis/trans nesse caso.",
				"formula": "CH₃–CH=CH–CH₂–CH₃: sim · CH₂=C(CH₃)₂: não",
				"worked": "É permitido que um grupo se repita em carbonos diferentes da dupla. O problema surge quando a repetição ocorre no mesmo carbono da dupla."
			},
			{
				"heading": "O que muda entre cis e trans?",
				"body": "A orientação relativa afeta a forma da molécula e pode alterar a distribuição das cargas parciais e a maneira como moléculas se aproximam. Por isso, dois isômeros geométricos podem apresentar pontos de fusão e ebulição distintos.",
				"detail": "Em cadeias de ácidos graxos, uma dupla cis geralmente produz uma curvatura mais acentuada do que uma dupla trans. Isso pode afetar o empacotamento das cadeias. O exemplo serve para compreender estrutura e propriedades, não para estabelecer uma regra absoluta de todas as substâncias.",
				"formula": "Cis: grupos de referência do mesmo lado · trans: lados opostos",
				"worked": "Cis/trans são configurações espaciais, não funções orgânicas. Compare a orientação de grupos de referência."
			}
		],
		"daily": "A geometria das ligações duplas em ácidos graxos influencia a forma das cadeias e propriedades físicas das gorduras.",
		"example": "No but-2-eno, cada carbono da dupla está ligado a H e CH₃. Assim, existem as formas cis e trans.",
		"map": [
			"Rotação restrita",
			"Substituintes distintos",
			"Cis",
			"Trans"
		],
		"video": "wjMbsrisOzo",
		"source": "https://brasilescola.uol.com.br/quimica/quimica-organica.htm",
		"nodes": [
			{
				"title": "Rotação restrita",
				"formula": "C=C",
				"example": "Ligação pi",
				"detail": "Impede a livre rotação."
			},
			{
				"title": "Condição",
				"formula": "a≠b e c≠d",
				"example": "a,b–C=C–c,d (esquema)",
				"detail": "Dois grupos diferentes em cada C."
			},
			{
				"title": "Cis",
				"formula": "CH₃ ↑ · ↑ CH₃",
				"example": "cis-but-2-eno",
				"detail": "Metilas do mesmo lado."
			},
			{
				"title": "Trans",
				"formula": "CH₃ ↑ · ↓ CH₃",
				"example": "trans-but-2-eno",
				"detail": "Metilas em lados opostos."
			},
			{
				"title": "Contraexemplo",
				"formula": "CH₂=CH–CH₃",
				"example": "Propeno",
				"detail": "Dois H iguais no carbono terminal."
			},
			{
				"title": "Ciclos",
				"formula": "1,2-dimetilciclohexano",
				"example": "cis / trans",
				"detail": "Grupos do mesmo lado ou opostos."
			}
		],
		"miniIds": [
			11,
			26,
			37
		]
	},
	{
		"id": "quiralidade",
		"number": "07",
		"title": "Carbono quiral e isomeria óptica",
		"description": "Identifique carbonos assimétricos e compreenda imagens especulares.",
		"concept": "Quiralidade",
		"sections": [
			{
				"heading": "O que significa quiral?",
				"body": "Um objeto quiral não pode ser sobreposto à sua imagem no espelho. As mãos são uma analogia: mesmo com a mesma estrutura, a mão esquerda não se sobrepõe à direita na mesma orientação.",
				"formula": "Imagem especular ≠ sobreposição",
				"detail": "A imagem no espelho inverte a orientação espacial. Um objeto pode ser simétrico e se sobrepor à imagem após uma rotação, mas um objeto quiral não. A quiralidade é uma propriedade da geometria tridimensional da molécula, não de sua fórmula molecular.",
				"worked": "Imagine uma mão esquerda e uma direita com os dedos orientados da mesma forma."
			},
			{
				"heading": "Carbono quiral",
				"body": "No contexto de moléculas simples do ensino médio, um carbono quiral é um carbono tetraédrico sp³ ligado a quatro grupos diferentes. Identifique os quatro grupos completos, não apenas os átomos imediatamente ligados.",
				"formula": "CH₃–CH(OH)–COOH",
				"detail": "Para identificar um centro quiral em exemplos simples, procure carbono sp³ e liste seus quatro grupos. Mesmo dois grupos que começam pelo mesmo átomo de carbono podem ser diferentes: CH₃ e CH₂CH₃ começam por C, mas têm estruturas distintas. Um carbono CH₂ não pode ser quiral, pois possui dois H iguais.",
				"worked": "C* indica o centro quiral. Compare H, OH, CH₃ e CH₂CH₃."
			},
			{
				"heading": "Exemplo passo a passo",
				"body": "No ácido lático, o carbono central está ligado a H, OH, CH₃ e COOH. Os quatro grupos são diferentes, portanto ele é quiral. No propan-2-ol, o carbono central liga-se a dois grupos CH₃ iguais, por isso não é quiral.",
				"formula": "CH₃–CH(OH)–CH₃: não quiral",
				"detail": "No ácido lático, escreva os quatro grupos ao redor do carbono central: H, OH, CH₃ e COOH. Todos são diferentes. Já no propan-2-ol aparecem H, OH, CH₃ e CH₃; a repetição elimina a possibilidade de esse carbono ser um centro quiral.",
				"worked": "Butan-2-ol: quiral. Propan-2-ol: não possui carbono quiral."
			},
			{
				"heading": "Enantiômeros",
				"body": "São estereoisômeros que são imagens especulares não sobreponíveis. Podem interagir de maneiras diferentes com sistemas biológicos quirais. Uma amostra pura de cada enantiômero pode desviar a luz polarizada em sentidos opostos. A presença de centros quirais não garante que toda molécula seja quiral, mas a análise de um centro isolado é suficiente para os exemplos simples desta aula.",
				"formula": "Quatro grupos distintos → centro estereogênico",
				"detail": "Em condições iguais, enantiômeros puros desviam o plano da luz polarizada em sentidos opostos e na mesma magnitude. Uma mistura equimolar de dois enantiômeros é chamada racêmica e não apresenta desvio líquido. A direção do desvio não é deduzida simplesmente da aparência da fórmula. Moléculas com múltiplos centros exigem análise de simetria, além do objetivo introdutório.",
				"worked": "Dois enantiômeros: mesma conectividade, disposições espaciais especulares não sobreponíveis."
			},
			{
				"heading": "Como interpretar cunhas e traços",
				"body": "Em fórmulas tridimensionais, uma linha comum representa uma ligação no plano do desenho. Uma cunha cheia indica ligação voltada para o observador; a cunha tracejada indica ligação orientada para trás do plano. Essa convenção permite representar um carbono tetraédrico em uma folha.",
				"detail": "Trocar a posição de dois ligantes de um único centro estereogênico inverte sua configuração. Contudo, girar a molécula inteira no espaço não produz um novo isômero. Para comparar desenhos, mantenha a identidade dos quatro grupos e analise a orientação relativa.",
				"formula": "linha: plano · cunha cheia: frente · tracejada: atrás",
				"worked": "Compare um modelo com sua imagem especular, sem trocar conexões. O asterisco C* apenas marca um centro quiral; não representa um novo elemento."
			},
			{
				"heading": "Comparação de grupos que começam pelo mesmo átomo",
				"body": "Em CH₃–CH(OH)–CH₂–CH₃, o carbono central possui dois ligantes cujo primeiro átomo é carbono. Isso não significa que sejam iguais: CH₃ termina após um carbono, enquanto CH₂CH₃ contém dois. Por isso, a molécula tem um centro quiral.",
				"detail": "Em CH₃–CH(OH)–CH₃, os dois grupos carbônicos são metil e realmente iguais. O carbono não é quiral. Para questões escolares, escreva os quatro grupos completos ao redor do centro e compare suas estruturas.",
				"formula": "H / OH / CH₃ / CH₂CH₃",
				"worked": "Butan-2-ol possui quatro ligantes distintos; propan-2-ol, três tipos de ligantes. Não compare apenas o primeiro elemento de cada grupo."
			},
			{
				"heading": "Quiralidade em moléculas biológicas",
				"body": "A maioria dos aminoácidos que formam proteínas possui um carbono ligado a H, NH₂, COOH e uma cadeia lateral. Quando a cadeia lateral não é H, os quatro grupos são distintos. A alanina é um exemplo; a glicina é uma exceção porque a cadeia lateral é outro H.",
				"detail": "Sistemas biológicos contêm estruturas quirais, de modo que moléculas de mesma conectividade, mas orientações espaciais diferentes, podem interagir de forma distinta. Não é necessário estudar a nomenclatura R/S ou mecanismos de interação para reconhecer essa ideia básica.",
				"formula": "Alanina: CH₃–CH(NH₂)–COOH · glicina: NH₂–CH₂–COOH",
				"worked": "Alanina: centro quiral; glicina: dois H no carbono central. O critério de quatro grupos diferentes é aplicado a cada carbono analisado."
			}
		],
		"daily": "Moléculas quirais são comuns em sistemas biológicos; aminoácidos e açúcares apresentam exemplos importantes.",
		"example": "No butan-2-ol, o carbono 2 liga-se a H, OH, CH₃ e CH₂CH₃: quatro grupos diferentes.",
		"map": [
			"Carbono sp³",
			"Quatro grupos",
			"Imagem especular",
			"Enantiômeros"
		],
		"video": "gGXThMDLGL4",
		"source": "https://brasilescola.uol.com.br/quimica/classificacao-das-cadeias-carbonicas-tipos-ligacao.htm",
		"nodes": [
			{
				"title": "Centro quiral",
				"formula": "C* sp³",
				"example": "Quatro grupos distintos",
				"detail": "Examine os ligantes completos."
			},
			{
				"title": "Ácido lático",
				"formula": "CH₃–CH(OH)–COOH",
				"example": "H / OH / CH₃ / COOH",
				"detail": "Quatro ligantes diferentes."
			},
			{
				"title": "Butan-2-ol",
				"formula": "CH₃–CH(OH)–CH₂CH₃",
				"example": "H / OH / CH₃ / CH₂CH₃",
				"detail": "Tem um carbono quiral."
			},
			{
				"title": "Propan-2-ol",
				"formula": "CH₃–CH(OH)–CH₃",
				"example": "Dois grupos metil",
				"detail": "Não possui centro quiral."
			},
			{
				"title": "Enantiômeros",
				"formula": "Imagem no espelho",
				"example": "Não sobreponíveis",
				"detail": "Mesma conectividade."
			},
			{
				"title": "Atividade óptica",
				"formula": "Desvios + e −",
				"example": "Mistura racêmica: desvio nulo",
				"detail": "Enantiômeros puros: sentidos opostos."
			}
		],
		"miniIds": [
			12,
			27,
			38
		]
	}
] as const

export type Lesson = (typeof lessons)[number]
