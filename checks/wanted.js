// The code a save must be answered with. `usual` is the code this change gets on every other piece.
export const wantedCode = ({ place, ids, change, link, usual }) => {
    const leaves = change === 'moved' || change === 'renamed';
    if (place === 'coming' && ids === 'none' && leaves) return link === 'sent' ? 400 : 200;
    return usual;
};
