*{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:none}
html,body{margin:0;height:100%;background:#111;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#fff}
canvas{display:block}
#hud{position:fixed;inset:0;pointer-events:none;padding:env(safe-area-inset-top,0) env(safe-area-inset-right,0) env(safe-area-inset-bottom,0) env(safe-area-inset-left,0)}
#spd{position:absolute;left:50%;bottom:96px;transform:translateX(-50%);text-align:center;text-shadow:0 2px 8px #000a}
#spd b{font-size:38px;line-height:1}#spd small{display:block;font-size:11px;letter-spacing:2px;opacity:.8}#gear{font-size:20px;font-weight:700;color:#ff9933}
#rb{width:140px;height:6px;background:#fff3;border-radius:3px;margin:5px auto 0;overflow:hidden}#rf{height:100%;width:0;background:linear-gradient(90deg,#138808,#fff,#ff9933)}
#tm{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top,0));font-size:12px;line-height:1.5;background:#0006;padding:8px 12px;border-radius:10px;backdrop-filter:blur(6px)}
#msg{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:34px;font-weight:800;color:#ff4d3d;text-shadow:0 2px 10px #000;opacity:0;transition:opacity .3s}
.b{position:absolute;pointer-events:auto;background:#fff2;border:1px solid #fff4;border-radius:50%;width:68px;height:68px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;backdrop-filter:blur(6px);color:#fff}
.b.on{background:#fff6}#bl{left:12px;bottom:18px}#br{left:90px;bottom:18px}#gas{right:12px;bottom:18px;width:82px;height:82px;background:#13880855}#brk{right:104px;bottom:18px;background:#ef444455}#hn{right:14px;bottom:112px;width:54px;height:54px;background:#ff993355}
#ob{right:14px;bottom:176px;width:54px;height:54px;background:#3b82f655;font-size:9px}#pn{right:76px;bottom:112px;width:54px;height:54px;background:#ef444488;font-size:9px;display:none}
#top{position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0));display:flex;gap:8px;pointer-events:auto}
#top button{background:#0007;color:#fff;border:1px solid #fff3;border-radius:10px;padding:8px 12px;font-size:12px}
#mm{position:absolute;right:12px;top:calc(56px + env(safe-area-inset-top,0));width:90px;height:90px;background:#0006;border-radius:50%}#vg{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 55%,rgba(20,8,0,.5))}#fl{position:fixed;inset:0;pointer-events:none;background:rgba(255,30,0,.45);opacity:0;transition:opacity .4s}
#ov{position:fixed;inset:0;background:radial-gradient(circle at 50% 40%,#1a1208,#000);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;z-index:5}
#ov h1{font-size:34px;margin:0 0 6px;letter-spacing:2px}#ov p{opacity:.85;max-width:430px;font-size:14px;line-height:1.6}
.flag{width:120px;height:6px;background:linear-gradient(90deg,#ff9933 33%,#fff 33% 66%,#138808 66%);margin:10px auto;border-radius:3px}
#go{display:none;background:#ff9933;color:#111;border:0;border-radius:30px;padding:14px 44px;font-size:18px;font-weight:700;margin-top:10px}
.sp{width:34px;height:34px;border:4px solid #fff3;border-top-color:#ff9933;border-radius:50%;animation:s 1s linear infinite;margin:14px auto}@keyframes s{to{transform:rotate(360deg)}}

#pn{bottom:176px!important}
#stars{position:absolute;right:14px;top:calc(158px + env(safe-area-inset-top,0));font-size:20px;color:#ffd24a;text-shadow:0 2px 6px #000;letter-spacing:2px}
#nitrow{position:absolute;left:50%;bottom:86px;transform:translateX(-50%);width:100px;height:5px;background:#fff3;border-radius:3px;overflow:hidden}#nf{height:100%;width:100%;background:linear-gradient(90deg,#38bdf8,#a78bfa)}
#ph{left:12px;bottom:96px;width:54px;height:54px;font-size:26px;background:#10b98188}
#jp{right:138px;bottom:112px;width:54px;height:54px;font-size:9px}#nt{right:76px;bottom:112px;width:54px;height:54px;font-size:9px;background:#38bdf866}
#phone{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#000a;z-index:8}
#pw{width:min(320px,92vw);max-height:94vh;overflow:auto;background:#111827;border:3px solid #374151;border-radius:34px;padding:18px;text-align:center}
#pscr{font-size:30px;min-height:46px;letter-spacing:3px;background:#0b1220;border-radius:12px;padding:6px;margin-bottom:6px}#pmsg{font-size:12px;opacity:.85;min-height:16px;margin-bottom:8px}
#pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#pad button{height:52px;border-radius:50%;border:0;background:#1f2937;color:#fff;font-size:22px}
#pcall{margin-top:10px;width:100%;height:54px;border:0;border-radius:30px;background:#16a34a;color:#fff;font-size:18px;font-weight:700}#pclose{margin-top:8px;background:none;border:0;color:#9ca3af;font-size:14px}
#hints{margin-top:8px;font-size:11px;line-height:1.7;opacity:.8;text-align:left}
#garage{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);display:none;background:#111827ee;border:2px solid #374151;border-radius:16px;padding:16px;z-index:8;font-size:14px}#garage label{display:block;margin:10px 0}#garage button{background:#ff9933;border:0;border-radius:20px;padding:8px 22px;font-weight:700}

#joy{position:absolute;left:14px;bottom:14px;width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);pointer-events:auto;backdrop-filter:blur(6px)}
#knob{position:absolute;left:36px;top:36px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.5);pointer-events:none}
#ph{bottom:134px!important}
#sl{position:fixed;inset:0;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 0deg at 50% 58%,rgba(255,255,255,0) 0 4deg,rgba(255,255,255,.09) 4deg 5deg);-webkit-mask-image:radial-gradient(circle at 50% 58%,transparent 38%,#000 85%);mask-image:radial-gradient(circle at 50% 58%,transparent 38%,#000 85%)}
#hud{visibility:hidden}body.ready #hud{visibility:visible}

#phone{inset:auto!important;right:8px!important;top:calc(58px + env(safe-area-inset-top,0))!important;left:auto!important;background:none!important;align-items:flex-start;justify-content:flex-end;pointer-events:none}
#pw{pointer-events:auto;width:176px;max-height:calc(100vh - 80px);padding:10px;border-radius:20px;font-size:11px;background:rgba(17,24,39,.95);border:2px solid #374151}
#pscr{font-size:20px;min-height:30px;padding:3px;border-radius:8px;margin-bottom:4px}#pad{gap:5px}#pad button{height:34px;font-size:16px}
#pcall{margin-top:6px;height:36px;font-size:14px}#pclose{margin-top:4px;font-size:12px}#pdesc{font-size:11px;line-height:1.35;min-height:30px;color:#fbbf24;margin:4px 0}
#hints{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;max-height:110px;overflow:auto;opacity:1}.chip{background:#1f2937;color:#e5e7eb;border:0;border-radius:10px;padding:3px 7px;font-size:10px}
#top{flex-wrap:wrap;justify-content:flex-end;max-width:72vw}
#rot{display:none;position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:7;background:rgba(0,0,0,.75);border:1px solid #fff4;border-radius:12px;padding:8px 12px;font-size:12px;text-align:center;max-width:88vw}#rot button{margin-left:8px;background:#ff9933;border:0;border-radius:10px;padding:3px 10px;font-weight:700}
@media (orientation:portrait) and (pointer:coarse){#rot{display:block}}#rot.hide{display:none!important}
@media (orientation:landscape) and (max-height:480px){#tm{font-size:10px;padding:5px 8px}#mm{width:72px;height:72px;top:46px}#stars{top:126px}#spd b{font-size:30px}#spd{bottom:72px}#rb{width:110px}#phone{top:46px!important}}
#hpw{position:absolute;left:12px;top:calc(124px + env(safe-area-inset-top,0));width:120px;height:7px;background:rgba(255,255,255,.2);border-radius:4px;overflow:hidden}#hpf{height:100%;width:100%;background:linear-gradient(90deg,#ef4444,#facc15,#4ade80)}
body.easy #gas{width:98px;height:98px}body.easy #brk{width:82px;height:82px}body.easy #joy{width:128px;height:128px}body.easy #knob{left:44px;top:44px}
#evb{position:absolute;left:50%;top:calc(10px + env(safe-area-inset-top,0));transform:translateX(-50%);display:none;background:rgba(0,0,0,.6);padding:7px 16px;border-radius:14px;font-size:14px;font-weight:700;white-space:nowrap;border:1px solid rgba(255,255,255,.25)}
#drift{position:absolute;left:50%;top:calc(56px + env(safe-area-inset-top,0));transform:translateX(-50%);font-size:22px;font-weight:800;color:#fbbf24;text-shadow:0 2px 8px #000;white-space:nowrap}
#evres{position:absolute;left:50%;top:32%;transform:translateX(-50%);display:none;background:rgba(0,0,0,.78);padding:16px 30px;border-radius:18px;text-align:center;font-size:16px;border:1px solid rgba(255,255,255,.3);line-height:1.6}
#shop{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);display:none;z-index:9;width:min(420px,92vw);max-height:88vh;overflow:auto;background:rgba(17,24,39,.97);border:2px solid #374151;border-radius:18px;padding:14px;font-size:14px}
#shoph{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}#shoph button{background:none;border:0;color:#fff;font-size:20px}#shopt{color:#fbbf24;font-weight:700;margin-bottom:8px}
.sr{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #1f2937}.sr button{background:#ff9933;border:0;border-radius:12px;padding:6px 14px;font-weight:700;color:#111}.sr button:disabled{background:#374151;color:#9ca3af}
#mm{pointer-events:auto}
#rc{position:absolute;right:12px;top:calc(10px + env(safe-area-inset-top,0));display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;max-width:78vw}
#rc #top{position:static;flex-wrap:wrap;justify-content:flex-end;max-width:100%;gap:5px;pointer-events:auto}
#rc #top button{padding:6px 9px;font-size:11px}
#rc #mm{position:static;pointer-events:auto}
#rc #stars{position:static}
