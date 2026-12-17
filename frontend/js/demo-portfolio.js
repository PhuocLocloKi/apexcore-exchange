import { SYMBOLS } from './config.js';

const holdings = [['BTC_USDT', .005], ['ETH_USDT', .02], ['BNB_USDT', .5]];
const cash = 1000;

export function demoPortfolio() {
  const allocations = holdings.map(([id, quantity]) => {
    const asset = SYMBOLS.find(item => item.id === id);
    return { symbol:asset.symbol, quantity, price:asset.price, value:asset.price*quantity };
  });
  allocations.push({symbol:'USDT',quantity:cash,price:1,value:cash});
  const total = allocations.reduce((sum,holding)=>sum+holding.value,0);
  return { allocations, total };
}
