import type { Locale } from '../../i18n/ui';

export interface AgenticaStats {
	tokenCount: number;
	adrCount: number;
	componentCount: number;
}

// The film and the animated presentation of how Agentica was built. The film is
// on the same Cloudflare R2 bucket as the Gaspésie album (OVH's 1GB quota
// can't hold video, see scripts/deploy-sftp.mjs); the presentation is a
// self-contained folder in public/, served as is.
export interface AgenticaStory {
	title: string;
	body: string;
	videoSrc: string;
	poster: string;
	videoLabel: string;
	transcriptTitle: string;
	/** Everything written on screen in the film, in order. */
	transcript: { title: string; text: string }[];
	presentationBody: string;
	presentationLabel: string;
	presentationHref: string;
	/** Page that holds only the video: the link to share. */
	videoPageTitle: string;
	videoPageHref: string;
	shareImage: string;
	shareImageAlt: string;
	aboutLabel: string;
}

export interface AgenticaCopy {
	contextTitle: string;
	contextBody: string;
	story?: AgenticaStory;
	governanceTitle: string;
	governanceBody1: string;
	governanceBody2: string;
	flowSteps: string[];
	architectureTitle: string;
	architectureBody: string;
	architectureTags: { label: string; icon?: 'w3c' }[];
	resultsTitle: string;
	results: (stats: AgenticaStats) => string[];
	resultLinks: { label: string; href: string; icon: 'laptop' | 'github' | 'storybook' }[];
}

const VIDEO_BASE = 'https://pub-1b342c9179634a29bbdc1651f012b9af.r2.dev/agentica';

const resultLinks: AgenticaCopy['resultLinks'] = [
	{ label: 'GitHub', href: 'https://github.com/gnegreiros-ux/agentica-design-system', icon: 'github' },
	{ label: 'Storybook', href: 'https://agentica.design/storybook/', icon: 'storybook' },
];

