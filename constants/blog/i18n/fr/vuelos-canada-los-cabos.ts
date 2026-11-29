import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosCanadaLosCabos: BlogPostContent = {
	slug: "vols-directs-du-canada-vers-los-cabos-et-la-paz",
	title: "Vols directs du Canada vers Los Cabos et La Paz : toutes les villes",
	metaTitle: "Vols directs du Canada vers Los Cabos et La Paz : liste par ville",
	description: "Quelles villes du Canada ont un vol direct vers Los Cabos (Vancouver, Calgary, Toronto, Montréal et six autres en saison), avec WestJet, Air Canada, Air Transat, Flair et Porter. Comment rejoindre La Paz et décalage horaire par province.",
	excerpt: "Dix villes canadiennes avec un vol direct vers Los Cabos, aucune vers La Paz. La liste complète par compagnie et comment continuer jusqu'à La Paz.",
	coverAlt: "Baleine à bosse nageant en surface en Basse-Californie du Sud",
	answer: "**Dix villes du Canada** ont un vol direct vers **Los Cabos (SJD)** : quatre toute l'année avec **WestJet** (Vancouver, Calgary, Toronto et Montréal) et d'autres en saison avec **Air Canada, Air Transat, Flair, Porter et WestJet** [^1]. Il n'y a aucun vol du Canada vers **La Paz (LAP)** [^2] : on y arrive par Los Cabos et **194 km** de route [^4] ou avec une correspondance à **Mexico** [^3].",
	blocks: [
		{ type: "p", text: "Voici le guide général. Les villes les mieux desservies ont leur propre article, avec les options via Mexico et le décalage horaire." },
		{ type: "h2", text: "Villes avec vol direct vers Los Cabos" },
		{ type: "table", head: ["Ville (aéroport)", "Compagnies [^1]", "Guide"], rows: [
			["Vancouver (YVR)", "WestJet ; Air Canada et Flair en saison", "[Vols depuis Vancouver](/blog/flights-from-vancouver-to-los-cabos-and-la-paz)"],
			["Calgary (YYC)", "WestJet", "[Vols depuis Calgary et Edmonton](/blog/flights-from-calgary-and-edmonton-to-los-cabos-and-la-paz)"],
			["Toronto (YYZ)", "WestJet ; Air Canada et Porter en saison", "[Vols depuis Toronto](/blog/flights-from-toronto-to-los-cabos-and-la-paz)"],
			["Montréal (YUL)", "WestJet ; Air Canada en saison ; Air Transat en saison à partir du 10 décembre 2026", "[Vols depuis Montréal](/blog/flights-from-montreal-to-los-cabos-and-la-paz)"],
			["Edmonton (YEG)", "WestJet et Porter, en saison", "[Vols depuis Calgary et Edmonton](/blog/flights-from-calgary-and-edmonton-to-los-cabos-and-la-paz)"],
			["Ottawa (YOW)", "Porter, en saison à partir du 18 décembre 2026", "[Vols depuis Montréal et Ottawa](/blog/flights-from-montreal-to-los-cabos-and-la-paz)"],
			["Victoria (YYJ)", "WestJet, en saison", "[Vols depuis Vancouver](/blog/flights-from-vancouver-to-los-cabos-and-la-paz)"],
			["Kelowna (YLW)", "WestJet, en saison", "—"],
			["Winnipeg (YWG)", "WestJet, en saison", "—"],
			["Regina (YQR)", "WestJet, en saison à partir du 14 décembre 2026", "—"],
		] },
		{ type: "p", text: "Les routes saisonnières changent chaque année : vérifiez les dates sur le site de chaque compagnie avant de planifier." },
		{ type: "h2", text: "Comment rejoindre La Paz" },
		{ type: "ul", items: [
			"**Par Los Cabos :** de l'aéroport à La Paz, il y a environ **194 km**, soit environ 2 h 40 en voiture [^4].",
			"**Par Mexico :** Aeroméxico vole depuis Vancouver, Toronto et Montréal ; Air Canada aussi depuis ces trois villes ; Flair depuis Vancouver et Toronto ; et WestJet depuis Calgary [^3]. Ensuite, Aeroméxico ou Volaris jusqu'à La Paz [^2]. Détails dans [vols de Mexico vers La Paz](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos).",
		] },
		{ type: "h2", text: "Décalage horaire par province" },
		{ type: "p", text: "La Basse-Californie du Sud est à UTC−7 toute l'année et ne change pas d'heure en été [^5] :" },
		{ type: "table", head: ["Province", "Hiver", "Été"], rows: [
			["Colombie-Britannique", "La Paz +1 h", "Même heure"],
			["Alberta", "Même heure", "La Paz −1 h"],
			["Saskatchewan (Regina)", "La Paz −1 h", "La Paz −1 h"],
			["Manitoba (Winnipeg)", "La Paz −1 h", "La Paz −2 h"],
			["Ontario et Québec", "La Paz −2 h", "La Paz −3 h"],
		] },
		{ type: "tip", text: "Vous venez en hiver ? C'est la saison du [requin-baleine](/blog/whale-shark-tour-la-paz-price-and-schedule) à La Paz. Pour comparer, voyez aussi les [vols directs depuis les États-Unis](/blog/nonstop-flights-from-the-us-to-los-cabos-and-la-paz)." },
	],
	faq: [
		{ q: "Y a-t-il des vols directs du Canada vers La Paz ?", a: "Non. On passe par Los Cabos et 194 km de route [^4] ou par une correspondance à Mexico [^2] [^3]." },
		{ q: "Quelles compagnies relient le Canada à Los Cabos ?", a: "WestJet, Air Canada, Air Transat, Flair et Porter [^1]." },
		{ q: "Quelles villes canadiennes ont un vol direct vers Los Cabos toute l'année ?", a: "Vancouver, Calgary, Toronto et Montréal, avec WestJet [^1]." },
	],
}
