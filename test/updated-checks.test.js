import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answers } from '../lib/answers.js';
import { setsOk } from '../checks/sets.js';
import { heldOk } from '../checks/held.js';
import { markOk } from '../checks/mark.js';
import { coversOk } from '../checks/covers.js';
import { wantedCode } from '../checks/wanted.js';

const copy = (value) => structuredClone(value);

test('sets accepts today’s answers and rejects each wrong code, count, and state', () => {
    const { sets } = answers();
    assert.equal(setsOk(sets), true);
    for (const [arrival, field, wrong] of [
        ['first', 'code', 201], ['second', 'code', 201],
        ['first', 'count', 4], ['second', 'count', 4], ['second', 'state', 'READY'],
    ]) {
        const changed = copy(sets);
        changed[arrival][field] = wrong;
        assert.equal(setsOk(changed), false, `${arrival}.${field}`);
    }
});

test('held accepts today’s answers and rejects each wrong code or figure', () => {
    const { held } = answers();
    assert.equal(heldOk(held), true);
    for (const [part, field, wrong] of [
        ['use', 'code', 400], ['before', 'onHand', 0], ['before', 'held', 2],
        ['remove', 'code', 400], ['after', 'onHand', 2], ['after', 'held', 1],
    ]) {
        const changed = copy(held);
        changed[part][field] = wrong;
        assert.equal(heldOk(changed), false, `${part}.${field}`);
    }
});

test('mark accepts exactly the three current saves and rejects wrong values or order', () => {
    const { mark } = answers();
    assert.equal(markOk(mark), true);
    for (let i = 0; i < mark.length; i++) {
        for (const [field, wrong] of [
            ['sent', 'other'], ['code', mark[i].code === 200 ? 400 : 200],
            ['lost', 1], ['kept', false], ['note', 'OTHER'],
        ]) {
            const changed = copy(mark);
            changed[i][field] = wrong;
            assert.equal(markOk(changed), false, `save ${i} ${field}`);
        }
    }
    const old = copy(mark);
    old[2].code = 400;
    assert.equal(markOk(old), false);
    assert.equal(markOk(mark.slice(0, 2)), false);
    assert.equal(markOk([...mark, copy(mark[2])]), false);
    assert.equal(markOk([mark[1], mark[0], mark[2]]), false);
});

test('covers checks exact row fields and buy number, with and without a buy number', () => {
    const { covers } = answers();
    assert.equal(coversOk(covers), true);
    for (let i = 0; i < covers.rows.length; i++) {
        for (const field of ['amount', 'date', 'pieceId', 'recordId', 'recordNumber', 'text', 'buyNumber']) {
            const missing = copy(covers);
            delete missing.rows[i][field];
            assert.equal(coversOk(missing), false, `row ${i} missing ${field}`);
        }
        const changedBuyNumber = copy(covers);
        changedBuyNumber.rows[i].buyNumber = 'B-8';
        assert.equal(coversOk(changedBuyNumber), false, `row ${i} buyNumber value`);
        const extra = copy(covers);
        extra.rows[i].extra = true;
        assert.equal(coversOk(extra), false);
    }
    assert.equal(coversOk({ buyNumber: 'B-8', rows: covers.rows }), false);
    assert.equal(coversOk({ buyNumber: '', rows: covers.rows.map(({ buyNumber, ...row }) => row) }), true);
    assert.equal(coversOk({ rows: covers.rows.map(({ buyNumber, ...row }) => row) }), true);
    assert.equal(coversOk({ buyNumber: '', rows: covers.rows }), false);
    assert.equal(coversOk({ rows: [] }), false);
});

test('wanted refuses every coming, idless move or rename regardless of link', () => {
    for (const change of ['moved', 'renamed']) {
        for (const link of ['sent', 'left out']) {
            assert.equal(wantedCode({ place: 'coming', ids: 'none', change, link, usual: 200 }), 400);
            assert.equal(wantedCode({ place: 'coming', ids: 'none', change, link, usual: 400 }), 400);
        }
    }
});

test('wanted gives usual for every other combination', () => {
    for (const place of ['coming', 'shelf']) {
        for (const ids of ['none', 'own']) {
            for (const change of ['moved', 'renamed', 'swapped']) {
                if (place === 'coming' && ids === 'none' && (change === 'moved' || change === 'renamed')) continue;
                for (const link of ['sent', 'left out']) {
                    for (const usual of [200, 400]) {
                        assert.equal(wantedCode({ place, ids, change, link, usual }), usual);
                    }
                }
            }
        }
    }
});