const agenticaCopy: Partial<Record<Locale, AgenticaCopy>> = {
	en: {
		contextTitle: 'Context / problem',
		contextBody:
			"Most design systems document what was built. Few preserve why. Teams lose decisions in Figma comments, Slack threads, and tribal knowledge, so the same debates repeat, documentation drifts out of date, and the system becomes dependent on the one person who remembers the reasoning. I built Agentica to test whether that problem is solvable, not for a client, but as proof of a governance model I believe enterprise design systems are missing.",
		story: {
			title: 'How I built Agentica',
			body: 'The story in under two minutes, from the first rules, written in May 2026, to the new site in December. There is no voice: everything is written on screen, with music.',
			videoSrc: `${VIDEO_BASE}/how-i-built-agentica-en.mp4`,
			poster: '/agentica/video-poster.webp',
			videoLabel: 'Video: How I built Agentica (1 min 55 s, music, no voice)',
			transcriptTitle: 'Read the text of the video',
			transcript: [
				{ title: 'How I built Agentica.', text: 'A design system: interface pieces and their rules, for people and AI agents.' },
				{ title: 'Four weeks to build, six months to make it reliable.', text: 'A chart from May to December. One dot: one saved change. One column: one week. By June 15, 16 of the 18 components existed, with 26% of the changes.' },
				{ title: 'I started with rules.', text: '“If it\'s not a token, it\'s not a decision.” A token: a value with a name. “The human has the final word.” AI agents propose, a person approves.' },
				{ title: 'Then I wrote down my decisions.', text: '18 in one day, May 28. 62 by June 15. 120 today. One page per decision: the problem, the choice, and why.' },
				{ title: 'Every color goes through three steps.', text: 'The palette: all the possible colors. The role: “color of the main action”. The pieces: buttons, a switch, a checkbox. I change a single line, the one for the role. All the pieces follow: they turn from teal to blue, then to raspberry.' },
				{ title: 'Thirteen components in seven days.', text: 'From May 29 to June 4: icons, buttons, badges, a text field, a switch, a table, a message, a link.' },
				{ title: '76 accessibility problems, on June 6.', text: 'Obstacles for people who have low vision or who get around with a keyboard. 0 accessibility problems, the same day.' },
				{ title: 'The site was my first client.', text: 'Its home page at six dates. May 28, the first site, in blue and in French. May 31, the Agentica name and its colors. June 12, 20 and 30, three redesigns, the last one with a dark mode. December 27, the new site, built around the decisions.' },
				{ title: 'One of my alarms was broken.', text: 'A program goes over the project and warns me when it finds an error. July 8, nobody knew: the check had not run for 39 days. Since September, I test my alarms too: an error is slipped in on purpose, and the alarm must ring.' },
				{ title: 'Then I opened the doors.', text: 'July 10, English becomes the main language. July 17, anyone can install Agentica with npm. September 10, the Figma file is free for everyone. September 11, open license, and AI tools other than Claude. September 12, version 1.0. December 27, the new site is online.' },
				{ title: 'Pictures replaced by code.', text: 'The old home page: nine pictures, with French words even on the English page. December 27: the same scene, in code, with no words left to translate. It follows the theme, light or dark, depending on the visitor.' },
				{ title: 'Claude co-signed 88% of the changes.', text: '851 co-signed by Claude, 57 by me alone, 46 signed by Claude, 10 by a bot. I did not type every line. I decided which ones stay.' },
				{ title: 'What I take away from it.', text: 'Deciding first saves time later. You have to live in your own house. A check needs checking too. Removing is a decision.' },
				{ title: '964 changes later.', text: '18 components, 120 written decisions, 2 packages to install. agentica.design' },
			],
			presentationBody: 'The animated presentation tells the same story in more detail, in 17 slides, with real components you can try.',
			presentationLabel: 'Open the presentation (new tab)',
			presentationHref: '/agentica/presentation/',
			videoPageTitle: 'How I built Agentica (video, 1 min 55 s)',
			videoPageHref: '/agentica/video/',
			shareImage: '/agentica/share-video.jpg',
			shareImageAlt: 'The Agentica logo made of dots, next to the title “How I built Agentica”.',
			aboutLabel: 'Read about the Agentica project',
		},
		governanceTitle: 'Decisions & governance',
		governanceBody1:
			"Every meaningful choice in Agentica is logged as a versioned Architecture Decision Record, context, alternatives considered, trade-offs, and the reasoning behind the final call. This isn't documentation after the fact; it's the mechanism that lets the system evolve without erasing its own history.",
		governanceBody2:
			'Agentica is also built with AI agents as a defined actor in the system, with an explicit boundary. Agents can detect inconsistencies, propose components, and draft documentation. They cannot approve, deploy, or bypass governance. The human keeps the final word, by design, not by convention.',
		flowSteps: ['Decide', 'Govern', 'Systematize', 'Execute'],
		architectureTitle: 'Architecture',
		architectureBody:
			'One source of truth feeds four levels: foundations (tokens), semantic contracts, components, and applications. Components are built as native Web Components, framework-independent, compiled to CSS, JS, Tailwind, Angular, iOS, and Android targets. If the AI tooling around it disappeared tomorrow, the system would keep running: documented, scripted, and tested to prove it.',
		architectureTags: [
			{ label: 'Web Components' },
			{ label: 'Design Tokens' },
			{ label: 'W3C Standards', icon: 'w3c' },
			{ label: 'Versioned ADRs' },
		],
		resultsTitle: 'Result / proof',
		results: (stats) => [
			`${stats.tokenCount}+ design tokens across light and dark modes`,
			`${stats.componentCount} components shipped, with more in active development`,
			`${stats.adrCount}+ ADRs capturing the reasoning behind every major decision`,
			'Automated quality gates for accessibility (WCAG 2.1), visual regression, documentation, and token consistency',
		],
		resultLinks: [
			{ label: 'Live site', href: 'https://agentica.design', icon: 'laptop' },
			...resultLinks,
		],
	},
	fr: {
		contextTitle: 'Contexte / problème',
		contextBody:
			"La plupart des design systems documentent ce qui a été construit. Peu préservent le pourquoi. Les équipes perdent leurs décisions dans des commentaires Figma, des fils Slack et le savoir tacite, alors les mêmes débats se répètent, la documentation devient obsolète, et le système devient dépendant de la seule personne qui se souvient du raisonnement. J'ai construit Agentica pour tester si ce problème est solvable, pas pour un client, mais comme preuve d'un modèle de gouvernance qui manque, selon moi, à la plupart des design systems d'entreprise.",
		story: {
			title: "Comment j'ai construit Agentica",
			body: "L'histoire en moins de deux minutes, des premières règles, écrites en mai 2026, au nouveau site de décembre. Il n'y a pas de voix\u00a0: tout est écrit à l'écran, avec de la musique.",
			videoSrc: `${VIDEO_BASE}/how-i-built-agentica-fr.mp4`,
			poster: '/fr/agentica/video-poster.webp',
			videoLabel: "Vidéo\u00a0: Comment j'ai construit Agentica (1 min 55 s, musique, sans voix)",
			transcriptTitle: 'Lire le texte de la vidéo',
			transcript: [
				{ title: "Comment j'ai construit Agentica.", text: "Un système de design\u00a0: des pièces d'interface et leurs règles, pour des humains et des agents IA." },
				{ title: 'Quatre semaines pour construire, six mois pour rendre fiable.', text: 'Un graphique, de mai à décembre. Un point\u00a0: un changement enregistré. Une colonne\u00a0: une semaine. Au 15 juin, 16 des 18 composants existaient, avec 26\u00a0% des changements.' },
				{ title: "J'ai commencé par les règles.", text: "«\u00a0Si ce n'est pas un token, ce n'est pas une décision.\u00a0» Un token\u00a0: une valeur qui porte un nom. «\u00a0Le dernier mot est humain.\u00a0» Les agents IA proposent, une personne approuve." },
				{ title: "Ensuite, j'ai écrit mes décisions.", text: "18 en un jour, le 28 mai. 62 au 15 juin. 120 aujourd'hui. Une page par décision\u00a0: le problème, le choix, et pourquoi." },
				{ title: 'Chaque couleur passe par trois étapes.', text: "Le nuancier\u00a0: toutes les couleurs possibles. Le rôle\u00a0: «\u00a0couleur de l'action principale\u00a0». Les pièces\u00a0: des boutons, un interrupteur, une case à cocher. Je change une seule ligne, celle du rôle. Toutes les pièces suivent\u00a0: elles passent du teal au bleu, puis au framboise." },
				{ title: 'Treize composants en sept jours.', text: 'Du 29 mai au 4 juin\u00a0: des icônes, des boutons, des badges, un champ de texte, un interrupteur, un tableau, un message, un lien.' },
				{ title: "76 défauts d'accessibilité, le 6 juin.", text: "Des obstacles pour les personnes qui voient mal ou qui naviguent au clavier. 0 défaut d'accessibilité, le même jour." },
				{ title: 'Le site a été mon premier client.', text: "Sa page d'accueil à six dates. 28 mai, le premier site, en bleu. 31 mai, le nom Agentica et ses couleurs. 12, 20 et 30 juin, trois refontes, la dernière avec un mode sombre. 27 décembre, le nouveau site, bâti autour des décisions." },
				{ title: 'Une de mes alarmes était en panne.', text: "Un programme relit le projet et me prévient en cas d'erreur. 8 juillet, personne ne le savait\u00a0: le contrôle ne tournait plus depuis 39 jours. Depuis septembre, je teste aussi mes alarmes\u00a0: on glisse une erreur exprès, et l'alarme doit sonner." },
				{ title: "Puis j'ai ouvert les portes.", text: "10 juillet, le projet passe à l'anglais. 17 juillet, on peut installer Agentica avec npm. 10 septembre, le fichier Figma est offert à tous. 11 septembre, licence libre, et d'autres IA que Claude. 12 septembre, version 1.0. 27 décembre, le nouveau site est en ligne." },
				{ title: 'Des images remplacées par du code.', text: "L'ancien accueil\u00a0: neuf images, avec des mots en français même sur la page en anglais. 27 décembre\u00a0: la même scène, en code, sans aucun mot à traduire. Elle suit le thème, clair ou sombre, selon le visiteur." },
				{ title: 'Claude a cosigné 88\u00a0% des changements.', text: "851 cosignés par Claude, 57 par moi seul, 46 signés par Claude, 10 par un automate. Je n'ai pas tapé chaque ligne. J'ai décidé lesquelles restent." },
				{ title: "Ce que j'en retiens.", text: "Décider d'abord fait gagner du temps ensuite. Il faut habiter sa propre maison. Un contrôle se vérifie aussi. Retirer est une décision." },
				{ title: '964 changements plus tard.', text: '18 composants, 120 décisions écrites, 2 paquets à installer. agentica.design' },
			],
			presentationBody: 'La présentation animée raconte la même histoire plus en détail, en 17 diapositives, avec de vrais composants à essayer.',
			presentationLabel: 'Ouvrir la présentation (nouvel onglet)',
			presentationHref: '/fr/agentica/presentation/',
			videoPageTitle: "Comment j'ai construit Agentica (vidéo, 1 min 55 s)",
			videoPageHref: '/fr/agentica/video/',
			shareImage: '/fr/agentica/share-video.jpg',
			shareImageAlt: "Le logo d'Agentica dessiné avec des points, à côté du titre «\u00a0Comment j'ai construit Agentica\u00a0».",
			aboutLabel: 'En savoir plus sur le projet Agentica',
		},
		governanceTitle: 'Décisions et gouvernance',
		governanceBody1:
			"Chaque choix significatif dans Agentica est consigné comme un Architecture Decision Record versionné, contexte, alternatives considérées, compromis, et le raisonnement derrière la décision finale. Ce n'est pas de la documentation après coup ; c'est le mécanisme qui permet au système d'évoluer sans effacer sa propre histoire.",
		governanceBody2:
			"Agentica est aussi construit avec les agents IA comme acteur défini du système, avec une limite explicite. Les agents peuvent détecter des incohérences, proposer des composants et rédiger de la documentation. Ils ne peuvent pas approuver, déployer, ou contourner la gouvernance. L'humain garde le dernier mot, par design, pas par convention.",
		flowSteps: ['Décider', 'Gouverner', 'Systématiser', 'Exécuter'],
		architectureTitle: 'Architecture',
		architectureBody:
			"Une seule source de vérité alimente quatre niveaux : fondations (tokens), contrats sémantiques, composants et applications. Les composants sont construits en Web Components natifs, indépendants du framework, compilés vers CSS, JS, Tailwind, Angular, iOS et Android. Si l'outillage IA autour disparaissait demain, le système continuerait de fonctionner : documenté, scripté et testé pour le prouver.",
		architectureTags: [
			{ label: 'Web Components' },
			{ label: 'Design Tokens' },
			{ label: 'Standards W3C', icon: 'w3c' },
			{ label: 'ADR versionnés' },
		],
		resultsTitle: 'Résultat / preuve',
		results: (stats) => [
			`${stats.tokenCount}+ tokens de design en mode clair et sombre`,
			`${stats.componentCount} composants livrés, d'autres en développement actif`,
			`${stats.adrCount}+ ADR capturant le raisonnement derrière chaque décision majeure`,
			"Portes de qualité automatisées pour l'accessibilité (WCAG 2.1), la régression visuelle, la documentation et la cohérence des tokens",
		],
		resultLinks: [
			{ label: 'Site en ligne', href: 'https://agentica.design', icon: 'laptop' },
			...resultLinks,
		],
	},
	'pt-br': {
		contextTitle: 'Contexto / problema',
		contextBody:
			'A maioria dos design systems documenta o que foi construído. Poucos preservam o porquê. As equipes perdem decisões em comentários do Figma, threads do Slack e conhecimento tácito, então os mesmos debates se repetem, a documentação fica desatualizada, e o sistema se torna dependente da única pessoa que se lembra do raciocínio. Eu construí a Agentica para testar se esse problema é solucionável, não para um cliente, mas como prova de um modelo de governança que, na minha opinião, falta na maioria dos design systems corporativos.',
		story: {
			title: 'Como construí a Agentica',
			body: 'A história em menos de dois minutos, das primeiras regras, escritas em maio de 2026, ao novo site de dezembro. Não há voz: tudo está escrito na tela, com música.',
			videoSrc: `${VIDEO_BASE}/how-i-built-agentica-pt-br.mp4`,
			poster: '/pt-br/agentica/video-poster.webp',
			videoLabel: 'Vídeo: Como construí a Agentica (1 min 55 s, música, sem voz)',
			transcriptTitle: 'Ler o texto do vídeo',
			transcript: [
				{ title: 'Como construí a Agentica.', text: 'Um design system: peças de interface e suas regras, para pessoas e agentes de AI.' },
				{ title: 'Quatro semanas para construir, seis meses para tornar confiável.', text: 'Um gráfico, de maio a dezembro. Um ponto: uma mudança registrada. Uma coluna: uma semana. Em 15 de junho, havia 16 dos 18 componentes, com 26% das mudanças.' },
				{ title: 'Comecei pelas regras.', text: '“Se não é um token, não é uma decisão.” Um token: um valor que tem um nome. “A palavra final é humana.” Os agentes de AI propõem, uma pessoa aprova.' },
				{ title: 'Depois, escrevi minhas decisões.', text: '18 em um dia, 28 de maio. 62 em 15 de junho. 120 hoje. Uma página por decisão: o problema, a escolha e o porquê.' },
				{ title: 'Cada cor passa por três etapas.', text: 'A paleta: todas as cores possíveis. O papel: “cor da ação principal”. As peças: botões, um interruptor, uma caixa de seleção. Mudo uma única linha, a do papel. Todas as peças acompanham: passam do verde para o azul, depois para o framboesa.' },
				{ title: 'Treze componentes em sete dias.', text: 'De 29 de maio a 4 de junho: ícones, botões, etiquetas, um campo de texto, um interruptor, uma tabela, uma mensagem, um link.' },
				{ title: '76 problemas de acessibilidade, em 6 de junho.', text: 'Obstáculos para quem enxerga mal ou navega pelo teclado. 0 problemas de acessibilidade, no mesmo dia.' },
				{ title: 'O site foi meu primeiro cliente.', text: 'A página inicial em seis datas. 28 de maio, o primeiro site, em azul e em francês. 31 de maio, o nome Agentica e suas cores. 12, 20 e 30 de junho, três reformulações, a última com um modo escuro. 27 de dezembro, o novo site, construído em torno das decisões.' },
				{ title: 'Um dos meus alarmes estava quebrado.', text: 'Um programa revisa o projeto e me avisa quando encontra um erro. 8 de julho, ninguém sabia: a verificação não rodava havia 39 dias. Desde setembro, também testo meus alarmes: um erro é colocado de propósito, e o alarme tem que tocar.' },
				{ title: 'Depois, abri as portas.', text: '10 de julho, o inglês vira o idioma principal. 17 de julho, qualquer pessoa pode instalar a Agentica com o npm. 10 de setembro, o arquivo do Figma é gratuito para todo mundo. 11 de setembro, licença livre, e outras AIs além do Claude. 12 de setembro, versão 1.0. 27 de dezembro, o novo site está no ar.' },
				{ title: 'Imagens trocadas por código.', text: 'A antiga página inicial: nove imagens, com palavras em francês até na página em inglês. 27 de dezembro: a mesma cena, em código, sem nenhuma palavra para traduzir. Ela segue o tema, claro ou escuro, conforme quem visita.' },
				{ title: 'O Claude coassinou 88% das mudanças.', text: '851 coassinadas pelo Claude, 57 só por mim, 46 só pelo Claude, 10 por um robô. Não digitei cada linha. Decidi quais ficam.' },
				{ title: 'O que aprendi com isso.', text: 'Decidir primeiro economiza tempo depois. É preciso morar na própria casa. Um controle também se verifica. Retirar é uma decisão.' },
				{ title: '964 mudanças depois.', text: '18 componentes, 120 decisões escritas, 2 pacotes para instalar. agentica.design' },
			],
			presentationBody: 'A apresentação animada conta a mesma história com mais detalhes, em 17 slides, com componentes de verdade para experimentar.',
			presentationLabel: 'Abrir a apresentação (nova aba)',
			presentationHref: '/pt-br/agentica/presentation/',
			videoPageTitle: 'Como construí a Agentica (vídeo, 1 min 55 s)',
			videoPageHref: '/pt-br/agentica/video/',
			shareImage: '/pt-br/agentica/share-video.jpg',
			shareImageAlt: 'O logo da Agentica desenhado com pontos, ao lado do título “Como construí a Agentica”.',
			aboutLabel: 'Saiba mais sobre o projeto Agentica',
		},
		governanceTitle: 'Decisões e governança',
		governanceBody1:
			'Cada escolha significativa na Agentica é registrada como um Architecture Decision Record versionado, contexto, alternativas consideradas, trade-offs e o raciocínio por trás da decisão final. Isso não é documentação feita depois; é o mecanismo que permite ao sistema evoluir sem apagar sua própria história.',
		governanceBody2:
			'A Agentica também é construída com agentes de AI como um ator definido no sistema, com um limite explícito. Os agentes podem detectar inconsistências, propor componentes e redigir documentação. Eles não podem aprovar, implantar ou contornar a governança. O humano mantém a palavra final, por design, não por convenção.',
		flowSteps: ['Decidir', 'Governar', 'Sistematizar', 'Executar'],
		architectureTitle: 'Arquitetura',
		architectureBody:
			'Uma única fonte de verdade alimenta quatro níveis: fundações (tokens), contratos semânticos, componentes e aplicações. Os componentes são construídos como Web Components nativos, independentes de framework, compilados para CSS, JS, Tailwind, Angular, iOS e Android. Se o ferramental de AI ao redor desaparecesse amanhã, o sistema continuaria funcionando: documentado, com scripts e testado para provar isso.',
		architectureTags: [
			{ label: 'Web Components' },
			{ label: 'Design Tokens' },
			{ label: 'Padrões W3C', icon: 'w3c' },
			{ label: 'ADRs versionados' },
		],
		resultsTitle: 'Resultado / prova',
		results: (stats) => [
			`${stats.tokenCount}+ tokens de design nos modos claro e escuro`,
			`${stats.componentCount} componentes entregues, com mais em desenvolvimento ativo`,
			`${stats.adrCount}+ ADRs capturando o raciocínio por trás de cada decisão importante`,
			'Portões de qualidade automatizados para acessibilidade (WCAG 2.1), regressão visual, documentação e consistência de tokens',
		],
		resultLinks: [
			{ label: 'Site ao vivo', href: 'https://agentica.design', icon: 'laptop' },
			...resultLinks,
		],
	},
};

export function getAgenticaCopy(locale: Locale): { copy: AgenticaCopy; contentLang: Locale } {
	const copy = agenticaCopy[locale];
	if (copy) return { copy, contentLang: locale };
	return { copy: agenticaCopy.en!, contentLang: 'en' };
}
