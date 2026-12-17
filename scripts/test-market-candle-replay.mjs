import assert from 'node:assert/strict';
import { test } from 'node:test';
import { candleHeight, candleReplay, makeCandleTape } from '../frontend/src/engines/market-candle-data.mjs';

function valid(candle) {
  assert(Object.values(candle).every(Number.isFinite));
  assert(candle.high >= Math.max(candle.open,candle.close));
  assert(candle.low <= Math.min(candle.open,candle.close));
  assert(candle.volume >= 0);
}

test('the scripted tape contains advances, declines and dojis with valid price and volume', () => {
  const tape = makeCandleTape();
  const directions = new Set();
  for (const [i, ticks] of tape.entries()) {
    let previous = ticks[0];
    for (const candle of ticks) {
      valid(candle);
      assert(candle.high >= previous.high && candle.low <= previous.low);
      assert(candle.volume >= previous.volume);
      directions.add(Math.sign(candle.close-candle.open));
      previous = candle;
    }
    assert.equal(previous.close,tape[(i+1)%tape.length][0].open);
  }
  assert.deepEqual(directions,new Set([-1,0,1]));
});

test('rendered OHLC stays valid, previous bars stay fixed and rollover advances by one slot', () => {
  const tape = makeCandleTape(7);
  const replay = candleReplay(tape,16,27);
  replay.update(0);
  const closed = replay.window.at(-2);
  const saved = {...closed};
  for (let i=0; i<199; i++) {
    assert.equal(replay.update(.016),false);
    valid(replay.forming);
    assert.equal(replay.window.at(-2),closed);
  }
  assert.equal(replay.update(.02),true);
  assert.equal(replay.index,28);
  assert(replay.shift > 0 && replay.shift < 1);
  assert.deepEqual(replay.window.at(-2),tape[27].at(-1));
  assert.equal(replay.window.at(-2).close,replay.forming.open);
  assert.deepEqual(closed,saved);
});

test('a minimum visible doji stays inside its wick and centered at open', () => {
  const shape = candleHeight({open:40,high:40,low:40,close:40},.2,.025,{});
  assert.equal(shape.direction,0);
  assert.equal(shape.center,8);
  assert.equal(shape.body,.025);
  assert(Math.abs(shape.wick-shape.body)<1e-10);
});
