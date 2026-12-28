import stats from './agentica-stats.json';

/** Replaces `{tokenCount}` and `{adrCount}` with the current figures, so a text never keeps an old number. */
export const fillStats = (text: string) =>
	text.replace('{tokenCount}', String(stats.tokenCount)).replace('{adrCount}', String(stats.adrCount));
