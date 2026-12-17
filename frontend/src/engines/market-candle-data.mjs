const tickSeconds = .2;
const ticksPerCandle = 16;
const levels = [46,50,56,57,53,52,53,48,43,42,45,45,51,57,54,60,62,58,54,55,51,47,42,40,46,48,52,46];
const path = [0,.19,-.28,.36,.57,.27,-.1,.17,.74,.52,1.15,.82,.96,1.04,1,1];
const indexAt = (index, size) => ((index % size) + size) % size;

// The tape is cyclic at a price boundary. Each tick is a fixed print in arbitrary demo units.
export function makeCandleTape(phase = 0) {
  return levels.map((open, index) => {
    const close = levels[(index + 1) % levels.length];
    const track = (index + phase) % path.length;
    let high = open, low = open, volume = 0;
    const ticks = [{open, high, low, close:open, volume}];
    for (let step = 0; step < ticksPerCandle; step++) {
      const isClose = step >= ticksPerCandle - 3;
      const wiggle = Math.sin(step * 1.61 + track) * (1.2 + track % 4 * .48);
      const price = isClose ? close : open + (close-open)*path[step] + wiggle;
      high = Math.max(high, price);
      low = Math.min(low, price);
      volume += 1 + Math.abs(price - ticks.at(-1).close) * (2 + track % 4);
      ticks.push({open, high, low, close:price, volume});
    }
    return ticks;
  });
}

export function candleReplay(tape, count, offset) {
  const window = Array.from({length:count}, () => null);
  const forming = {open:0, high:0, low:0, close:0, volume:0};
  let index = -Infinity, tick = -1, elapsed = 0, shift = 0;
  return {
    window, forming,
    get shift() { return shift; },
    get index() { return index; },
    get tick() { return tick; },
    update(dt) {
      elapsed += dt;
      const clock = elapsed / tickSeconds;
      const nextIndex = offset + Math.floor(clock / ticksPerCandle);
      const nextTick = Math.floor(clock % ticksPerCandle);
      const rolled = index !== nextIndex;
      const ticks = tape[indexAt(nextIndex, tape.length)];
      if (rolled) {
        for (let i = 0; i < count - 1; i++) {
          window[i] = tape[indexAt(nextIndex-count+1+i, tape.length)].at(-1);
        }
        window[count-1] = forming;
        shift = Number.isFinite(index) ? shift+1 : 0;
        Object.assign(forming, ticks[nextTick]);
        index = nextIndex;
      }
      tick = nextTick;
      const target = ticks[tick];
      const weight = 1 - Math.exp(-dt / .145);
      for (const field of ['high','low','close','volume']) {
        forming[field] += (target[field] - forming[field])*weight;
      }
      shift *= Math.exp(-dt / .17);
      return rolled;
    }
  };
}

export function candleHeight({open, high, low, close}, scale, minimum, result) {
  const top = Math.max(open,close)*scale;
  const bottom = Math.min(open,close)*scale;
  result.center = (top+bottom)/2;
  result.body = Math.max(minimum,top-bottom);
  const wickTop = Math.max(high*scale,result.center+result.body/2);
  const wickBottom = Math.min(low*scale,result.center-result.body/2);
  result.wickCenter = (wickTop+wickBottom)/2;
  result.wick = wickTop-wickBottom;
  result.direction = Math.sign(close-open);
  return result;
}
