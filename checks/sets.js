// A set needs 4 bolts and 4 nuts. First 4 bolts come, then 2 nuts. `count` is the number of complete sets after each arrival.
export const setsOk = ({ first, second }) => first.code === 200 && second.code === 200
    && first.count === 0 && second.count === 2 && second.state === 'WAITING';
