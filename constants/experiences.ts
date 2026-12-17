import { defaultLocale, type Locale } from "@/lib/i18n";

/**
 * SOURCE OF TRUTH — Spanish (`i18n.es`) is canonical.
 *
 * Translations (`i18n.en` / `i18n.fr` / `i18n.zh`) are FROZEN and not used at
 * runtime while `TRANSLATIONS_ENABLED = false`. Do not modify the non-`es`
 * blocks until the Spanish content has been fully verified. When ready,
 * re-translate from `es` and flip the flag.
 */
export const TRANSLATIONS_ENABLED = false;

export type ExperienceCategory = "safari" | "whale" | "diving" | "island";

export type ExperienceDifficulty = "easy" | "moderate" | "advanced";

export interface ExperienceI18n {
	title: string;
	description: string;
	durationLabel: string;
	capacityLabel: string;
	highlights: string[];
	badge: string;
}

export interface Experience {
	slug: string;
	href: string;
	category: ExperienceCategory;
	image: string;
	rating: number;
	reviews: number;
	fromMxn: number | null;
	days: number;
	difficulty: ExperienceDifficulty;
	capacity: { min: number; max: number };
	/** Order in "Aventuras Destacadas" home section. Undefined = not shown there. */
	featuredOrder?: number;
	i18n: Partial<Record<Locale, ExperienceI18n>> & { es: ExperienceI18n };
}

