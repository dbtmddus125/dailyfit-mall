const FIT_ADMIN_KEY="dailyfit.denim.admin.v1";
const FIT_COLS=["허리","허벅지","밑위","총장"], FIT_SIZES=["S","M","L"];
const initialFit=()=>({rows:{S:[72,31,28,100],M:[76,32.5,29,101],L:[80,34,30,102]},enabled:true});
const validFit=x=>!!x&&typeof x.enabled==="boolean"&&FIT_SIZES.every(s=>Array.isArray(x.rows?.[s])&&x.rows[s].length===4&&x.rows[s].every(n=>typeof n==="number"&&Number.isFinite(n)&&n>0));
function readAdmin(){try{const x=JSON.parse(localStorage.getItem(FIT_ADMIN_KEY));if(x&&validFit(x.approved)&&validFit(x.draft)&&["작성 중","검수 대기","승인 완료","반려"].includes(x.status))return x;}catch{}return {approved:initialFit(),draft:initialFit(),status:"승인 완료",reason:"",version:1,history:[]};}
function writeAdmin(x){localStorage.setItem(FIT_ADMIN_KEY,JSON.stringify(x));}
