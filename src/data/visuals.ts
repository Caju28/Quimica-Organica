export type StudyVisual = { file: string; url: string; title: string; caption: string; author: string; license: string; licenseUrl?: string; source?: string; publisher?: string }
const base = "https://upload.wikimedia.org/wikipedia/commons/"
const cc4 = "https://creativecommons.org/licenses/by-sa/4.0/"
const cc3 = "https://creativecommons.org/licenses/by-sa/3.0/"
const by4 = "https://creativecommons.org/licenses/by/4.0/"
const map: StudyVisual = {file:"Isomerism-ball-V2.pt.svg",url:base+"0/05/Isomerism-ball-V2.pt.svg",title:"Mapa conceitual da isomeria",caption:"Diagrama em português. Observe a separação entre isomeria estrutural e espacial; não é necessário aprofundar conformações ou classificações além do ensino médio.",author:"AlchemistOfJoy (versão em português); autores da obra original indicados na fonte",license:"CC BY-SA 3.0",licenseUrl:cc3}
const pentane: StudyVisual = {file:"Pentane isomers.PNG",url:base+"f/f3/Pentane_isomers.PNG",title:"Cadeias normais e ramificadas",caption:"Três estruturas com cinco carbonos: pentano, 2-metilbutano e 2,2-dimetilpropano. Compare o percurso principal e as ramificações.",author:"H Padleckas",license:"Domínio público"}
export const visuals: Record<string, StudyVisual[]> = {
	introducao:[
		{file:"Methane-3D-balls.png",url:base+"5/58/Methane-3D-balls.png",title:"Metano: modelo tridimensional",caption:"A esfera escura representa o carbono; as quatro claras representam os hidrogênios. A disposição é tetraédrica, não plana.",author:"Benjah-bmm27",license:"Domínio público"},
		{file:"Química orgânica.png",url:base+"4/4d/Qu%C3%ADmica_org%C3%A2nica.png",title:"A química orgânica no cotidiano",caption:"A montagem relaciona moléculas, a indústria, materiais plásticos e organismos vivos.",author:"NAMmc2; créditos das imagens individuais na fonte",license:"CC BY-SA 4.0",licenseUrl:cc4},
	],
	cadeias:[pentane,{file:"Octane-2D-Skeletal.svg",url:base+"f/fb/Octane-2D-Skeletal.svg",title:"Fórmula em linhas do octano",caption:"Conte os dois extremos e os seis vértices internos: são oito átomos de carbono.",author:"Joel Holdsworth",license:"Domínio público"}],
	hidrocarbonetos:[pentane,{file:"Octane-2D-Skeletal.svg",url:base+"f/fb/Octane-2D-Skeletal.svg",title:"Octano: oito carbonos",caption:"O prefixo oct- indica oito carbonos; os segmentos representam apenas ligações simples.",author:"Joel Holdsworth",license:"Domínio público"}],
	funcoes:[
		{file:"Oxygen-containing functional groups.svg",url:base+"5/58/Oxygen-containing_functional_groups.svg",title:"Grupos funcionais com oxigênio",caption:"Compare as ligações do oxigênio e da carbonila para identificar as funções. As explicações em português estão na aula.",author:"LibreTexts; autor individual não informado na fonte",license:"CC BY 4.0",licenseUrl:by4},
		{file:"Ochem 6 important functional groups.jpg",url:base+"3/34/Ochem_6_important_functional_groups.jpg",title:"Painel de estruturas funcionais",caption:"A figura mostra álcool (alcohol), amina (amine), éter (ether), cetona (ketone), anel benzênico e fosfato. O fosfato não faz parte dos objetivos desta aula.",author:"Lhunter2099",license:"CC BY-SA 4.0",licenseUrl:cc4},
	],
	isomeria:[map,{file:"Structural isomers.svg",url:base+"8/8f/Structural_isomers.svg",title:"Três isômeros de C₃H₈O",caption:"Compare os dois propanóis e o metoxietano: posição da hidroxila e mudança da função.",author:"Innerstream",license:"Domínio público (fórmulas químicas)"},pentane],
	geometrica:[{file:"Cis-trans-2-Buten.svg",url:base+"e/eb/Cis-trans-2-Buten.svg",title:"Cis e trans do but-2-eno",caption:"Observe a orientação dos grupos CH₃ em relação à ligação dupla: mesmo lado versus lados opostos.",author:"NEUROtiker",license:"Domínio público"},map],
	quiralidade:[{file:"Chirality with hands.svg",url:base+"e/e8/Chirality_with_hands.svg",title:"Mãos e imagens especulares",caption:"As mãos são imagens especulares não sobreponíveis; a mesma analogia ajuda a compreender os enantiômeros.",author:"NASA; versão vetorial de Perhelion",license:"Domínio público (NASA)"},map],
}
export const mapLinks: Record<string, {title:string;url:string;source:string}[]> = {
	introducao:[{title:"Ligações sigma e pi e hibridização do carbono",url:"https://www.projetoagathaedu.com.br/app/mapas-mentais/mapas-mentais-quimica.php",source:"Agatha Edu — seção Hidrocarbonetos"}],
	cadeias:[{title:"Classificação das cadeias carbônicas",url:"https://www.projetoagathaedu.com.br/app/mapas-mentais/mapas-mentais-quimica.php",source:"Agatha Edu — seção Hidrocarbonetos"}],
	hidrocarbonetos:[{title:"Nomenclatura de hidrocarbonetos",url:"https://www.projetoagathaedu.com.br/app/mapas-mentais/mapas-mentais-quimica.php",source:"Agatha Edu — seção Hidrocarbonetos"}],
	funcoes:[{title:"Mapas mentais de funções oxigenadas e nitrogenadas",url:"https://projetoagathaedu.com.br/app/mapas-mentais-de-quimica/funcoes-organicas.php",source:"Agatha Edu — seção Funções Orgânicas"},{title:"Resumo visual de funções e nomenclatura",url:"https://mentalmapsbrasil.com.br/quimica/compostos-organicos-mapas-mentais-quimica/",source:"Mental Maps Brasil"}],
	isomeria:[{title:"Mapa mental de isomeria plana",url:"https://mentalmapsbrasil.com.br/quimica/isomeria-mapas-mentais-quimica/",source:"Mental Maps Brasil"}],
	geometrica:[{title:"Isomeria espacial: geométrica e óptica",url:"https://www.projetoagathaedu.com.br/app/mapas-mentais/mapas-mentais-quimica.php",source:"Agatha Edu — seção Isomeria"}],
	quiralidade:[{title:"Isomeria espacial e atividade óptica",url:"https://www.projetoagathaedu.com.br/app/mapas-mentais/mapas-mentais-quimica.php",source:"Agatha Edu — seção Isomeria"}],
}

