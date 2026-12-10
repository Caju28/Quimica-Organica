export type StudyVisual = { number:string; title:string; url:string; source:string; author:string; caption:string; fallback:string }
export const visuals: Record<string, StudyVisual[]> = {
	"introducao": [
		{
			"number": "01",
			"title": "Postulados de Kekulé",
			"url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDiKk-1Iqf6loOR4mLO_Ev96aS9RJTXpAxSZaplCB05rQ0grlWv7Y_944&s=10",
			"source": "https://olharquimico.com/wp-content/uploads/2020/10/mapa-mental-postulados-de-kekule.pdf",
			"author": "Olhar Químico — Prof. Romeu",
			"caption": "Tetravalência, equivalência das valências e formação de cadeias. O PDF da fonte permite consultar o material em tamanho maior.",
			"fallback": "mapas/introducao-1.svg"
		},
		{
			"number": "02",
			"title": "Formas de representação estrutural",
			"url": "https://s5.static.brasilescola.uol.com.br/be/2025/09/1-imagem-com-texto-sobre-o-que-e-formula-estrutural-e-exemplos-dos-4-tipos-de-formulas-estruturais.jpg",
			"source": "https://brasilescola.uol.com.br/o-que-e/quimica/o-que-e-formula-estrutural.htm",
			"author": "Brasil Escola",
			"caption": "Quatro representações do butan-1-ol: plana, condensada, em linhas e espacial. A fórmula molecular é C₄H₁₀O.",
			"fallback": "mapas/introducao-1.svg"
		}
	],
	"cadeias": [
		{
			"number": "03",
			"title": "Classificação das cadeias carbônicas",
			"url": "https://studymaps.com.br/wp-content/uploads/2023/07/bg1-7.png",
			"source": "https://studymaps.com.br/cadeias-carbonicas/",
			"author": "Study Maps — @study.c_leandro",
			"caption": "Mapa de classificação por fechamento, ramificação, saturação e natureza. Atenção: H–O–H é água, não uma cadeia carbônica saturada; um exemplo correto é CH₃–CH₃.",
			"fallback": "mapas/cadeias-1.svg"
		},
		{
			"number": "04",
			"title": "Classificação dos carbonos e das cadeias",
			"url": "https://i.pinimg.com/1200x/2b/6a/65/2b6a65b7fbffc5d834eb9367bab77841.jpg",
			"source": "https://br.pinterest.com/pin/587016132678461002/",
			"author": "@study.bymay / @mayaraffonseca — Pinterest",
			"caption": "O resumo inclui carbonos sem vizinhos na categoria primária, uma convenção de alguns materiais escolares. A definição usual de primário considera um vizinho carbônico; siga a convenção indicada pelo professor.",
			"fallback": "mapas/cadeias-1.svg"
		},
		{
			"number": "05",
			"title": "Cadeias aromáticas: ciclos e natureza",
			"url": "https://imgv2-2-f.scribdassets.com/img/document/686241294/original/5427f2ef17/1?v=1",
			"source": "https://pt.scribd.com/document/686241294/Mapa-Mental-Cadeias-Aromaticas-Quimica",
			"author": "Estratégia Militares — material indicado no Scribd",
			"caption": "Compare anéis isolados, fundidos, homocíclicos e heterocíclicos. Uma estrutura aromática não precisa conter exclusivamente anéis benzênicos; a piridina é um exemplo.",
			"fallback": "mapas/cadeias-1.svg"
		}
	],
	"hidrocarbonetos": [
		{
			"number": "06",
			"title": "Hidrocarbonetos: nomenclatura e fórmulas",
			"url": "https://static.todamateria.com.br/upload/hi/dr/hidrocarbonetosmapamental-cke.jpg",
			"source": "https://www.todamateria.com.br/hidrocarbonetos/",
			"author": "Toda Matéria",
			"caption": "Os prefixos indicam o número de carbonos. Atenção: as fórmulas gerais de alcanos, alcenos e alcinos pressupõem as condições explicadas na aula.",
			"fallback": "mapas/hidrocarbonetos-1.svg"
		},
		{
			"number": "07",
			"title": "Famílias de hidrocarbonetos",
			"url": "https://imgv2-2-f.scribdassets.com/img/document/686239715/original/c9e0cf5104/1?v=1",
			"source": "https://pt.scribd.com/document/686239715/Mapa-Mental-Caracterizacao-Hidrocarbonetos-Quimica",
			"author": "Estratégia Militares — material indicado no Scribd",
			"caption": "Mapa de alcanos, alcenos, alcinos, alcadienos, ciclanos, ciclenos e aromáticos. A mesma fórmula geral pode ocorrer em famílias diferentes.",
			"fallback": "mapas/hidrocarbonetos-1.svg"
		}
	],
	"funcoes": [
		{
			"number": "08",
			"title": "Mapa de funções orgânicas e grupos funcionais",
			"url": "https://i.pinimg.com/1200x/33/70/4f/33704fb140c53ec8e9f0d7b80d3519ac.jpg",
			"source": "https://www.instagram.com/p/CDtP4pcpbY-/",
			"author": "@mapadequimica — publicação indicada",
			"caption": "Compare as estruturas genéricas das funções. R e R′ representam grupos carbônicos; não precisam ser iguais.",
			"fallback": "mapas/funcoes-1.svg"
		},
		{
			"number": "09",
			"title": "Funções orgânicas no cotidiano",
			"url": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWkWDNKBE5d5Ixyn6RdBUz_gM-72VqCu48CQ&s",
			"source": "https://www.instagram.com/p/DYUvR73RQT2/",
			"author": "Publicação indicada no Instagram",
			"caption": "Resumo visual com grupos funcionais e associações com produtos do cotidiano. A identificação deve ser feita pela estrutura, não pelo uso de um produto.",
			"fallback": "mapas/funcoes-2.svg"
		},
		{
			"number": "10",
			"title": "Funções orgânicas: estruturas e exemplos",
			"url": "https://mapa10.com.br/wp-content/uploads/2025/11/mapa-mental-funcoes-organicas-15.jpg",
			"source": "https://mapa10.com.br/funcoes-organicas/",
			"author": "Mapa10 — compilação indicada",
			"caption": "Quadro de funções oxigenadas, nitrogenadas e haletos. Use as fórmulas e exemplos como revisão; consulte a aula para nomenclatura e condições de identificação.",
			"fallback": "mapas/funcoes-1.svg"
		}
	],
	"isomeria": [
		{
			"number": "11",
			"title": "Visão geral da isomeria",
			"url": "https://i.pinimg.com/1200x/bb/2f/33/bb2f33657f841b5c37ed1ae214e80733.jpg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "@lays_goncalvesmattos — Maps4Study",
			"caption": "Resumo de isomeria plana e espacial. A fórmula 2ⁿ é um limite máximo para centros independentes, e a isomeria geométrica não se restringe a anéis saturados.",
			"fallback": "mapas/isomeria-1.svg"
		},
		{
			"number": "12",
			"title": "Fluxograma de identificação da isomeria plana",
			"url": "https://maps4study.com.br/wp-content/uploads/2023/03/16_upscayl_4x_realesrgan-x4plus-46-1536x1249.jpg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "Maps4Study — compilação indicada",
			"caption": "Atenção: a presença de heteroátomo não basta para definir metameria, nem a presença de enol basta para tautomeria. Compare a conectividade e a existência de equilíbrio.",
			"fallback": "mapas/isomeria-1.svg"
		},
		{
			"number": "13",
			"title": "Isomeria plana: tipos e exemplos",
			"url": "https://maps4study.com.br/wp-content/uploads/2023/03/15_upscayl_4x_realesrgan-x4plus-48-1113x1536.jpg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "Maps4Study — compilação indicada",
			"caption": "Compare posição, cadeia, função, compensação e tautomeria. A mudança da posição de um heteroátomo só caracteriza metameria nas condições descritas na aula.",
			"fallback": "mapas/isomeria-1.svg"
		}
	],
	"geometrica": [
		{
			"number": "14",
			"title": "Isomeria: visão geral e cis/trans",
			"url": "https://i.pinimg.com/1200x/bb/2f/33/bb2f33657f841b5c37ed1ae214e80733.jpg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "@lays_goncalvesmattos — Maps4Study",
			"caption": "Retome a seção geométrica. Em ciclos, a condição é a restrição espacial e a possibilidade de configurações diferentes, não uma exigência universal de saturação.",
			"fallback": "mapas/geometrica-1.svg"
		},
		{
			"number": "15",
			"title": "Isomeria geométrica em alcenos",
			"url": "https://maps4study.com.br/wp-content/uploads/2023/03/12-3-1536x1060.jpeg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "@vestibulanda__2016 — Maps4Study",
			"caption": "Exemplo de 1,2-dicloroeteno. Cis = Z e trans = E neste exemplo, mas os termos não são sinônimos universais.",
			"fallback": "mapas/geometrica-1.svg"
		},
		{
			"number": "16",
			"title": "Isomeria geométrica em duplas e ciclos",
			"url": "https://maps4study.com.br/wp-content/uploads/2023/03/11-5-1536x1032.jpeg",
			"source": "https://maps4study.com.br/enem/isomeria/",
			"author": "@vestibulanda__2016 — Maps4Study",
			"caption": "Compare a posição dos grupos ligados à dupla e as faces do anel. A nomenclatura E/Z usa a prioridade dos substituintes.",
			"fallback": "mapas/geometrica-1.svg"
		}
	],
	"quiralidade": [
		{
			"number": "17",
			"title": "Carbono quiral e isomeria óptica",
			"url": "https://i.pinimg.com/736x/4d/cd/c3/4dcdc37969e72081c449fcb1ef947b87.jpg",
			"source": "https://br.pinterest.com/pin/744712488428913286/",
			"author": "Autoria não confirmada — Pinterest",
			"caption": "Atenção: 2ⁿ é o máximo de estereoisômeros para n centros independentes. 2ⁿ/2 não calcula carbonos inativos; a simetria pode reduzir a contagem. Uma mistura racêmica contém enantiômeros em proporções iguais.",
			"fallback": "mapas/quiralidade-1.svg"
		}
	]
}
