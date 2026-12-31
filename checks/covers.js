// Each stored cover row has the six payment fields and, when present, the paid piece's buy number.
const FIELDS = ['amount', 'date', 'pieceId', 'recordId', 'recordNumber', 'text'];
export const coversOk = ({ buyNumber, rows }) => {
    if (!Array.isArray(rows) || rows.length === 0) return false;
    const expected = buyNumber === undefined || buyNumber === '' ? FIELDS : [...FIELDS, 'buyNumber'];
    return rows.every((row) => {
        if (!row || typeof row !== 'object') return false;
        const keys = Object.keys(row).sort();
        if (JSON.stringify(keys) !== JSON.stringify([...expected].sort())) return false;
        return buyNumber === undefined || buyNumber === '' || row.buyNumber === buyNumber;
    });
};
