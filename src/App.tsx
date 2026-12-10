import { useEffect, useRef, useState } from "react"
import { lessons, type Lesson } from "./data/lessons"
import { questions, type Difficulty, type Question } from "./data/questions"
import "./index.css"

type Theme = "system" | "light" | "dark"
type Mode = Difficulty | "misto"
const labels: Record<Mode, string> = { facil: "Fácil", medio: "Médio", dificil: "Difícil", misto: "Misto" }
function readSetting<T>(key: string, fallback: T): T {
	try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback } catch { return fallback }
}
function saveSetting(key: string, value: unknown) {
	try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* armazenamento indisponível */ }
}
function shuffle<T>(items: readonly T[]): T[] {
	const result = [...items]
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[result[i], result[j]] = [result[j], result[i]]
	}
	return result
}
function currentRoute() { return window.location.hash.slice(1) || "inicio" }

function Molecule({ kind }: { kind: string }) {
	const color = "currentColor"
	if (kind === "quiralidade") return <svg viewBox="0 0 320 190" role="img" aria-label="Carbono central ligado a quatro grupos diferentes: H, OH, CH₃ e COOH.">
		<g stroke={color} strokeWidth="2.5" fill="none"><path d="M160 95L83 35 M160 95L237 35"/><path d="M160 95L80 155" strokeDasharray="4 5"/><path d="M160 95L246 145L232 158Z" fill="currentColor"/></g>
		<g fill="currentColor" fontSize="19" textAnchor="middle"><text x="66" y="29">H</text><text x="251" y="29">OH</text><text x="63" y="174">CH₃</text><text x="257" y="176">COOH</text></g>
		<circle cx="160" cy="95" r="23" fill="var(--accent)"/><text x="160" y="102" fill="var(--on-accent)" textAnchor="middle" fontSize="20" fontWeight="bold">C*</text>
	</svg>
	if (kind === "geometrica") return <svg viewBox="0 0 360 195" role="img" aria-label="Cis-but-2-eno: metilas acima da dupla; trans-but-2-eno: metilas em lados opostos.">
		{[0, 180].map((offset, i) => <g key={offset} transform={`translate(${offset} 0)`} stroke="currentColor" fill="none" strokeWidth="2">
			<path d="M70 90H110 M70 98H110 M65 88L35 54 M65 102L35 137 M115 88L145 54 M115 102L145 137"/>
			<g fill="currentColor" stroke="none" fontSize="13" textAnchor="middle"><text x="25" y="47">CH₃</text><text x="25" y="153">H</text><text x="155" y="47">{i ? "H" : "CH₃"}</text><text x="155" y="153">{i ? "CH₃" : "H"}</text><text x="60" y="99">C</text><text x="120" y="99">C</text><text x="90" y="183" fontWeight="bold">{i ? "trans" : "cis"}</text></g>
		</g>)}
	</svg>
	if (kind === "cadeias") return <svg viewBox="0 0 340 190" role="img" aria-label="Exemplos de cadeia aberta em zigue-zague, ramificada e fechada em hexágono.">
		<g stroke={color} fill="none" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 75L45 49L74 75L103 49"/><path d="M127 75L156 49L185 75L214 49M156 49V16"/><path d="M275 32L307 50V87L275 105L243 87V50Z"/></g>
		<g fill="currentColor" fontSize="13" textAnchor="middle"><text x="60" y="141">Aberta</text><text x="170" y="141">Ramificada</text><text x="275" y="141">Fechada</text><text x="170" y="170" fontSize="11">Cada vértice representa um carbono.</text></g>
	</svg>
	if (kind === "funcoes") return <svg viewBox="0 0 340 170" role="img" aria-label="Etanol, propanona e ácido acético, com seus grupos funcionais destacados.">
		{[["CH₃–CH₂–","OH","Álcool"],["CH₃–","CO","–CH₃ · Cetona"],["CH₃–","COOH","Ácido carboxílico"]].map(([a,b,c],i)=><g key={a+b} transform={`translate(0 ${i*53})`}><text x="10" y="31" fill="currentColor" fontSize="16">{a}</text><rect x={i===0?101:58} y="12" width={i===2?61:42} height="27" rx="7" fill="var(--accent-soft)"/><text x={i===0?109:64} y="31" fill="currentColor" fontWeight="bold" fontSize="16">{b}</text><text x={i===0?150:i===2?128:106} y="31" fill="currentColor" fontSize="13">{c}</text></g>)}
	</svg>
	if (kind === "isomeria") return <svg viewBox="0 0 340 160" role="img" aria-label="Fórmula C₂H₆O se divide em etanol e metoximetano, isômeros de função.">
		<g fill="none" stroke="currentColor" strokeWidth="2"><path d="M170 45V70H85V95 M170 70H255V95"/></g><rect x="120" y="12" width="100" height="36" rx="9" fill="var(--accent)"/><text x="170" y="35" fill="var(--on-accent)" textAnchor="middle" fontSize="18">C₂H₆O</text><g fill="currentColor" fontSize="15" textAnchor="middle"><text x="85" y="115">CH₃–CH₂–OH</text><text x="255" y="115">CH₃–O–CH₃</text><text x="85" y="140">Etanol</text><text x="255" y="140">Metoximetano</text></g>
	</svg>
	if (kind === "hidrocarbonetos") return <svg viewBox="0 0 320 170" role="img" aria-label="Etano com ligação simples, eteno com dupla e etino com tripla.">
		{[["H₃C","CH₃","Etano",1],["H₂C","CH₂","Eteno",2],["HC","CH","Etino",3]].map(([a,b,name,n],i)=><g key={String(name)} transform={`translate(0 ${i*54})`}><g fill="currentColor" fontSize="17"><text x="20" y="32">{a}</text><text x="112" y="32">{b}</text><text x="200" y="32">{name}</text></g>{Array.from({length:Number(n)},(_,j)=><path key={j} d={`M59 ${27+(j-(Number(n)-1)/2)*6}H105`} stroke="currentColor" strokeWidth="2.5"/>)}</g>)}
	</svg>
	return <svg viewBox="0 0 320 180" role="img" aria-label="Metano: carbono central com quatro ligações simples a hidrogênios.">
		<g stroke={color} strokeWidth="3"><path d="M160 90L160 27M160 90L160 153M160 90L80 90M160 90L240 90"/></g><circle cx="160" cy="90" r="25" fill="var(--accent)"/><text x="160" y="97" textAnchor="middle" fill="var(--on-accent)" fontSize="22">C</text>
		{[[160,22],[160,158],[75,90],[245,90]].map(([x,y])=><g key={x+":"+y}><circle cx={x} cy={y} r="17" fill="var(--surface)" stroke="currentColor"/><text x={x} y={y+6} fontSize="16" textAnchor="middle" fill="currentColor">H</text></g>)}
	</svg>
}
function Video({ id }: { id: string }) {
	const [playing, setPlaying] = useState(false)
	const [failed, setFailed] = useState(false)
	return <section className="panel video"><p className="eyebrow">APRENDA TAMBÉM EM VÍDEO</p><h2>Videoaula complementar</h2><p>Carregue o player do YouTube apenas quando desejar assistir.</p>
		{playing ? <iframe title="Videoaula de química orgânica" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /> : <button className="video-thumb" onClick={()=>setPlaying(true)} aria-label="Reproduzir videoaula do YouTube">{!failed && <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} loading="lazy" alt="" onError={()=>setFailed(true)} />}<span className="play-circle" aria-hidden="true">▶</span><span className="video-caption">Assistir à videoaula</span></button>}
		<a className="text-link" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer">Assistir no YouTube ↗</a>
	</section>
}
function FunctionalSketch({ name, formula }: {name:string; formula:string}) {
	const carbonyl = ["Aldeído","Cetona","Ácido carboxílico","Éster","Amida"].includes(name)
	const end:Record<string,string> = {"Aldeído":"H","Cetona":"R′","Ácido carboxílico":"OH","Éster":"O–R′","Amida":"NH₂"}
	if(carbonyl) return <svg viewBox="0 0 180 77" role="img" aria-label={formula}><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M35 52H75 M101 52H137 M86 39V23 M93 39V23"/></g><g fill="currentColor" fontSize="17" textAnchor="middle"><text x="23" y="58">R</text><text x="89" y="58">C</text></g><g fill="var(--diagram-ink)" fontSize="17" fontWeight="700" textAnchor="middle"><text x="89" y="19">O</text><text x="153" y="58">{end[name]}</text></g></svg>
	if(name==="Fenol") return <svg viewBox="0 0 180 77" role="img" aria-label="Anel aromático ligado a OH"><g stroke="currentColor" strokeWidth="2" fill="none"><path d="M50 8L78 23V54L50 69L22 54V23Z M78 23L117 10"/><circle cx="50" cy="38" r="18"/></g><text x="119" y="17" fill="var(--diagram-ink)" fontWeight="700" fontSize="17">OH</text></svg>
	return <div className="map-formula">{formula}</div>
}
function MindMap({lesson}:{lesson:Lesson}) {
	return <section className="panel infographic"><p className="eyebrow">REVISÃO VISUAL</p><h2>Mapa mental</h2><p className="muted">Conecte as ideias principais e compare estruturas e exemplos.</p><div className={`mind-board ${lesson.id==="funcoes"?"functions-board":""}`}>
		<div className="mind-hub"><span>MÓDULO {lesson.number}</span><strong>{lesson.title}</strong><Molecule kind={lesson.id}/></div>
		{lesson.nodes.map((n,i)=><article key={n.title} className={`mind-node tone-${i%4}`}><h3>{n.title}</h3>{lesson.id==="funcoes"?<FunctionalSketch name={n.title} formula={n.formula}/>:<div className="map-formula">{n.formula}</div>}<p className="map-example">{n.example}</p><p>{n.detail}</p></article>)}
	</div><p className="diagram-note">Esquemas originais · R representa um grupo carbônico quando utilizado.</p></section>
}
function MiniQuiz({lesson}:{lesson:Lesson}) {
	const [round,setRound]=useState(()=>questions.filter(q=>(lesson.miniIds as readonly number[]).includes(q.id)).map(q=>({...q,options:shuffle(q.options)})))
	const [answers,setAnswers]=useState<Record<number,string>>({})
	const score=round.filter(q=>answers[q.id]===q.correct).length
	const total=Object.keys(answers).length
	return <section className="panel mini-quiz"><p className="eyebrow">TESTE DE FIXAÇÃO</p><h2>Mini quiz da aula</h2><p>Responda às {round.length} questões para verificar o que aprendeu.</p><div className="mini-progress" role="status">{total} de {round.length} respondidas · {score} acertos</div>
	{round.map((q,i)=><article key={q.id} className="mini-question"><h3>{i+1}. {q.prompt}</h3><div className="options">{q.options.map((option,j)=><button key={option} className={`option ${answers[q.id]&&option===q.correct?"right":""} ${answers[q.id]===option&&option!==q.correct?"wrong":""}`} disabled={!!answers[q.id]} onClick={()=>setAnswers(a=>({...a,[q.id]:option}))}><span className="letter">{String.fromCharCode(65+j)}</span><span>{option}</span>{answers[q.id]&&option===q.correct&&<span aria-label="Correta">✓</span>}{answers[q.id]===option&&option!==q.correct&&<span aria-label="Incorreta">✕</span>}</button>)}</div>{answers[q.id]&&<p className="feedback" role="status"><strong>{answers[q.id]===q.correct?"Correta! ":"Incorreta. "}</strong>{q.explanation}</p>}</article>)}
	{total===round.length&&<div className="feedback" role="status"><strong>Resultado: {score}/{round.length}</strong><p>Nota: {(score/round.length*10).toFixed(1).replace(".",",")}/10</p></div>}
	<button className="btn secondary" onClick={()=>{setAnswers({});setRound(r=>shuffle(r).map(q=>({...q,options:shuffle(q.options)})))}}>Refazer mini quiz</button></section>
}
function LessonPage({ lesson, completed, mark }: { lesson: Lesson; completed: boolean; mark: () => void }) {
	const index = lessons.findIndex(l=>l.id===lesson.id)
	return <div className="lesson-layout">
		<aside className="lesson-sidebar"><a className="text-link" href="#aulas">← Todas as aulas</a><p className="eyebrow">TRILHA DE APRENDIZAGEM</p><nav aria-label="Módulos">{lessons.map(l=><a key={l.id} href={`#aula/${l.id}`} aria-current={l.id===lesson.id?"page":undefined}><span>{l.number}</span>{l.title}</a>)}</nav></aside>
		<article className="lesson-content">
			<div className="lesson-head"><p className="eyebrow">MÓDULO {lesson.number} / {lessons.length}</p><h1>{lesson.title}</h1><p className="lead">{lesson.description}</p></div>
			<figure className="panel illustration"><Molecule kind={lesson.id}/><figcaption>Representação esquemática · {lesson.concept}</figcaption></figure>
			{lesson.sections.map((s,i)=><section className="lesson-section" key={s.heading}><h2><span className="section-no">{String(i+1).padStart(2,"0")}</span> {s.heading}</h2><p>{s.body}</p><p className="section-detail">{s.detail}</p>{s.formula && <div className="formula">{s.formula}</div>}<div className="worked-example"><strong>Exemplo e interpretação</strong><p>{s.worked}</p></div></section>)}
			<MindMap lesson={lesson}/>
			<section className="panel"><p className="eyebrow">EXEMPLO RESOLVIDO</p><h2>Aplicando o conhecimento</h2><p>{lesson.example}</p></section>
			<section className="panel daily"><p className="eyebrow">QUÍMICA NO COTIDIANO</p><p>{lesson.daily}</p></section>
			{lesson.video && <Video key={lesson.video} id={lesson.video}/>}
			<p className="source">Leitura complementar: <a href={lesson.source} target="_blank" rel="noreferrer">Brasil Escola ↗</a></p>
			<MiniQuiz key={lesson.id} lesson={lesson}/><div className="lesson-actions"><button className="btn secondary" onClick={mark}>{completed?"✓ Aula concluída":"Marcar como concluída"}</button><a className="btn primary" href={index<lessons.length-1?`#aula/${lessons[index+1].id}`:"#quiz"}>{index<lessons.length-1?"Próxima aula →":"Testar conhecimento →"}</a></div>
		</article>
	</div>
}
function Quiz() {
	const [mode,setMode]=useState<Mode>("misto")
	const [round,setRound]=useState<Question[]>([])
	const [answers,setAnswers]=useState<Record<number,string>>({})
	const [index,setIndex]=useState(0)
	const [done,setDone]=useState(false)
	const [previous,setPrevious]=useState<number[]>([])
	const titleRef=useRef<HTMLHeadingElement>(null)
	function start() {
		const pick=(level:Difficulty,n:number)=>{const pool=questions.filter(q=>q.level===level);return [...shuffle(pool.filter(q=>!previous.includes(q.id))),...shuffle(pool.filter(q=>previous.includes(q.id)))].slice(0,n)}
		const selected=mode==="misto"?shuffle([...pick("facil",4),...pick("medio",3),...pick("dificil",3)]):pick(mode,10)
		setRound(selected.map(q=>({...q,options:shuffle(q.options)})));setPrevious(selected.map(q=>q.id));setAnswers({});setIndex(0);setDone(false)
		requestAnimationFrame(()=>titleRef.current?.focus())
	}
	const q=round[index]
	const score=round.filter(item=>answers[item.id]===item.correct).length
	const selected=q?answers[q.id]:undefined
	return <section className="quiz-wrap">
		<p className="eyebrow">PRÁTICA INTERATIVA</p>
		{!q ? <><h1>Teste seus conhecimentos.</h1><p className="lead">Escolha a dificuldade e responda a 10 questões. Receba uma nota de 0 a 10 e explicações para cada resposta.</p><div className="panel quiz-settings"><h2>Escolha a dificuldade</h2><div className="difficulty-grid">{(["facil","medio","dificil","misto"] as Mode[]).map(m=><button key={m} className={`difficulty ${mode===m?"selected":""}`} aria-pressed={mode===m} onClick={()=>setMode(m)}><strong>{labels[m]}</strong><span>{{facil:"Conceitos básicos",medio:"Interpretação",dificil:"Raciocínio e análise",misto:"Todos os níveis"}[m]}</span></button>)}</div><button className="btn primary" onClick={start}>Iniciar quiz →</button><p className="muted">45 questões disponíveis · sem limite de tempo · sem cadastro</p></div></> : done ? <><h1 ref={titleRef} tabIndex={-1}>Resultado do quiz</h1><div className="panel result"><p className="eyebrow">SUA NOTA</p><div className="score">{score}<span>/10</span></div><p>{score===10?"Excelente! Você acertou todas.":score>=7?"Bom desempenho! Revise as respostas para consolidar o conteúdo.":"Continue praticando. As explicações abaixo ajudam a revisar o conteúdo."}</p><div className="button-row"><button className="btn primary" onClick={start}>Novo quiz</button><button className="btn secondary" onClick={()=>{setRound([]);setDone(false)}}>Alterar dificuldade</button><a href="#aulas" className="btn secondary">Revisar aulas</a></div></div><h2>Revisão das respostas</h2>{round.map((item,i)=><section className="panel review" key={item.id}><p className={answers[item.id]===item.correct?"correct-text":"wrong-text"}>{answers[item.id]===item.correct?"✓ Correta":"✕ Incorreta"} · {i+1} · {labels[item.level]}</p><h3>{item.prompt}</h3><p>Sua resposta: {answers[item.id]}</p><p><strong>Resposta correta:</strong> {item.correct}</p><p className="muted">{item.explanation}</p></section>)}</> : <><div className="quiz-status"><span>Questão {index+1} de {round.length}</span><span>{labels[q.level]}</span></div><progress value={index+1} max={round.length} aria-label="Progresso do quiz"/><div className="panel question"><h1 ref={titleRef} tabIndex={-1}>{q.prompt}</h1><div className="options">{q.options.map((option,i)=><button key={option} className={`option ${selected && option===q.correct?"right":""} ${selected===option && option!==q.correct?"wrong":""}`} disabled={!!selected} onClick={()=>setAnswers(a=>({...a,[q.id]:option}))}><span className="letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{selected && option===q.correct && <span aria-label="Resposta correta">✓</span>}{selected===option && option!==q.correct && <span aria-label="Resposta incorreta">✕</span>}</button>)}</div>{selected && <div className="feedback" role="status"><strong>{selected===q.correct?"Resposta correta!":"Resposta incorreta."}</strong><p>{q.explanation}</p></div>}<button className="btn primary" disabled={!selected} onClick={()=>{if(index===round.length-1)setDone(true);else setIndex(i=>i+1);requestAnimationFrame(()=>titleRef.current?.focus())}}>{index===round.length-1?"Ver resultado":"Próxima questão →"}</button></div><button className="text-link quit" onClick={()=>{setRound([]);setDone(false)}}>Voltar à seleção de dificuldade</button></>}
	</section>
}
function App() {
	const [route,setRoute]=useState(currentRoute)
	const [theme,setTheme]=useState<Theme>(()=>{const t=readSetting<Theme>("qo-theme","system");return ["light","dark","system"].includes(t)?t:"system"})
	const [completed,setCompleted]=useState<string[]>(()=>{const value=readSetting<unknown>("qo-completed",[]);return Array.isArray(value)?value.filter((v):v is string=>typeof v==="string"):[]})
	const mainRef=useRef<HTMLElement>(null)
	useEffect(()=>{function handle(){setRoute(currentRoute());window.scrollTo(0,0);requestAnimationFrame(()=>mainRef.current?.focus())}window.addEventListener("hashchange",handle);return()=>window.removeEventListener("hashchange",handle)},[])
	useEffect(()=>{const mq=window.matchMedia("(prefers-color-scheme: dark)");function apply(){document.documentElement.dataset.theme=theme==="system"?(mq.matches?"dark":"light"):theme}apply();mq.addEventListener("change",apply);saveSetting("qo-theme",theme);return()=>mq.removeEventListener("change",apply)},[theme])
	const lesson=lessons.find(l=>route===`aula/${l.id}`)
	useEffect(()=>{document.title=(lesson?.title || (route==="quiz"?"Quiz":route==="aulas"?"Aulas":"Aprenda química orgânica"))+" · Orgânica"},[route,lesson])
	const mark=(id:string)=>setCompleted(prev=>{const next=prev.includes(id)?prev.filter(x=>x!==id):[...prev,id];saveSetting("qo-completed",next);return next})
	const cards=<div className="lesson-grid">{lessons.map(l=><a className="lesson-card" key={l.id} href={`#aula/${l.id}`}><div className="card-top"><span className="module-no">{l.number}</span>{completed.includes(l.id)&&<span className="correct-text">✓ Concluída</span>}</div><h3>{l.title}</h3><p>{l.description}</p><span className="card-link">Estudar módulo →</span></a>)}</div>
	return <><a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();mainRef.current?.focus()}}>Pular para conteúdo</a><header className="header"><div className="header-inner"><a className="brand" href="#inicio"><span className="logo" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M20 4L34 12V28L20 36L6 28V12Z M20 4V13 M34 28L26 23 M6 28L14 23" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><circle cx="20" cy="20" r="4" fill="currentColor"/></svg></span><span>orgânica<span className="brand-dot">.</span><small>QUÍMICA • 3º ANO</small></span></a><nav className="main-nav" aria-label="Navegação principal">{[["inicio","Início"],["aulas","Aulas"],["quiz","Quiz"]].map(([id,label])=><a key={id} href={"#"+id} aria-current={route===id||(id==="aulas"&&lesson)?"page":undefined}>{label}</a>)}</nav><label className="theme-select"><span className="sr-only">Tema de aparência</span><select value={theme} onChange={e=>setTheme(e.target.value as Theme)}><option value="system">Sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label></div></header>
		<main id="main-content" ref={mainRef} tabIndex={-1} className="container">
			{lesson?<LessonPage key={lesson.id} lesson={lesson} completed={completed.includes(lesson.id)} mark={()=>mark(lesson.id)}/>:route==="quiz"?<Quiz/>:route==="aulas"?<><div className="page-head"><p className="eyebrow">SEU MATERIAL DE ESTUDO</p><h1>Trilha de aprendizagem</h1><p className="lead">Do átomo de carbono à quiralidade, avance no seu ritmo.</p><div className="progress-label"><span>{lessons.filter(l=>completed.includes(l.id)).length} de {lessons.length} módulos concluídos</span></div><progress max={lessons.length} value={lessons.filter(l=>completed.includes(l.id)).length} aria-label="Progresso das aulas"/></div>{cards}</>:<><section className="hero"><div><p className="eyebrow">CIÊNCIA NO COTIDIANO · ENSINO MÉDIO</p><h1>Química orgânica,<br/><em>sem complicação.</em></h1><p>Entenda as moléculas que fazem parte da sua vida. Aprenda com explicações, esquemas e exercícios — do básico ao carbono quiral.</p><div className="button-row"><a className="btn primary" href="#aula/introducao">Começar a estudar →</a><a className="btn secondary" href="#quiz">Fazer um quiz</a></div></div><div className="hero-art"><Molecule kind="quiralidade"/><span>ESTRUTURA · LIGAÇÕES · QUÍMICA</span></div></section><div className="stats"><div><strong>07</strong><span>Módulos de estudo</span></div><div><strong>45</strong><span>Questões comentadas</span></div><div><strong>03</strong><span>Níveis de dificuldade</span></div></div><section className="section-heading"><div><p className="eyebrow">APRENDA PASSO A PASSO</p><h2>O que você vai estudar</h2></div><a className="text-link" href="#aulas">Ver todas as aulas →</a></section>{cards}<section className="quiz-banner"><div><p className="eyebrow">COLOQUE EM PRÁTICA</p><h2>Pronto para testar o que aprendeu?</h2><p>Questões diferentes a cada tentativa e feedback imediato.</p></div><a className="btn primary" href="#quiz">Iniciar quiz →</a></section></>}
		</main><footer className="footer"><div><strong>orgânica.</strong><p>Material de apoio • 3º ano do ensino médio</p></div><p>Projeto escolar · Sem cadastro ou coleta de dados pelo site</p></footer></>
}
export default App
