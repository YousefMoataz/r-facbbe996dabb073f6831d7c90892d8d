import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answers } from '../lib/answers.js';
import { heldOk } from '../checks/held.js';
import { wantedCode } from '../checks/wanted.js';

test('held: units still held after the removal are not right', () => {
    const { held } = answers();
    assert.equal(heldOk({ ...held, after: { onHand: 1, held: 1 } }), false);
});

test('wanted: every other piece gets the usual code', () => {
    for (const usual of [200, 400]) {
        assert.equal(wantedCode({ place: 'shelf', ids: 'none', change: 'moved', link: 'left out', usual }), usual);
        assert.equal(wantedCode({ place: 'coming', ids: 'own', change: 'renamed', link: 'sent', usual }), usual);
        assert.equal(wantedCode({ place: 'coming', ids: 'none', change: 'swapped', link: 'left out', usual }), usual);
    }
});
