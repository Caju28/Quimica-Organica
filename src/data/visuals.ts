export type StudyVisual = { file:string; title:string; caption:string; source:string; author:string; license:string; local:boolean; publisher:string }
export const visuals: Record<string, StudyVisual[]> = {
	"introducao": [
		{
			"file": "mapas/introducao-1.svg",
			"title": "Fundamentos da química orgânica",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://brasilescola.uol.com.br/quimica/quimica-organica.htm",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"cadeias": [
		{
			"file": "mapas/cadeias-1.svg",
			"title": "Cadeias carbônicas",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://brasilescola.uol.com.br/quimica/classificacao-das-cadeias-carbonicas-tipos-ligacao.htm",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"hidrocarbonetos": [
		{
			"file": "mapas/hidrocarbonetos-1.svg",
			"title": "Hidrocarbonetos e nomenclatura",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://ntetube.nte.ufsm.br/v/1543339355",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"funcoes": [
		{
			"file": "mapas/funcoes-1.svg",
			"title": "Funções orgânicas: oxigenadas",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://mundoeducacao.uol.com.br/quimica/funcoes-organicas.htm",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		},
		{
			"file": "mapas/funcoes-2.svg",
			"title": "Funções orgânicas: nitrogenadas e haletos",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://mundoeducacao.uol.com.br/quimica/funcoes-organicas.htm",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"isomeria": [
		{
			"file": "mapas/isomeria-1.svg",
			"title": "Isomeria plana",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://jesusrenao.blogspot.com/search/label/mapa%20conceitual",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"geometrica": [
		{
			"file": "mapas/geometrica-1.svg",
			"title": "Isomeria geométrica",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://jesusrenao.blogspot.com/search/label/mapa%20conceitual",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	],
	"quiralidade": [
		{
			"file": "mapas/quiralidade-1.svg",
			"title": "Carbono quiral e isomeria óptica",
			"caption": "Mapa de revisão em português brasileiro, com conceitos, fórmulas e exemplos. Abra a imagem para ampliar.",
			"source": "https://jesusrenao.blogspot.com/search/label/mapa%20conceitual",
			"author": "Elaboração do projeto Orgânica",
			"license": "Material original do projeto",
			"local": true,
			"publisher": "Referência de estudo"
		}
	]
}
export const mapLinks: Record<string, {title:string;url:string;source:string}[]> = {
	"introducao": [
		{
			"title": "Mapas de fundamentos e classificação do carbono",
			"url": "https://mentalmapsbrasil.com.br/quimica/quimica-organica-mapas-mentais-quimica/",
			"source": "Mental Maps Brasil"
		},
		{
			"title": "Material de revisão inicial",
			"url": "https://ntetube.nte.ufsm.br/v/1543338711",
			"source": "Universidade Federal de Santa Maria"
		}
	],
	"cadeias": [
		{
			"title": "Mapas de classificação das cadeias",
			"url": "https://studymaps.com.br/cadeias-carbonicas/",
			"source": "Study Maps"
		},
		{
			"title": "Mapa de cadeias carbônicas",
			"url": "https://www.goconqr.com/mapamental/23405721/cadeias-carbonicas",
			"source": "Felipe Coral — GoConqr"
		}
	],
	"hidrocarbonetos": [
		{
			"title": "Mapas de hidrocarbonetos e nomenclatura",
			"url": "https://studymaps.com.br/hidrocarbonetos/",
			"source": "Study Maps"
		},
		{
			"title": "Revisão de hidrocarbonetos",
			"url": "https://ntetube.nte.ufsm.br/v/1543339355",
			"source": "Universidade Federal de Santa Maria"
		}
	],
	"funcoes": [
		{
			"title": "Mapas de grupos funcionais e nomenclatura",
			"url": "https://mentalmapsbrasil.com.br/quimica/compostos-organicos-mapas-mentais-quimica/",
			"source": "Mental Maps Brasil"
		},
		{
			"title": "Mapas de funções oxigenadas",
			"url": "https://studymaps.com.br/funcoes-oxigenadas/",
			"source": "Study Maps"
		}
	],
	"isomeria": [
		{
			"title": "Mapa conceitual de isomeria",
			"url": "https://jesusrenao.blogspot.com/search/label/mapa%20conceitual",
			"source": "Professor Renan Jesus"
		},
		{
			"title": "Mapas de isomeria plana",
			"url": "https://mentalmapsbrasil.com.br/quimica/isomeria-mapas-mentais-quimica/",
			"source": "Mental Maps Brasil"
		}
	],
	"geometrica": [
		{
			"title": "Mapas de isomeria espacial",
			"url": "https://mentalmapsbrasil.com.br/quimica/isomeria-mapas-mentais-quimica/",
			"source": "Mental Maps Brasil"
		},
		{
			"title": "Mapa de isomeria geométrica",
			"url": "https://www.goconqr.com/mapamental/32890862/isomeria-geometrica",
			"source": "Andre Oliveira — GoConqr"
		}
	],
	"quiralidade": [
		{
			"title": "Mapas de isomeria óptica e carbono quiral",
			"url": "https://studymaps.com.br/isomeria/",
			"source": "Study Maps"
		},
		{
			"title": "Mapa conceitual de isomeria",
			"url": "https://jesusrenao.blogspot.com/search/label/mapa%20conceitual",
			"source": "Professor Renan Jesus"
		}
	]
}
