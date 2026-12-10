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
