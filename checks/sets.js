// A set needs 4 bolts and 4 nuts. First 4 bolts come, then 2 nuts. `count` is the count of the set after each arrival.
export const setsOk = ({ first, second }) => first.code === 200 && second.code === 200
    && first.count === 4 && second.count === 4 && second.state === 'WAITING';
