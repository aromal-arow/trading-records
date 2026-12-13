const round=n=>Math.round((n+Number.EPSILON)*100)/100;
function fee(v,d,sell){return round(d<'2024-10-01'?(sell?v*.00104053+14.75:v*.00119053):(Math.min(20,.03*v)+.0000307*v)*1.18+v*(sell?.001001:.001151)+(sell?4.13:0))}
const bf=r=>r.legacy_pnl!=null?0:r.buy_fee==null?fee(r.buy_price*r.qty,r.buy_date,false):Number(r.buy_fee);
const sf=r=>r.legacy_pnl!=null?0:r.sell_fee==null?fee(r.sell_price*r.qty,r.sell_date,true):Number(r.sell_fee);
const pnl=r=>r.legacy_pnl!=null?Number(r.legacy_pnl):round((r.sell_price-r.buy_price)*r.qty-bf(r)-sf(r));
function nextMonth(m){let [y,n]=m.split('-').map(Number);return n===12?`${y+1}-01`:`${y}-${String(n+1).padStart(2,'0')}`}
export {round,fee,bf,sf,pnl,nextMonth};
