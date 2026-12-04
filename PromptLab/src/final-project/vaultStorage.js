import promptCategories from './promptCategories.json';

const storageKey = 'prompt-lab:vault:v1';

export function readSavedPrompts() {
    try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return [];

        const ids = new Set();
        return saved.flatMap((record) => {
            const { id, draft, category } = record ?? {};
            const validDraft = ['role', 'task', 'format'].every((field) =>
                typeof draft?.[field] === 'string' && Boolean(draft[field].trim())
            );
            if (!Number.isSafeInteger(id) || id < 1 || ids.has(id) || !validDraft) return [];

            ids.add(id);
            return [{ id, draft, category: promptCategories.some((item) => item.id === category) ? category : '' }];
        });
    } catch {
        return [];
    }
}

export function writeSavedPrompts(prompts) {
    window.localStorage.setItem(storageKey, JSON.stringify(prompts));
}
