// The fields of the stored covers of a payment.
const FIELDS = ['amount', 'date', 'pieceId', 'recordId', 'recordNumber', 'text'];
export const coversOk = ({ rows }) => {
    const found = [...new Set(rows.flatMap((row) => Object.keys(row)))].sort();
    return JSON.stringify(found) === JSON.stringify(FIELDS);
};