export const experiences: Experience[] = [
	{
		slug: "certificacion-open-water",
		href: "/experiencias/certificacion-open-water",
		category: "diving",
		image: "/scuba-diving-underwater-la-paz-sea-lions-swimming.jpg",
		rating: 5.0,
		reviews: 0,
		fromMxn: 10000,
		days: 2,
		difficulty: "moderate",
		capacity: { min: 1, max: 6 },
		i18n: {
			es: { title: "Certificación PADI Open Water", description: "Conviértete en buzo certificado en La Paz. eLearning + 2 inmersiones en playa y 2 en barco. Licencia internacional de por vida.", durationLabel: "eLearning + 4 inmersiones", capacityLabel: "Desde 1 persona", highlights: ["eLearning PADI incluido", "2 inmersiones en playa", "2 inmersiones en barco", "Licencia internacional"], badge: "Certificación · PADI" },
			en: { title: "PADI Open Water Certification", description: "Become a certified diver in La Paz. eLearning + 2 beach dives and 2 boat dives. Lifetime international license.", durationLabel: "eLearning + 4 dives", capacityLabel: "From 1 person", highlights: ["PADI eLearning included", "2 beach dives", "2 boat dives", "International license"], badge: "Certification · PADI" },
			fr: { title: "Certification PADI Open Water", description: "Devenez plongeur certifié à La Paz. eLearning + 2 plongées en plage et 2 en bateau. Licence internationale à vie.", durationLabel: "eLearning + 4 plongées", capacityLabel: "Dès 1 personne", highlights: ["eLearning PADI inclus", "2 plongées en plage", "2 plongées en bateau", "Licence internationale"], badge: "Certification · PADI" },
			zh: { title: "PADI 开放水域认证", description: "在拉巴斯成为持证潜水员。eLearning + 2次海滩潜水和2次船潜。终身国际执照。", durationLabel: "eLearning + 4次潜水", capacityLabel: "一人成行", highlights: ["含 PADI eLearning", "2次海滩潜水", "2次船潜", "国际执照"], badge: "认证 · PADI" },
			ca: { title: "Certificació PADI Open Water", description: "Converteix-te en submarinista certificat a La Paz. eLearning + 2 immersions a platja i 2 en vaixell. Llicència internacional de per vida.", durationLabel: "eLearning + 4 immersions", capacityLabel: "Des d'1 persona", highlights: ["eLearning PADI inclòs", "2 immersions a platja", "2 immersions en vaixell", "Llicència internacional"], badge: "Certificació · PADI" },
			de: { title: "PADI Open Water Tauchschein", description: "Werde in La Paz zertifizierter Taucher. eLearning + 2 Tauchgänge vom Strand und 2 vom Boot. Lebenslang gültiger internationaler Tauchschein.", durationLabel: "eLearning + 4 Tauchgänge", capacityLabel: "Ab 1 Person", highlights: ["PADI-eLearning inklusive","2 Tauchgänge vom Strand","2 Tauchgänge vom Boot","Internationaler Tauchschein"], badge: "Tauchschein · PADI" },
			it: { title: "Brevetto PADI Open Water", description: "Diventa subacqueo brevettato a La Paz. eLearning + 2 immersioni da riva e 2 dalla barca. Licenza internazionale valida a vita.", durationLabel: "eLearning + 4 immersioni", capacityLabel: "Da 1 persona", highlights: ["eLearning PADI incluso","2 immersioni da riva","2 immersioni dalla barca","Licenza internazionale"], badge: "Brevetto · PADI" },
		},
	},
	{
		slug: "safari-bahia-magdalena",
		href: "/experiencias/safari-bahia-magdalena",
		category: "safari",
		image: "/images/sardine-run/marlin-rayado-sardine-run.jpg",
		rating: 5.0,
		reviews: 187,
		fromMxn: 4500,
		days: 1,
		difficulty: "moderate",
		capacity: { min: 2, max: 6 },
		featuredOrder: 2,
		i18n: {
			es: {
				title: "Safari Bahía Magdalena",
				description:
					"Miles de sardinas, marlines cazando a máxima velocidad, ballenas alimentándose. Un fenómeno de solo dos meses al año.",
				durationLabel: "Día completo",
				capacityLabel: "2-6 personas",
				highlights: [
					"Corrida de sardinas",
					"Marlines",
					"Lobos marinos",
					"Lunch incluido",
				],
				badge: "Bahía Magdalena · Nov-Dic",
			},
			en: {
				title: "Safari Bahía Magdalena",
				description: "Sardine run, marlins and sea lions. Nov–Dec.",
				durationLabel: "Full day",
				capacityLabel: "2-6 people",
				highlights: ["Sardine run", "Marlins", "Sea lions", "Lunch included"],
				badge: "Bahía Magdalena",
			},
			fr: {
				title: "Safari Bahía Magdalena",
				description: "Course aux sardines, marlins et lions de mer. Nov–Déc.",
				durationLabel: "Journée complète",
				capacityLabel: "2-6 personnes",
				highlights: [
					"Course aux sardines",
					"Marlins",
					"Lions de mer",
					"Déjeuner inclus",
				],
				badge: "Bahía Magdalena",
			},
			zh: {
				title: "Safari Bahía Magdalena",
				description: "沙丁鱼群、马林鱼、海狮。11–12月。",
				durationLabel: "全天",
				capacityLabel: "2-6人",
				highlights: ["沙丁鱼群", "马林鱼", "海狮", "含午餐"],
				badge: "Bahía Magdalena",
			},
			ca: {
				title: "Safari Bahía Magdalena",
				description: "Milers de sardines, marlins caçant a màxima velocitat, balenes alimentant-se. Un fenomen de només dos mesos l'any.",
				durationLabel: "Dia complet",
				capacityLabel: "2-6 persones",
				highlights: ["Carrera de sardines", "Marlins", "Lleons marins", "Dinar inclòs"],
				badge: "Bahía Magdalena · Nov-Des",
			},
			de: { title: "Safari Bahía Magdalena", description: "Tausende Sardinen, Marline, die in voller Geschwindigkeit jagen, fressende Wale. Ein Naturschauspiel, das nur zwei Monate im Jahr dauert.", durationLabel: "Ganzer Tag", capacityLabel: "2–6 Personen", highlights: ["Sardine Run","Marline","Seelöwen","Transport ab La Paz inklusive"], badge: "Bahía Magdalena · Nov.–Dez." },
			it: { title: "Safari Bahía Magdalena", description: "Migliaia di sardine, marlin che cacciano a tutta velocità, balene che si nutrono. Un fenomeno che dura solo due mesi all'anno.", durationLabel: "Giornata intera", capacityLabel: "2-6 persone", highlights: ["Sardine Run","Marlin","Leoni marini","Trasporto da La Paz incluso"], badge: "Bahía Magdalena · nov-dic" },
		},
	},
	{
		slug: "safari-la-ventana",
		href: "/experiencias/safari-la-ventana",
		category: "safari",
		image: "/images/orca-safari.jpg",
		rating: 5.0,
		reviews: 243,
		fromMxn: 3000,
		days: 1,
		difficulty: "moderate",
		capacity: { min: 2, max: 8 },
		featuredOrder: 1,
		i18n: {
			es: {
				title: "Ocean Safari La Ventana",
				description:
					"Un safari sin guion. Navegamos guiados por biólogos marinos en busca de lo inesperado, a 40 minutos de La Paz.",
				durationLabel: "Medio día",
				capacityLabel: "2-8 personas",
				highlights: [
					"Móbulas",
					"Todo el año",
					"Guía experto",
					"Fotos y videos",
				],
				badge: "La Ventana · Isla Cerralvo",
			},
			en: {
				title: "Ocean Safari La Ventana",
				description: "A safari with no script: guided by marine biologists, we head out in search of the unexpected, 40 minutes from La Paz.",
				durationLabel: "Half day",
				capacityLabel: "2-8 people",
				highlights: [
					"Mobula rays",
					"Year-round",
					"Expert guide",
					"Photos & videos",
				],
				badge: "Sea of Cortez",
			},
			fr: {
				title: "Ocean Safari La Ventana",
				description: "Un safari sans scénario : guidés par des biologistes marins, nous partons à la recherche de l'inattendu, à 40 minutes de La Paz.",
				durationLabel: "Demi-journée",
				capacityLabel: "2-8 personnes",
				highlights: [
					"Mobulas",
					"Toute l'année",
					"Guide expert",
					"Photos & vidéos",
				],
				badge: "Mer de Cortés",
			},
			zh: {
				title: "Ocean Safari La Ventana",
				description: "一场没有剧本的海上之旅：由海洋生物学家带领，寻找意想不到的相遇，距拉巴斯40分钟。",
				durationLabel: "半天",
				capacityLabel: "2-8人",
				highlights: ["蝠鲼", "全年", "专业导游", "照片和视频"],
				badge: "科尔特斯海",
			},
			ca: {
				title: "Ocean Safari La Ventana",
				description: "Un safari sense guió. Naveguem guiats per biòlegs marins a la recerca de l'inesperat, a 40 minuts de La Paz.",
				durationLabel: "Mig dia",
				capacityLabel: "2-8 persones",
				highlights: ["Móbules", "Tot l'any", "Guia expert", "Fotos i vídeos"],
				badge: "La Ventana · Illa Cerralvo",
			},
			de: { title: "Ocean Safari La Ventana", description: "Eine Safari ohne Drehbuch. Mit Meeresbiologen als Guides fahren wir hinaus auf der Suche nach dem Unerwarteten, 40 Minuten von La Paz entfernt.", durationLabel: "Halber Tag", capacityLabel: "2–8 Personen", highlights: ["Mobula-Rochen","Ganzjährig","Erfahrener Guide","Fotos und Videos"], badge: "La Ventana · Insel Cerralvo" },
			it: { title: "Ocean Safari La Ventana", description: "Un safari senza copione. Con biologi marini come guide navighiamo alla ricerca dell'inaspettato, a 40 minuti da La Paz.", durationLabel: "Mezza giornata", capacityLabel: "2-8 persone", highlights: ["Mante mobula","Tutto l'anno","Guida esperta","Foto e video"], badge: "La Ventana · Isola Cerralvo" },
		},
	},
	{
		slug: "tour-ballena-gris",
		href: "/experiencias/tour-ballena-gris",
		category: "whale",
		image: "/ballena-gris-spyhop-drone.jpg",
		rating: 5.0,
		reviews: 98,
		fromMxn: 2800,
		days: 1,
		difficulty: "easy",
		capacity: { min: 2, max: 8 },
		i18n: {
			es: {
				title: "Ballena Gris · Puerto Chale",
				description:
					"Encuentro cercano con ballenas grises, madres y crías. Ene–Mar.",
				durationLabel: "Día completo",
				capacityLabel: "Hasta 8 personas",
				highlights: [
					"Madres y crías",
					"Ene–Mar",
					"Comunidad local",
					"Lunch",
				],
				badge: "Puerto Chale",
			},
			en: {
				title: "Gray Whale Tour in Puerto Chale",
				description: "Close encounter with gray whales, mothers and calves, in Puerto Chale. Jan–Mar.",
				durationLabel: "Full day",
				capacityLabel: "2-8 people",
				highlights: [
					"Puerto Chale",
					"Whale watching",
					"Local community",
					"Lunch",
				],
				badge: "Baja California Sur",
			},
			fr: {
				title: "Tour Baleine Grise à Puerto Chale",
				description:
					"Rencontre de près avec les baleines grises, mères et baleineaux, à Puerto Chale. Janv.–mars.",
				durationLabel: "Journée complète",
				capacityLabel: "2-8 personnes",
				highlights: [
					"Puerto Chale",
					"Observation",
					"Communauté locale",
					"Déjeuner",
				],
				badge: "Baja California Sur",
			},
			zh: {
				title: "Puerto Chale 灰鲸之旅",
				description: "在 Puerto Chale 近距离邂逅灰鲸母子。1–3月。",
				durationLabel: "全天",
				capacityLabel: "2-8人",
				highlights: ["Puerto Chale", "观鲸", "当地社区", "午餐"],
				badge: "Baja California Sur",
			},
			ca: {
				title: "Balena Grisa · Puerto Chale",
				description: "Trobada propera amb balenes grises, mares i cries. Gen–Març.",
				durationLabel: "Dia complet",
				capacityLabel: "Fins a 8 persones",
				highlights: ["Mares i cries", "Gen–Març", "Comunitat local", "Dinar"],
				badge: "Puerto Chale",
			},
			de: { title: "Grauwale · Puerto Chale", description: "Nahe Begegnung mit Grauwalen, Müttern und Kälbern. Jan.–März.", durationLabel: "Ganzer Tag", capacityLabel: "Bis zu 8 Personen", highlights: ["Mütter und Kälber","Jan.–März","Örtliche Gemeinschaft","Mittagessen"], badge: "Puerto Chale" },
			it: { title: "Balena grigia · Puerto Chale", description: "Incontro ravvicinato con le balene grigie, madri e piccoli. Gen–mar.", durationLabel: "Giornata intera", capacityLabel: "Fino a 8 persone", highlights: ["Madri e piccoli","Gen–mar","Comunità locale","Pranzo"], badge: "Puerto Chale" },
		},
	},
	{
		slug: "tiburon-ballena",
		href: "/experiencias/tiburon-ballena",
		category: "diving",
		image: "/tiburon-ballena-drone.jpg",
		rating: 5.0,
		reviews: 211,
		fromMxn: 2300,
		days: 1,
		difficulty: "easy",
		capacity: { min: 2, max: 8 },
		i18n: {
			es: {
				title: "Tiburón Ballena",
				description: "Nada con el pez más grande del mundo. Oct–Abr.",
				durationLabel: "Medio día",
				capacityLabel: "2-8 personas",
				highlights: [
					"Tiburón ballena",
					"Snorkel",
					"Oct–Abr",
					"Equipo incluido",
				],
				badge: "La Paz",
			},
			en: {
				title: "Whale Shark",
				description: "Swim with the largest fish in the world. Oct–Apr.",
				durationLabel: "Half day",
				capacityLabel: "2-8 people",
				highlights: ["Whale shark", "Snorkel", "Oct–Apr", "Gear included"],
				badge: "La Paz",
			},
			fr: {
				title: "Requin-baleine",
				description: "Nagez avec le plus grand poisson du monde. Oct–Avr.",
				durationLabel: "Demi-journée",
				capacityLabel: "2-8 personnes",
				highlights: [
					"Requin-baleine",
					"Snorkeling",
					"Oct–Avr",
					"Équipement inclus",
				],
				badge: "La Paz",
			},
			zh: {
				title: "鲸鲨",
				description: "与世界上最大的鱼类共游。10–4月。",
				durationLabel: "半天",
				capacityLabel: "2-8人",
				highlights: ["鲸鲨", "浮潜", "10–4月", "含装备"],
				badge: "La Paz",
			},
			ca: {
				title: "Tauró Balena",
				description: "Neda amb el peix més gran del món. Oct–Abr.",
				durationLabel: "Mig dia",
				capacityLabel: "2-8 persones",
				highlights: ["Tauró balena", "Snorkel", "Oct–Abr", "Equip inclòs"],
				badge: "La Paz",
			},
			de: { title: "Walhai", description: "Schwimm mit dem größten Fisch der Welt. Okt.–Apr.", durationLabel: "Halber Tag", capacityLabel: "2–8 Personen", highlights: ["Walhai","Schnorcheln","Okt.–Apr.","Ausrüstung inklusive"], badge: "La Paz" },
			it: { title: "Squalo balena", description: "Nuota con il pesce più grande del mondo. Ott–apr.", durationLabel: "Mezza giornata", capacityLabel: "2-8 persone", highlights: ["Squalo balena","Snorkeling","Ott–apr","Attrezzatura inclusa"], badge: "La Paz" },
		},
	},
	{
		slug: "tour-espiritu-santo",
		href: "/experiencias/tour-espiritu-santo",
		category: "island",
		image: "/lobo-marino-espiritu-hero.jpg",
		rating: 5.0,
		reviews: 312,
		fromMxn: 2200,
		days: 1,
		difficulty: "easy",
		capacity: { min: 2, max: 10 },
		featuredOrder: 4,
		i18n: {
			es: {
				title: "Tour Snorkel Isla Espíritu Santo",
				description:
					"Playas vírgenes, aguas cristalinas y una de las colonias de lobos marinos más grandes del Golfo de California.",
				durationLabel: "Día completo",
				capacityLabel: "2-10 personas",
				highlights: ["Lobos marinos", "Playas vírgenes", "Snorkel", "Picnic"],
				badge: "Isla Espíritu Santo · Patrimonio UNESCO",
			},
			en: {
				title: "Espíritu Santo Island",
				description: "Pristine beaches, crystal-clear water and one of the largest sea lion colonies in the Gulf of California.",
				durationLabel: "Full day",
				capacityLabel: "2-10 people",
				highlights: ["Sea lions", "Pristine beaches", "Snorkel", "Picnic"],
				badge: "UNESCO Biosphere Reserve",
			},
			fr: {
				title: "Île Espíritu Santo",
				description: "Plages vierges, eaux cristallines et l'une des plus grandes colonies de lions de mer du golfe de Californie.",
				durationLabel: "Journée complète",
				capacityLabel: "2-10 personnes",
				highlights: [
					"Lions de mer",
					"Plages vierges",
					"Snorkeling",
					"Pique-nique",
				],
				badge: "Réserve de Biosphère UNESCO",
			},
			zh: {
				title: "Espíritu Santo 岛",
				description: "原始海滩、清澈海水，以及加利福尼亚湾最大的海狮栖息地之一。",
				durationLabel: "全天",
				capacityLabel: "2-10人",
				highlights: ["海狮", "原始海滩", "浮潜", "野餐"],
				badge: "联合国教科文组织生物圈保护区",
			},
			ca: {
				title: "Tour Snorkel Illa Espíritu Santo",
				description: "Platges verges, aigües cristal·lines i una de les colònies de lleons marins més grans del Golf de Califòrnia.",
				durationLabel: "Dia complet",
				capacityLabel: "2-10 persones",
				highlights: ["Lleons marins", "Platges verges", "Snorkel", "Pícnic"],
				badge: "Illa Espíritu Santo · Patrimoni UNESCO",
			},
			de: { title: "Schnorcheltour Insel Espíritu Santo", description: "Unberührte Strände, kristallklares Wasser und eine der größten Seelöwenkolonien im Golf von Kalifornien.", durationLabel: "Ganzer Tag", capacityLabel: "2–10 Personen", highlights: ["Seelöwen","Unberührte Strände","Schnorcheln","Picknick"], badge: "Insel Espíritu Santo · UNESCO-Welterbe" },
			it: { title: "Tour di snorkeling all'Isola Espíritu Santo", description: "Spiagge incontaminate, acque cristalline e una delle colonie di leoni marini più grandi del Golfo di California.", durationLabel: "Giornata intera", capacityLabel: "2-10 persone", highlights: ["Leoni marini","Spiagge incontaminate","Snorkeling","Picnic"], badge: "Isola Espíritu Santo · Patrimonio UNESCO" },
		},
	},
	{
		slug: "buceo-cabo-pulmo",
		href: "/experiencias/buceo-cabo-pulmo",
		category: "diving",
		image: "/cabo-pulmo-cardumen-buzo.jpg",
		rating: 5.0,
		reviews: 178,
		fromMxn: 3200,
		days: 1,
		difficulty: "advanced",
		capacity: { min: 2, max: 6 },
		featuredOrder: 3,
		i18n: {
			es: {
				title: "Scuba Diving Cabo Pulmo",
				description:
					"25,000 años de coral, tiburones toro, cardúmenes masivos. Una de las reservas marinas más exitosas del mundo.",
				durationLabel: "Día completo",
				capacityLabel: "2-6 personas",
				highlights: [
					"Parque Nacional",
					"Discovery $3,800",
					"2 inmersiones",
					"Todo el año",
				],
				badge: "Cabo Pulmo · Parque Nacional",
			},
			en: {
				title: "Diving in Cabo Pulmo",
				description: "National Park, oldest coral reef in the Pacific.",
				durationLabel: "Full day",
				capacityLabel: "2-6 people",
				highlights: ["National Park", "Coral reef", "2 dives", "Optional gear"],
				badge: "Cabo Pulmo National Park",
			},
			fr: {
				title: "Plongée à Cabo Pulmo",
				description: "Parc National, plus ancien récif corallien du Pacifique.",
				durationLabel: "Journée complète",
				capacityLabel: "2-6 personnes",
				highlights: [
					"Parc National",
					"Récif corallien",
					"2 plongées",
					"Équipement en option",
				],
				badge: "Parc National Cabo Pulmo",
			},
			zh: {
				title: "Cabo Pulmo 潜水",
				description: "国家公园，太平洋最古老的珊瑚礁。",
				durationLabel: "全天",
				capacityLabel: "2-6人",
				highlights: ["国家公园", "珊瑚礁", "2次潜水", "可选装备"],
				badge: "Cabo Pulmo 国家公园",
			},
			ca: {
				title: "Submarinisme Cabo Pulmo",
				description: "25.000 anys de coral, taurons toro, bancs massius. Una de les reserves marines més exitoses del món.",
				durationLabel: "Dia complet",
				capacityLabel: "2-6 persones",
				highlights: ["Parc Nacional", "Discovery $3.800", "2 immersions", "Tot l'any"],
				badge: "Cabo Pulmo · Parc Nacional",
			},
			de: { title: "Tauchen Cabo Pulmo", description: "25.000 Jahre Korallen, Bullenhaie, riesige Fischschwärme. Eines der erfolgreichsten Meeresschutzgebiete der Welt.", durationLabel: "Ganzer Tag", capacityLabel: "2–6 Personen", highlights: ["Nationalpark","Discovery $3.800","2 Tauchgänge","Ganzjährig"], badge: "Cabo Pulmo · Nationalpark" },
			it: { title: "Immersioni a Cabo Pulmo", description: "25.000 anni di corallo, squali leuca, enormi banchi di pesci. Una delle riserve marine di maggior successo al mondo.", durationLabel: "Giornata intera", capacityLabel: "2-6 persone", highlights: ["Parco Nazionale","Discovery $3.800","2 immersioni","Tutto l'anno"], badge: "Cabo Pulmo · Parco Nazionale" },
		},
	},
	{
		slug: "buceo-la-paz",
		href: "/experiencias/buceo-la-paz",
		category: "diving",
		image: "/buceo-espiritu-santo-lobo-buzo.jpg",
		rating: 5.0,
		reviews: 134,
		fromMxn: 3900,
		days: 1,
		difficulty: "moderate",
		capacity: { min: 2, max: 6 },
		featuredOrder: undefined,
		i18n: {
			es: {
				title: "Scuba Diving Isla Espíritu Santo",
				description:
					"Buceo con lobos marinos y barcos hundidos en el archipiélago. 7-8 horas.",
				durationLabel: "Día completo (7-8 h)",
				capacityLabel: "2-6 personas",
				highlights: [
					"Lobos marinos",
					"Barcos hundidos",
					"Discovery $4,400",
					"2 inmersiones",
				],
				badge: "Archipiélago Espíritu Santo",
			},
			en: {
				title: "Diving in La Paz",
				description: "Iconic sites: El Bajo, Suwanee, Salvatierra. 7-8 hours.",
				durationLabel: "Full day (7-8 h)",
				capacityLabel: "2-6 people",
				highlights: ["El Bajo", "Suwanee", "Salvatierra", "2 dives"],
				badge: "Espíritu Santo Archipelago",
			},
			fr: {
				title: "Plongée à La Paz",
				description:
					"Sites emblématiques : El Bajo, Suwanee, Salvatierra. 7-8 h.",
				durationLabel: "Journée complète (7-8 h)",
				capacityLabel: "2-6 personnes",
				highlights: ["El Bajo", "Suwanee", "Salvatierra", "2 plongées"],
				badge: "Archipel Espíritu Santo",
			},
			zh: {
				title: "La Paz 潜水",
				description: "标志性潜点：El Bajo、Suwanee、Salvatierra。7-8小时。",
				durationLabel: "全天（7-8小时）",
				capacityLabel: "2-6人",
				highlights: ["El Bajo", "Suwanee", "Salvatierra", "2次潜水"],
				badge: "Espíritu Santo 群岛",
			},
			ca: {
				title: "Submarinisme Illa Espíritu Santo",
				description: "Busseig amb lleons marins i vaixells enfonsats a l'arxipèlag. 7-8 hores.",
				durationLabel: "Dia complet (7-8 h)",
				capacityLabel: "2-6 persones",
				highlights: ["Lleons marins", "Vaixells enfonsats", "Discovery $4.400", "2 immersions"],
				badge: "Arxipèlag Espíritu Santo",
			},
			de: { title: "Tauchen Insel Espíritu Santo", description: "Tauchen mit Seelöwen und an Wracks im Archipel. 7–8 Stunden.", durationLabel: "Ganzer Tag (7–8 Std.)", capacityLabel: "2–6 Personen", highlights: ["Seelöwen","Wracks","Discovery $4.400","2 Tauchgänge"], badge: "Archipel Espíritu Santo" },
			it: { title: "Immersioni all'Isola Espíritu Santo", description: "Immersioni con i leoni marini e sui relitti dell'arcipelago. 7-8 ore.", durationLabel: "Giornata intera (7-8 h)", capacityLabel: "2-6 persone", highlights: ["Leoni marini","Relitti","Discovery $4.400","2 immersioni"], badge: "Arcipelago di Espíritu Santo" },
		},
	},
	{
		slug: "scuba-discovery",
		href: "/experiencias/scuba-discovery",
		category: "diving",
		image: "/scuba-discovery-glide.jpg",
		rating: 5.0,
		reviews: 12,
		fromMxn: 1500,
		days: 1,
		difficulty: "easy",
		capacity: { min: 1, max: 6 },
		i18n: {
			es: {
				title: "Scuba Discovery desde Playa",
				description:
					"Tu primera respiración bajo el agua, sin experiencia previa. Máx. 6 m de profundidad.",
				durationLabel: "Medio día",
				capacityLabel: "1-6 personas",
				highlights: [
					"Sin experiencia previa",
					"Máx. 6m profundidad",
					"Para principiantes",
					"Equipo incluido",
				],
				badge: "Nuevo",
			},
			en: {
				title: "Scuba Discovery from the Beach",
				description:
					"Your first breath underwater, no prior experience needed. Max depth 6 m.",
				durationLabel: "Half day",
				capacityLabel: "1-6 people",
				highlights: [
					"No experience needed",
					"Max 6m depth",
					"Beginner friendly",
					"Gear included",
				],
				badge: "New",
			},
			fr: {
				title: "Scuba Discovery depuis la plage",
				description:
					"Votre première respiration sous l'eau, sans expérience préalable. Profondeur max 6 m.",
				durationLabel: "Demi-journée",
				capacityLabel: "1-6 personnes",
				highlights: [
					"Sans expérience",
					"Profondeur max 6m",
					"Pour débutants",
					"Équipement inclus",
				],
				badge: "Nouveau",
			},
			zh: {
				title: "海滩体验潜水",
				description: "无需经验，在水下呼吸的初体验。最大深度6米。",
				durationLabel: "半天",
				capacityLabel: "1-6人",
				highlights: ["无需经验", "最大深度6米", "适合初学者", "含装备"],
				badge: "新",
			},
			ca: {
				title: "Scuba Discovery des de la platja",
				description: "La teva primera respiració sota l'aigua, sense experiència prèvia. Màx. 6 m de profunditat.",
				durationLabel: "Mig dia",
				capacityLabel: "1-6 persones",
				highlights: ["Sense experiència prèvia", "Màx. 6m de profunditat", "Per a principiants", "Equip inclòs"],
				badge: "Nou",
			},
			de: { title: "Schnuppertauchen vom Strand", description: "Dein erster Atemzug unter Wasser, ohne Vorkenntnisse. Max. 6 m Tiefe.", durationLabel: "Halber Tag", capacityLabel: "1–6 Personen", highlights: ["Keine Erfahrung nötig","Max. 6 m Tiefe","Ideal für Anfänger","Ausrüstung inklusive"], badge: "Neu" },
			it: { title: "Battesimo subacqueo dalla spiaggia", description: "Il tuo primo respiro sott'acqua, senza esperienza. Massimo 6 m di profondità.", durationLabel: "Mezza giornata", capacityLabel: "1-6 persone", highlights: ["Nessuna esperienza","Max 6 m di profondità","Per principianti","Attrezzatura inclusa"], badge: "Novità" },
		},
	},
];

export function getExperience(slug: string): Experience | undefined {
	return experiences.find((e) => e.slug === slug);
}

export function localizeExperience(
	exp: Experience,
	locale: Locale,
): ExperienceI18n {
	if (!TRANSLATIONS_ENABLED) return exp.i18n.es;
	return exp.i18n[locale] ?? exp.i18n.es;
}

/** Experiences for "Aventuras Destacadas" home section, sorted by featuredOrder ASC. */
export function getFeaturedAdventures(): Experience[] {
	return experiences
		.filter(
			(e): e is Experience & { featuredOrder: number } =>
				typeof e.featuredOrder === "number",
		)
		.sort((a, b) => a.featuredOrder - b.featuredOrder);
}

export function getExperiencesByCategory(
	category: ExperienceCategory,
): Experience[] {
	return experiences.filter((e) => e.category === category);
}