const ciLicense = "https://creativecommons.org/licenses/by-nc-nd/4.0/"
const ciFunctions: StudyVisual = {
	file:"compound-functional-groups",url:"https://i0.wp.com/www.compoundchem.com/wp-content/uploads/2014/01/Organic-Functional-Groups-2016.png?resize=700%2C495&ssl=1",
	source:"https://www.compoundchem.com/2014/01/24/functional-groups-in-organic-compounds/",publisher:"Compound Interest",
	title:"Infográfico: principais grupos funcionais",caption:"Quadro comparativo original em inglês. Concentre-se em alcohol (álcool), ether (éter), aldehyde (aldeído), ketone (cetona), carboxylic acid (ácido carboxílico), ester (éster), amide (amida), amine (amina), nitrile (nitrila) e haloalkane (haleto). Os outros grupos são complementares.",
	author:"Andy Brunning",license:"CC BY-NC-ND 4.0",licenseUrl:ciLicense,
}
const ciIsomerism: StudyVisual = {
	file:"compound-isomerism",url:"https://i0.wp.com/www.compoundchem.com/wp-content/uploads/2014/05/A-Guide-to-Types-of-Organic-Isomerism.png?resize=700%2C495&ssl=1",
	source:"https://www.compoundchem.com/2014/05/22/typesofisomerism/",publisher:"Compound Interest",
	title:"Infográfico: tipos de isomeria orgânica",caption:"Resumo visual original em inglês, com fórmulas estruturais. Chain = cadeia; position = posição; functional = função; geometric = geométrica; optical = óptica. Para esta etapa, basta entender as diferenças básicas indicadas na aula.",
	author:"Andy Brunning",license:"CC BY-NC-ND 4.0",licenseUrl:ciLicense,
}
visuals.funcoes.unshift(ciFunctions)
visuals.isomeria.unshift(ciIsomerism)
visuals.geometrica.push(ciIsomerism)
visuals.quiralidade.push(ciIsomerism)
