export const MATCH_ROUNDS=6;
export function roundLoadouts(chosen,number){return number%2===1?[...chosen]:[...chosen].reverse();}
export function matchScore(results){const wins=[0,0];for(const r of results){if(r.winner===0||r.winner===1)wins[r.winner]++;}return{wins,complete:results.length>=MATCH_ROUNDS,winner:results.length>=MATCH_ROUNDS?(wins[0]===wins[1]?null:wins[0]>wins[1]?0:1):null};}
