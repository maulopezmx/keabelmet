"use client"

import { useEffect, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"

/**
 * Ventanita que aparece después de pagar Espíritu Santo, ballena gris, Sardine
 * Run o Safari La Ventana: pide alimentación, alergias, limitaciones, edad y
 * tallas de neopreno y aletas de cada participante. Se verifica el pago con el
 * client secret y los datos llegan al panel de reservas.
 */

type Diet = "" | "todo" | "sin-pescado" | "pescetariano" | "vegetariano" | "vegano"
type ShoeSystem = "mx" | "us" | "eu"
interface Row { name: string; age: string; sex: string; diet: Diet; allergies: string; limitation: string; wetsuit: string; heightCm: string; heightFt: string; heightIn: string; fin: string }

interface Copy {
	title: string
	intro: string
	person: string
	name: string
	namePh: string
	age: string
	diet: string
	diets: Record<Exclude<Diet, "">, string>
	choose: string
	allergies: string
	allergiesPh: string
	limitation: string
	limitationPh: string
	sex: string
	sexes: { mujer: string; hombre: string }
	wetsuit: string
	kids: string
	dontKnow: string
	fin: string
	finPh: string
	shoeSystem: string
	systems: Record<ShoeSystem, string>
	systemOpts: Record<ShoeSystem, string>
	height: string
	heightHint: string
	ft: string
	inch: string
	missingText: string
	waButton: string
	waMsg: string
	comments: string
	commentsPh: string
	add: string
	remove: string
	save: string
	saving: string
	later: string
	doneTitle: string
	doneText: string
	close: string
	errEmpty: string
	errGeneric: string
}

const COPY: Record<string, Copy> = {
	es: {
		title: "Cuéntanos de tu grupo",
		intro: "Para preparar la comida y tener listo el equipo de cada quien, llena estos datos. Toma un minuto.",
		person: "Participante",
		name: "Nombre",
		namePh: "Opcional",
		age: "Edad",
		diet: "Alimentación",
		diets: { todo: "Come de todo", "sin-pescado": "No come pescado ni mariscos", pescetariano: "No come carne, sí pescado", vegetariano: "Vegetariano", vegano: "Vegano" },
		choose: "Elige…",
		allergies: "Alergias",
		allergiesPh: "Ninguna, o cuáles",
		limitation: "Limitación física importante",
		limitationPh: "Ninguna, o cuéntanos (lesión, movilidad, no sabe nadar…)",
		sex: "Mujer u hombre (corte del neopreno)",
		sexes: { mujer: "Mujer", hombre: "Hombre" },
		wetsuit: "Talla de neopreno",
		kids: "Infantil",
		dontKnow: "No sé",
		fin: "Talla de aletas (calzado)",
		finPh: "Ej. 26",
		shoeSystem: "Medidas en",
		systems: { mx: "México", us: "EE. UU.", eu: "Europa" },
		systemOpts: {"mx":"México (cm)","us":"EE. UU. (pies y pulgadas)","eu":"Europa (cm)"},
		height: "Estatura",
		heightHint: "¿No sabes la talla de alguien? Déjala en blanco y mándanosla por WhatsApp cuando la sepas. Si no sabes la de neopreno, con la estatura nos basta.",
		ft: "pies",
		inch: "pulg.",
		missingText: "Faltan tallas de {n} persona(s). Cuando las sepas, mándanoslas por WhatsApp con tu referencia {ref}.",
		waButton: "Mandar tallas por WhatsApp",
		waMsg: "Hola, les mando las tallas de mi grupo (ref. {ref}):\n",
		comments: "¿Algo más que debamos saber?",
		commentsPh: "Opcional",
		add: "+ Agregar participante",
		remove: "Quitar",
		save: "Enviar datos",
		saving: "Enviando…",
		later: "Ahora no",
		doneTitle: "¡Gracias!",
		doneText: "Ya tenemos los datos de tu grupo. Los tomaremos en cuenta para tu actividad.",
		close: "Cerrar",
		errEmpty: "Llena al menos la edad de cada participante.",
		errGeneric: "No pudimos enviar los datos. Intenta de nuevo o mándanoslos por WhatsApp.",
	},
	en: {
		title: "Tell us about your group",
		intro: "So we can prepare the food and have everyone's gear ready, please fill in these details. It takes a minute.",
		person: "Participant",
		name: "Name",
		namePh: "Optional",
		age: "Age",
		diet: "Diet",
		diets: { todo: "Eats everything", "sin-pescado": "No fish or seafood", pescetariano: "No meat, eats fish", vegetariano: "Vegetarian", vegano: "Vegan" },
		choose: "Choose…",
		allergies: "Allergies",
		allergiesPh: "None, or which ones",
		limitation: "Important physical limitation",
		limitationPh: "None, or tell us (injury, mobility, can't swim…)",
		sex: "Woman or man (wetsuit fit)",
		sexes: { mujer: "Woman", hombre: "Man" },
		wetsuit: "Wetsuit size",
		kids: "Kids",
		dontKnow: "Not sure",
		fin: "Fin size (shoe size)",
		finPh: "E.g. 9",
		shoeSystem: "Measurements in",
		systems: { mx: "Mexico", us: "US", eu: "Europe" },
		systemOpts: {"mx":"Mexico (cm)","us":"US (feet & inches)","eu":"Europe (cm)"},
		height: "Height",
		heightHint: "Don't know someone's size? Leave it blank and send it to us on WhatsApp when you know it. If you don't know the wetsuit size, height is enough.",
		ft: "ft",
		inch: "in",
		missingText: "Sizes are missing for {n} person(s). When you know them, send them to us on WhatsApp with your reference {ref}.",
		waButton: "Send sizes on WhatsApp",
		waMsg: "Hi, here are my group's sizes (ref. {ref}):\n",
		comments: "Anything else we should know?",
		commentsPh: "Optional",
		add: "+ Add participant",
		remove: "Remove",
		save: "Send details",
		saving: "Sending…",
		later: "Not now",
		doneTitle: "Thank you!",
		doneText: "We have your group's details and will take them into account for your activity.",
		close: "Close",
		errEmpty: "Please fill in at least each participant's age.",
		errGeneric: "We couldn't send your details. Try again or send them to us on WhatsApp.",
	},
	fr: {
		title: "Parlez-nous de votre groupe",
		intro: "Pour préparer le repas et avoir l'équipement de chacun prêt, remplissez ces informations. Cela prend une minute.",
		person: "Participant",
		name: "Nom",
		namePh: "Facultatif",
		age: "Âge",
		diet: "Alimentation",
		diets: { todo: "Mange de tout", "sin-pescado": "Pas de poisson ni fruits de mer", pescetariano: "Pas de viande, mange du poisson", vegetariano: "Végétarien", vegano: "Végan" },
		choose: "Choisir…",
		allergies: "Allergies",
		allergiesPh: "Aucune, ou lesquelles",
		limitation: "Limitation physique importante",
		limitationPh: "Aucune, ou expliquez (blessure, mobilité, ne sait pas nager…)",
		sex: "Femme ou homme (coupe de la combinaison)",
		sexes: { mujer: "Femme", hombre: "Homme" },
		wetsuit: "Taille de combinaison",
		kids: "Enfant",
		dontKnow: "Je ne sais pas",
		fin: "Taille de palmes (pointure)",
		finPh: "Ex. 42",
		shoeSystem: "Mesures en",
		systems: { mx: "Mexique", us: "États-Unis", eu: "Europe" },
		systemOpts: {"mx":"Mexique (cm)","us":"États-Unis (pieds et pouces)","eu":"Europe (cm)"},
		height: "Stature",
		heightHint: "Vous ne connaissez pas la taille de quelqu'un ? Laissez vide et envoyez-la-nous sur WhatsApp quand vous la saurez. Pour la combinaison, la stature suffit.",
		ft: "pi",
		inch: "po",
		missingText: "Il manque les tailles de {n} personne(s). Quand vous les aurez, envoyez-les-nous sur WhatsApp avec votre référence {ref}.",
		waButton: "Envoyer les tailles sur WhatsApp",
		waMsg: "Bonjour, voici les tailles de mon groupe (réf. {ref}) :\n",
		comments: "Autre chose à savoir ?",
		commentsPh: "Facultatif",
		add: "+ Ajouter un participant",
		remove: "Retirer",
		save: "Envoyer",
		saving: "Envoi…",
		later: "Plus tard",
		doneTitle: "Merci !",
		doneText: "Nous avons les informations de votre groupe et en tiendrons compte pour votre activité.",
		close: "Fermer",
		errEmpty: "Indiquez au moins l'âge de chaque participant.",
		errGeneric: "Nous n'avons pas pu envoyer vos informations. Réessayez ou envoyez-les-nous sur WhatsApp.",
	},
	de: {
		title: "Erzähl uns von deiner Gruppe",
		intro: "Damit wir das Essen vorbereiten und die Ausrüstung für alle bereithalten können, füll bitte diese Angaben aus. Dauert eine Minute.",
		person: "Teilnehmer",
		name: "Name",
		namePh: "Optional",
		age: "Alter",
		diet: "Ernährung",
		diets: { todo: "Isst alles", "sin-pescado": "Kein Fisch, keine Meeresfrüchte", pescetariano: "Kein Fleisch, isst Fisch", vegetariano: "Vegetarisch", vegano: "Vegan" },
		choose: "Auswählen…",
		allergies: "Allergien",
		allergiesPh: "Keine, oder welche",
		limitation: "Wichtige körperliche Einschränkung",
		limitationPh: "Keine, oder erzähl uns davon (Verletzung, Mobilität, kann nicht schwimmen…)",
		sex: "Frau oder Mann (Neoprenschnitt)",
		sexes: { mujer: "Frau", hombre: "Mann" },
		wetsuit: "Neoprengröße",
		kids: "Kinder",
		dontKnow: "Weiß nicht",
		fin: "Flossengröße (Schuhgröße)",
		finPh: "z. B. 42",
		shoeSystem: "Maße in",
		systems: { mx: "Mexiko", us: "USA", eu: "Europa" },
		systemOpts: {"mx":"Mexiko (cm)","us":"USA (Fuß und Zoll)","eu":"Europa (cm)"},
		height: "Körpergröße",
		heightHint: "Du kennst die Größe von jemandem nicht? Lass das Feld leer und schick sie uns später per WhatsApp. Für den Neoprenanzug reicht die Körpergröße.",
		ft: "ft",
		inch: "in",
		missingText: "Für {n} Person(en) fehlen noch Größen. Sobald du sie kennst, schick sie uns per WhatsApp mit deiner Referenz {ref}.",
		waButton: "Größen per WhatsApp senden",
		waMsg: "Hallo, hier sind die Größen meiner Gruppe (Ref. {ref}):\n",
		comments: "Sonst noch etwas, das wir wissen sollten?",
		commentsPh: "Optional",
		add: "+ Teilnehmer hinzufügen",
		remove: "Entfernen",
		save: "Angaben senden",
		saving: "Wird gesendet…",
		later: "Später",
		doneTitle: "Danke!",
		doneText: "Wir haben die Angaben deiner Gruppe und berücksichtigen sie für deine Aktivität.",
		close: "Schließen",
		errEmpty: "Gib bitte mindestens das Alter jedes Teilnehmers an.",
		errGeneric: "Wir konnten die Angaben nicht senden. Versuch es noch einmal oder schick sie uns per WhatsApp.",
	},
	it: {
		title: "Raccontaci del tuo gruppo",
		intro: "Per preparare il cibo e avere pronta l'attrezzatura di ognuno, compila questi dati. Ci vuole un minuto.",
		person: "Partecipante",
		name: "Nome",
		namePh: "Facoltativo",
		age: "Età",
		diet: "Alimentazione",
		diets: { todo: "Mangia di tutto", "sin-pescado": "Niente pesce né frutti di mare", pescetariano: "Niente carne, mangia pesce", vegetariano: "Vegetariano", vegano: "Vegano" },
		choose: "Scegli…",
		allergies: "Allergie",
		allergiesPh: "Nessuna, o quali",
		limitation: "Limitazione fisica importante",
		limitationPh: "Nessuna, o raccontacela (infortunio, mobilità, non sa nuotare…)",
		sex: "Donna o uomo (taglio della muta)",
		sexes: { mujer: "Donna", hombre: "Uomo" },
		wetsuit: "Taglia della muta",
		kids: "Bambini",
		dontKnow: "Non so",
		fin: "Misura delle pinne (scarpe)",
		finPh: "Es. 42",
		shoeSystem: "Misure in",
		systems: { mx: "Messico", us: "USA", eu: "Europa" },
		systemOpts: {"mx":"Messico (cm)","us":"USA (piedi e pollici)","eu":"Europa (cm)"},
		height: "Altezza",
		heightHint: "Non sai la taglia di qualcuno? Lascia vuoto e mandacela su WhatsApp quando la sai. Per la muta ci basta l'altezza.",
		ft: "ft",
		inch: "in",
		missingText: "Mancano le taglie di {n} persona/e. Quando le sai, mandacele su WhatsApp con il tuo riferimento {ref}.",
		waButton: "Manda le taglie su WhatsApp",
		waMsg: "Ciao, ecco le taglie del mio gruppo (rif. {ref}):\n",
		comments: "Altro che dovremmo sapere?",
		commentsPh: "Facoltativo",
		add: "+ Aggiungi partecipante",
		remove: "Rimuovi",
		save: "Invia i dati",
		saving: "Invio…",
		later: "Non ora",
		doneTitle: "Grazie!",
		doneText: "Abbiamo i dati del tuo gruppo e li terremo presenti per la tua attività.",
		close: "Chiudi",
		errEmpty: "Indica almeno l'età di ogni partecipante.",
		errGeneric: "Non siamo riusciti a inviare i dati. Riprova o mandaceli su WhatsApp.",
	},
	ca: {
		title: "Explica'ns del teu grup",
		intro: "Per preparar el menjar i tenir a punt l'equip de cadascú, omple aquestes dades. Només és un minut.",
		person: "Participant",
		name: "Nom",
		namePh: "Opcional",
		age: "Edat",
		diet: "Alimentació",
		diets: { todo: "Menja de tot", "sin-pescado": "No menja peix ni marisc", pescetariano: "No menja carn, sí peix", vegetariano: "Vegetarià", vegano: "Vegà" },
		choose: "Tria…",
		allergies: "Al·lèrgies",
		allergiesPh: "Cap, o quines",
		limitation: "Limitació física important",
		limitationPh: "Cap, o explica'ns-ho (lesió, mobilitat, no sap nedar…)",
		sex: "Dona o home (tall del neoprè)",
		sexes: { mujer: "Dona", hombre: "Home" },
		wetsuit: "Talla de neoprè",
		kids: "Infantil",
		dontKnow: "No ho sé",
		fin: "Talla d'aletes (calçat)",
		finPh: "Ex. 42",
		shoeSystem: "Mesures en",
		systems: { mx: "Mèxic", us: "EUA", eu: "Europa" },
		systemOpts: {"mx":"Mèxic (cm)","us":"EUA (peus i polzades)","eu":"Europa (cm)"},
		height: "Alçada",
		heightHint: "No saps la talla d'algú? Deixa-ho en blanc i envia-la'ns per WhatsApp quan la sàpigues. Per al neoprè, amb l'alçada n'hi ha prou.",
		ft: "peus",
		inch: "polz.",
		missingText: "Falten talles de {n} persona(es). Quan les sàpigues, envia-les'ns per WhatsApp amb la teva referència {ref}.",
		waButton: "Envia les talles per WhatsApp",
		waMsg: "Hola, us envio les talles del meu grup (ref. {ref}):\n",
		comments: "Alguna cosa més que hàgim de saber?",
		commentsPh: "Opcional",
		add: "+ Afegir participant",
		remove: "Treure",
		save: "Enviar dades",
		saving: "Enviant…",
		later: "Ara no",
		doneTitle: "Gràcies!",
		doneText: "Ja tenim les dades del teu grup i les tindrem en compte per a la teva activitat.",
		close: "Tancar",
		errEmpty: "Omple com a mínim l'edat de cada participant.",
		errGeneric: "No hem pogut enviar les dades. Torna-ho a provar o envia-les-nos per WhatsApp.",
	},
	zh: {
		title: "介绍一下你的团队",
		intro: "为了准备餐食并为每个人备好装备,请填写以下信息,只需一分钟。",
		person: "参与者",
		name: "姓名",
		namePh: "选填",
		age: "年龄",
		diet: "饮食",
		diets: { todo: "什么都吃", "sin-pescado": "不吃鱼和海鲜", pescetariano: "不吃肉,吃鱼", vegetariano: "素食", vegano: "纯素" },
		choose: "请选择…",
		allergies: "过敏",
		allergiesPh: "无,或请注明",
		limitation: "重要的身体限制",
		limitationPh: "无,或请说明(受伤、行动不便、不会游泳…)",
		sex: "女或男(潜水服版型)",
		sexes: { mujer: "女", hombre: "男" },
		wetsuit: "潜水服尺码",
		kids: "儿童",
		dontKnow: "不确定",
		fin: "脚蹼尺码(鞋码)",
		finPh: "例如 42",
		shoeSystem: "度量单位",
		systems: { mx: "墨西哥", us: "美国", eu: "欧洲" },
		systemOpts: {"mx":"墨西哥(厘米)","us":"美国(英尺和英寸)","eu":"欧洲(厘米)"},
		height: "身高",
		heightHint: "不知道某人的尺码?先留空,知道后通过 WhatsApp 发给我们。不清楚潜水服尺码的话,告诉我们身高就够了。",
		ft: "英尺",
		inch: "英寸",
		missingText: "还缺 {n} 人的尺码。知道后请通过 WhatsApp 发给我们,并附上参考号 {ref}。",
		waButton: "通过 WhatsApp 发送尺码",
		waMsg: "你好,这是我们团队的尺码(参考号 {ref}):\n",
		comments: "还有什么需要我们知道的吗?",
		commentsPh: "选填",
		add: "+ 添加参与者",
		remove: "移除",
		save: "提交信息",
		saving: "提交中…",
		later: "稍后",
		doneTitle: "谢谢!",
		doneText: "我们已收到你团队的信息,会在活动中予以考虑。",
		close: "关闭",
		errEmpty: "请至少填写每位参与者的年龄。",
		errGeneric: "信息未能提交。请重试或通过 WhatsApp 发给我们。",
	},
}

const WETSUITS = ["XS", "S", "M", "L", "XL", "XXL"]
/** En México las tallas se dicen CH, M, G, EG… */
const WETSUIT_ES: Record<string, string> = { XS: "ECH (XS)", S: "CH (S)", M: "M", L: "G (L)", XL: "EG (XL)", XXL: "2EG (XXL)" }

/** Estatura en cm a partir de lo que escribió (cm, o pies y pulgadas). */
function heightToCm(r: Row, system: ShoeSystem): number | null {
	if (system === "us") {
		const cm = Math.round(((Number(r.heightFt) || 0) * 12 + (Number(r.heightIn) || 0)) * 2.54)
		return cm >= 40 ? cm : null
	}
	const cm = Math.round(Number(r.heightCm))
	return Number.isFinite(cm) && cm >= 40 ? cm : null
}
const blank = (): Row => ({ name: "", age: "", sex: "", diet: "", allergies: "", limitation: "", wetsuit: "", heightCm: "", heightFt: "", heightIn: "", fin: "" })

export default function ParticipantInfoPrompt({ clientSecret, locale = "es" }: { clientSecret: string | null | undefined; locale?: string }) {
	const t = COPY[locale] ?? COPY.es
	const [open, setOpen] = useState(false)
	const [rows, setRows] = useState<Row[]>([blank()])
	const [system, setSystem] = useState<ShoeSystem>(locale === "es" ? "mx" : locale === "en" ? "us" : "eu")
	const [comments, setComments] = useState("")
	const [busy, setBusy] = useState(false)
	const [err, setErr] = useState<string | null>(null)
	const [done, setDone] = useState(false)
	const [missing, setMissing] = useState(0)
	const ref = clientSecret ? (/^(pi_[A-Za-z0-9]+)_secret_/.exec(clientSecret)?.[1] ?? "").slice(-8).toUpperCase() : ""

	useEffect(() => {
		if (!clientSecret) return
		let cancelled = false
		let seen = false
		try {
			seen = window.sessionStorage.getItem(`kb-info:${clientSecret.slice(0, 32)}`) === "1"
		} catch {
			/* sin sessionStorage */
		}
		if (seen) return
		// El webhook puede tardar unos segundos; no hace falta esperarlo: la elegibilidad sale del pago.
		fetch(`/api/participantes?cs=${encodeURIComponent(clientSecret)}`, { cache: "no-store" })
			.then((r) => r.json())
			.then((d: { eligible?: boolean; people?: number; submitted?: boolean }) => {
				if (cancelled || !d.eligible || d.submitted) return
				const n = Math.min(20, Math.max(1, Number(d.people) || 1))
				setRows(Array.from({ length: n }, blank))
				setOpen(true)
			})
			.catch(() => {})
		return () => {
			cancelled = true
		}
	}, [clientSecret])

	function close() {
		setOpen(false)
		try {
			if (clientSecret) window.sessionStorage.setItem(`kb-info:${clientSecret.slice(0, 32)}`, "1")
		} catch {
			/* sin sessionStorage */
		}
	}

	const setRow = (i: number, k: keyof Row, v: string) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, [k]: v } : r)))

	async function submit(e: FormEvent) {
		e.preventDefault()
		if (rows.some((r) => r.age.trim() === "")) return setErr(t.errEmpty)
		setErr(null)
		setBusy(true)
		try {
			const res = await fetch("/api/participantes", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					cs: clientSecret,
					locale,
					info: { participants: rows.map((r) => ({ name: r.name, age: r.age, sex: r.sex, diet: r.diet, allergies: r.allergies, limitation: r.limitation, wetsuit: r.wetsuit, heightCm: heightToCm(r, system), fin: r.fin, finSystem: system })), comments },
				}),
			})
			if (!res.ok) throw new Error("save")
			setMissing(rows.filter((r) => (!r.wetsuit && heightToCm(r, system) === null) || !r.fin.trim()).length)
			setDone(true)
			try {
				if (clientSecret) window.sessionStorage.setItem(`kb-info:${clientSecret.slice(0, 32)}`, "1")
			} catch {
				/* sin sessionStorage */
			}
		} catch {
			setErr(t.errGeneric)
		} finally {
			setBusy(false)
		}
	}

	if (!open || typeof document === "undefined") return null

	const modal = (
		<div className="checkout-overlay pinfo-overlay" onMouseDown={close}>
			<div className="checkout-modal pinfo-modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="pinfo-title">
				<button type="button" className="checkout-close" onClick={close} aria-label={t.close}>×</button>
				{done ? (
					<div className="checkout-result">
						<div className="checkout-result-ic">✓</div>
						<h4>{t.doneTitle}</h4>
						<p>{t.doneText}</p>
						{missing > 0 && ref ? (
							<>
								<p className="pinfo-missing">{t.missingText.replace("{n}", String(missing)).replace("{ref}", ref)}</p>
								<a className="btn btn-teal" href={`https://wa.me/526122347897?text=${encodeURIComponent(t.waMsg.replace("{ref}", ref))}`} target="_blank" rel="noopener noreferrer">{t.waButton}</a>
								<button type="button" className="pinfo-later" onClick={close}>{t.close}</button>
							</>
						) : (
							<button type="button" className="btn btn-teal" onClick={close}>{t.close}</button>
						)}
					</div>
				) : (
					<form className="pinfo-form" onSubmit={submit}>
						<h3 id="pinfo-title" className="pinfo-title">{t.title}</h3>
						<p className="pinfo-intro">{t.intro}</p>

						<label className="pinfo-field pinfo-system">
							<span>{t.shoeSystem}</span>
							<select value={system} onChange={(e) => setSystem(e.target.value as ShoeSystem)}>
								{(["mx", "us", "eu"] as const).map((s) => <option key={s} value={s}>{t.systemOpts[s]}</option>)}
							</select>
						</label>

						<p className="pinfo-hint">💡 {t.heightHint}</p>

						{rows.map((r, i) => (
							<fieldset key={i} className="pinfo-person">
								<legend>
									{t.person} {i + 1}
									{rows.length > 1 && (
										<button type="button" className="pinfo-remove" onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>{t.remove}</button>
									)}
								</legend>
								<div className="pinfo-grid">
									<label className="pinfo-field pinfo-wide">
										<span>{t.name}</span>
										<input value={r.name} placeholder={t.namePh} maxLength={80} onChange={(e) => setRow(i, "name", e.target.value)} />
									</label>
									<label className="pinfo-field">
										<span>{t.age} *</span>
										<input type="number" inputMode="numeric" min={0} max={110} required value={r.age} onChange={(e) => setRow(i, "age", e.target.value)} />
									</label>
									<label className="pinfo-field">
										<span>{t.diet}</span>
										<select value={r.diet} onChange={(e) => setRow(i, "diet", e.target.value)}>
											<option value="">{t.choose}</option>
											{(Object.keys(t.diets) as Exclude<Diet, "">[]).map((d) => <option key={d} value={d}>{t.diets[d]}</option>)}
										</select>
									</label>
									<label className="pinfo-field">
										<span>{t.sex}</span>
										<select value={r.sex} onChange={(e) => setRow(i, "sex", e.target.value)}>
											<option value="">{t.choose}</option>
											<option value="mujer">{t.sexes.mujer}</option>
											<option value="hombre">{t.sexes.hombre}</option>
										</select>
									</label>
									<label className="pinfo-field">
										<span>{t.wetsuit}</span>
										<select value={r.wetsuit} onChange={(e) => setRow(i, "wetsuit", e.target.value)}>
											<option value="">{t.dontKnow}</option>
											<option value="nino">{t.kids}</option>
											{WETSUITS.map((w) => <option key={w} value={w}>{locale === "es" ? WETSUIT_ES[w] : w}</option>)}
										</select>
									</label>
									<div className="pinfo-field">
										<span>{t.height}</span>
										{system === "us" ? (
											<div className="pinfo-ftin">
												<input type="number" inputMode="numeric" min={2} max={7} value={r.heightFt} aria-label={`${t.height} (${t.ft})`} onChange={(e) => setRow(i, "heightFt", e.target.value)} />
												<em>{t.ft}</em>
												<input type="number" inputMode="numeric" min={0} max={11} value={r.heightIn} aria-label={`${t.height} (${t.inch})`} onChange={(e) => setRow(i, "heightIn", e.target.value)} />
												<em>{t.inch}</em>
											</div>
										) : (
											<div className="pinfo-ftin">
												<input type="number" inputMode="numeric" min={40} max={230} value={r.heightCm} aria-label={`${t.height} (cm)`} onChange={(e) => setRow(i, "heightCm", e.target.value)} />
												<em>cm</em>
											</div>
										)}
									</div>
									<label className="pinfo-field">
										<span>{t.fin} · {t.systems[system]}</span>
										<input inputMode="decimal" value={r.fin} placeholder={t.finPh} maxLength={6} onChange={(e) => setRow(i, "fin", e.target.value)} />
									</label>
									<label className="pinfo-field pinfo-wide">
										<span>{t.allergies}</span>
										<input value={r.allergies} placeholder={t.allergiesPh} maxLength={300} onChange={(e) => setRow(i, "allergies", e.target.value)} />
									</label>
									<label className="pinfo-field pinfo-wide">
										<span>{t.limitation}</span>
										<input value={r.limitation} placeholder={t.limitationPh} maxLength={300} onChange={(e) => setRow(i, "limitation", e.target.value)} />
									</label>
								</div>
							</fieldset>
						))}

						{rows.length < 20 && (
							<button type="button" className="btn btn-ghost pinfo-add" onClick={() => setRows((rs) => [...rs, blank()])}>{t.add}</button>
						)}

						<label className="pinfo-field">
							<span>{t.comments}</span>
							<textarea rows={2} value={comments} placeholder={t.commentsPh} maxLength={600} onChange={(e) => setComments(e.target.value)} />
						</label>

						{err && <p className="checkout-error">⚠️ {err}</p>}
						<button type="submit" className="btn btn-teal checkout-submit" disabled={busy}>{busy ? t.saving : t.save}</button>
						<button type="button" className="pinfo-later" onClick={close}>{t.later}</button>
					</form>
				)}
			</div>
		</div>
	)

	return createPortal(modal, document.body)
}
