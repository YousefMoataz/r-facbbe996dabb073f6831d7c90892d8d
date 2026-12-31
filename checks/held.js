// A record takes 3 units, 2 of them arrive, and 1 is used. Then the record is removed.
export const heldOk = ({ use, before, remove, after }) => use.code === 200
    && before.onHand === 1 && before.held === 1
    && remove.code === 200 && after.onHand === 1 && after.held === 0;
