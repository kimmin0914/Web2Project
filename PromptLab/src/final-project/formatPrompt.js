export default function formatPrompt({ role, task, format }) {
    return [
        '[역할]',
        role ? '당신은 ' + role + ' 역할을 맡습니다.' : '역할을 입력해 주세요.',
        '',
        '[수행할 작업]',
        task || '수행할 작업을 입력해 주세요.',
        '',
        '[출력 형식]',
        format || '출력 형식을 입력해 주세요.',
    ].join('\n');
}
