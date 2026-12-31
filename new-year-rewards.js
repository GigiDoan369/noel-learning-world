/* One-day New Year reward policy. Only newly earned currency is doubled. */
(function(g){
 const START=Date.parse('2027-01-01T07:00:00+07:00'),END=Date.parse('2027-01-01T22:00:00+07:00');
 const active=(now=Date.now())=>Number.isFinite(now)&&now>=START&&now<END;
 const multiplier=(now=Date.now())=>active(now)?2:1;
 function mark(s,id,level,now=Date.now()){if(!active(now))return;const k=String(id)+':'+level;const map=s.ny2027Rewards||(s.ny2027Rewards={});if(!active(map[k]))map[k]=now;}
 function markBest(s,id,score,now=Date.now()){const old=s.best?.[id]||0;for(const level of [80,100])if(old<level&&score>=level)mark(s,id,level,now);}
 function earned(s,id,level){return active(s?.ny2027Rewards?.[String(id)+':'+level]);}
 g.NLWNewYearRewards={START,END,active,multiplier,mark,markBest,earned};
})(globalThis);
