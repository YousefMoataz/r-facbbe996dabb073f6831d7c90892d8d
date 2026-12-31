// A coming piece with no id cannot be moved or renamed, because its bought piece would be lost.
export const wantedCode = ({ place, ids, change, link, usual }) => {
    const leaves = change === 'moved' || change === 'renamed';
    if (place === 'coming' && ids === 'none' && leaves) return 400;
    return usual;
};
