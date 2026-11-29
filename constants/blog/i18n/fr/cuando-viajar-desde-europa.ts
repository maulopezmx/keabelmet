import type { BlogPostContent } from "@/lib/blog/types"

export const cuandoViajarDesdeEuropa: BlogPostContent = {
	slug: "la-paz-a-noel-a-paques-ou-en-ete",
	title: "Visiter La Paz à Noël, à Pâques ou en été : quoi voir à chaque saison",
	metaTitle: "La Paz à Noël, à Pâques ou en été : faune, météo et à quoi s'attendre",
	description: "Si vos vacances tombent à Noël, à Pâques ou pendant l'été européen, voici ce que vous pouvez voir à La Paz à chaque période : requins-baleines, baleines grises, Sardine Run, mobulas et la météo de chaque mois.",
	excerpt: "Vos dates de vacances sont fixes : voici la faune et la météo qui vous attendent à La Paz à Noël, à Pâques et en été.",
	coverAlt: "Nageoire caudale d'une baleine grise avec marques et cicatrices à Puerto Chale",
	answer: "**Noël** est l'une des meilleures périodes : c'est la saison des **requins-baleines** (du 1er octobre au 30 avril) [^1], la fin du **Sardine Run**, et les maximales tournent autour de **25 °C** [^5]. À **Pâques**, les requins-baleines [^1] coïncident avec les **mobulas** (de mars à août) [^3] et, si Pâques tombe en mars, avec les **baleines grises** [^2]. Pendant l'**été européen**, il n'y a pas de requins-baleines [^1], il fait très chaud (38,2 °C en juillet) [^5] et la baignade avec les otaries de Los Islotes est restreinte du 1er juin au 31 août [^4].",
	blocks: [
		{ type: "p", text: "Beaucoup de voyageurs européens ne choisissent pas le mois : ils partent quand ils ont des congés. Ce guide vous dit à quoi vous attendre à La Paz pendant les trois périodes de vacances les plus courantes." },
		{ type: "h2", text: "Noël et Nouvel An (décembre–janvier)" },
		{ type: "ul", items: [
			"**Requins-baleines :** en saison (du 1er octobre au 30 avril) [^1].",
			"**Sardine Run :** novembre et décembre à Bahía Magdalena.",
			"**Baleines grises :** à partir de janvier ; les baleineaux naissent entre début janvier et mi-février [^2].",
			"**Météo :** maximales autour de 25 °C et minimales de 12–14 °C [^5]. Prévoyez un sweat pour le bateau.",
		] },
		{ type: "tip", text: "En hiver, Condor relie aussi Francfort à Los Cabos sans escale (de novembre à avril) [^7]." },
		{ type: "img", src: "/images/blog/ballena-jorobada-sacando-la-cabeza-baja-california-sur.webp", alt: "Baleine à bosse sortant la tête de l'eau", caption: "Une baleine à bosse en Basse-Californie du Sud, l'une des rencontres de l'hiver. Photo : Keabelmet." },
		{ type: "h2", text: "Pâques (mars–avril)" },
		{ type: "ul", items: [
			"**Requins-baleines :** toujours en saison, jusqu'au 30 avril [^1].",
			"**Mobulas :** leur saison de parade à La Ventana va de mars à août, avec un pic en mai [^3].",
			"**Baleines grises :** si Pâques tombe en mars, il reste une chance ; la saison va de janvier à mars [^2].",
			"**Météo :** maximales de 29 °C en mars et de 32 °C en avril, presque sans pluie [^5].",
		] },
		{ type: "h2", text: "Été européen (juillet–août)" },
		{ type: "ul", items: [
			"**Chaleur :** maximales moyennes de 38,2 °C en juillet et de 37,8 °C en août [^5].",
			"**Pas de requins-baleines :** la saison se termine le 30 avril [^1].",
			"**Otaries :** à Los Islotes, la baignade, l'apnée et la plongée sont restreintes du 1er juin au 31 août pendant la saison de reproduction [^4].",
			"**Mobulas :** toujours en saison jusqu'en août [^3].",
			"**Ouragans :** la saison du Pacifique Est va du 15 mai au 30 novembre [^6] ; lisez [quel est le vrai risque](/blog/hurricane-season-baja-california-sur).",
		] },
		{ type: "h2", text: "En résumé" },
		{ type: "table", head: ["Période", "Requins-baleines", "Autres espèces", "Météo"], rows: [
			["Noël", "Oui [^1]", "Sardine Run ; baleines grises à partir de janvier [^2]", "Doux (≈ 25 °C) [^5]"],
			["Pâques", "Oui [^1]", "Mobulas [^3] ; baleines grises si c'est en mars [^2]", "Chaud et sec [^5]"],
			["Été européen", "Non [^1]", "Mobulas [^3]", "Très chaud (≈ 38 °C) [^5]"],
		] },
		{ type: "p", text: "Pour le détail mois par mois, consultez [la meilleure période pour visiter La Paz](/blog/best-time-to-visit-la-paz-mexico) et [la météo mois par mois](/blog/la-paz-weather-by-month). Et pour venir : [comment aller à La Paz depuis l'Europe](/blog/how-to-get-to-la-paz-mexico-from-europe)." },
	],
	faq: [
		{ q: "Est-ce que La Paz vaut le coup à Noël ?", a: "Oui : c'est la saison des requins-baleines [^1], c'est l'époque du Sardine Run, et les maximales tournent autour de 25 °C [^5]." },
		{ q: "Que voir à La Paz à Pâques ?", a: "Les requins-baleines jusqu'au 30 avril [^1], les mobulas à La Ventana [^3] et, si Pâques tombe en mars, les baleines grises [^2]." },
		{ q: "Peut-on nager avec le requin-baleine en août ?", a: "Non : la saison de La Paz va du 1er octobre au 30 avril [^1]." },
		{ q: "Fait-il très chaud à La Paz en été ?", a: "Oui : la maximale moyenne de juillet est de 38,2 °C [^5]." },
	],
}
