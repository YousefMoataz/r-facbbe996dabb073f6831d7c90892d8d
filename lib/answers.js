// Recorded answers of the service, as it answers today. They are right. See CONTRACT.md. Do not change this file.
export const answers = () => ({
    sets: {
        first: { code: 200, count: 0, state: 'WAITING' }, // 4 bolts came
        second: { code: 200, count: 2, state: 'WAITING' }, // then 2 nuts
    },
    held: {
        use: { code: 200 },
        before: { onHand: 1, held: 1 },
        remove: { code: 200 },
        after: { onHand: 1, held: 0 },
    },
    mark: [
        { sent: 'quantity', code: 400, lost: 0, kept: true, note: 'KEPT_ON_CANCEL' },
        { sent: 'price', code: 400, lost: 0, kept: true, note: 'KEPT_ON_CANCEL' },
        { sent: 'mark', code: 200, lost: 0, kept: true, note: 'KEPT_ON_CANCEL' },
    ],
    covers: {
        buyNumber: 'B-7',
        rows: [
            { amount: 114, pieceId: 'p1', date: '2026-02-01', text: 'thing', recordId: 'r2', recordNumber: 'N-2', buyNumber: 'B-7' },
            { amount: 114, pieceId: 'p1', date: '2026-02-01', text: 'thing', recordId: 'r2', recordNumber: 'N-2', buyNumber: 'B-7' },
        ],
    },
});
