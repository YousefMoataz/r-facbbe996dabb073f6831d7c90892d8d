// A kept piece of a cancelled record is saved three times: with a lower quantity, a lower price, and without its kept mark.
const SENT = ['quantity', 'price', 'mark'];
export const markOk = (writes) => writes.length === SENT.length
    && writes.every((w, i) => w.sent === SENT[i]
        && w.code === (i === 2 ? 200 : 400)
        && w.lost === 0 && w.kept === true && w.note === 'KEPT_ON_CANCEL');
