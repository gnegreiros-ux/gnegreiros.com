export const defaultLang = 'en';

export const locales = ['en', 'fr', 'pt-br'] as const;

export type Locale = (typeof locales)[number];

export const languageNames: Record<Locale, string> = {
	en: 'English',
	fr: 'Français',
	'pt-br': 'Português (BR)',
};

// FR/PT-BR keys are filled in progressively as translations land (see
// instructions/Priorisation Phase 3 Technologie.md). Missing keys fall
// back to `en` via `useTranslations` in `./utils.ts`.
export const ui = {
	en: {
		'nav.approach': 'Approach',
		'nav.agentica': 'Agentica',
		'nav.dtgen': 'DTGen',
		'nav.parcours': 'Journey',
		'nav.about': 'About',
		'nav.contact': 'Contact',
		'links.library': 'Library',
		'links.charter': 'AI Use Charter',
		'footer.rights': 'All rights reserved.',
		'consent.message':
			'This site uses Google Analytics to understand how it’s used. No tracking cookies until you accept.',
		'consent.accept': 'Accept',
		'consent.refuse': 'Refuse',
		'share.video': 'Share the video',
		'share.presentation': 'Share the presentation',
		'share.copied': 'Link copied',
		'share.failed': 'The copy did not work. Here is the link:',
	},
	fr: {
		'nav.approach': 'Approche',
		'nav.agentica': 'Agentica',
		'nav.dtgen': 'DTGen',
		'nav.parcours': 'Parcours',
		'nav.about': 'À propos',
		'nav.contact': 'Contact',
		'links.library': 'Bibliothèque',
		'links.charter': "Charte d'usage de l'IA",
		'footer.rights': 'Tous droits réservés.',
		'consent.message':
			'Ce site utilise Google Analytics pour comprendre son utilisation. Aucun cookie de suivi tant que vous n’avez pas accepté.',
		'consent.accept': 'Accepter',
		'consent.refuse': 'Refuser',
		'share.video': 'Partager la vidéo',
		'share.presentation': 'Partager la présentation',
		'share.copied': 'Lien copié',
		'share.failed': "La copie n'a pas marché. Voici le lien\u00a0:",
	},
	'pt-br': {
		'nav.approach': 'Abordagem',
		'nav.agentica': 'Agentica',
		'nav.dtgen': 'DTGen',
		'nav.parcours': 'Trajetória',
		'nav.about': 'Sobre',
		'nav.contact': 'Contato',
		'links.library': 'Biblioteca',
		'links.charter': 'Política de uso de AI',
		'footer.rights': 'Todos os direitos reservados.',
		'consent.message':
			'Este site usa o Google Analytics para entender como é utilizado. Nenhum cookie de rastreamento até que você aceite.',
		'consent.accept': 'Aceitar',
		'consent.refuse': 'Recusar',
		'share.video': 'Compartilhar o vídeo',
		'share.presentation': 'Compartilhar a apresentação',
		'share.copied': 'Link copiado',
		'share.failed': 'A cópia não funcionou. Aqui está o link:',
	},
} as const satisfies Record<Locale, Partial<Record<string, string>>>;

export type UiKey = keyof (typeof ui)['en'];
