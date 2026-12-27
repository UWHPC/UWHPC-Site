// Shared rules, inlined into every page. Page-specific rules live with their route.
export const styles = `
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;min-height:100svh;display:flex;flex-direction:column;background:#111;color:#ededed;font:400 1.0625rem/1.6 "Helvetica Neue",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3,p,figure{margin:0}
h1,h2,h3{font-weight:400;letter-spacing:-.02em;line-height:1.3}
p{color:#b4b4b4;text-wrap:pretty}
p+p{margin-top:1.3em}
a{color:inherit;text-decoration:none}
a:hover{color:#fff;text-decoration:underline #cd393c 2px;text-underline-offset:.3em}
a:focus-visible{outline:2px solid #cd393c;outline-offset:4px}
main a{color:#ededed;text-decoration:underline #cd393c 1px;text-underline-offset:.3em}
header,footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 32px;padding-inline:32px}
header{padding-block:22px;font-size:1rem}
nav{display:flex;gap:30px}
nav a{color:#b4b4b4;padding-block:8px}
nav a:hover{color:#fff;text-decoration:none}
nav a[aria-current]{color:#fff;text-decoration:underline #cd393c 1px;text-underline-offset:.4em}
.brand{padding-block:8px;letter-spacing:-.02em}
.brand:hover{text-decoration:none}
.brand span{color:#cd393c}
main{flex:1;padding:0 32px 128px}
.intro{max-width:560px;margin:auto;padding:136px 0 112px;text-align:center}
.intro p{text-wrap:balance}
h1{font-size:2.5625rem;margin:0 -80px 32px}
section{max-width:560px;margin:auto}
section+section{margin-top:88px}
h2{font-size:1.6875rem;margin-bottom:18px}
h2 a:hover{color:#cd393c;text-decoration:underline 1px}
.head{display:flex;justify-content:space-between;align-items:baseline;gap:24px;margin-bottom:18px}
.head h2{margin:0}
.head>a{font-size:.9375rem;color:#999;text-decoration:none}
.head>a:hover{color:#fff;text-decoration:underline #cd393c 1px}
.now{color:#ededed}
.muted{color:#999}
.sponsors{max-width:704px;text-align:center}
.sponsors p{margin-bottom:32px;text-wrap:balance}
.logos{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:48px 88px;padding:64px 38px;background:#1a1a1a}
.logos a{display:grid}
.logos:has(a:nth-child(4)){column-gap:40px}
.logos:has(a:nth-child(4)) a{flex:0 0 172px;place-items:center}
.logos img{display:block;width:var(--w);height:auto;opacity:.58;transition:opacity .15s}
.logos a:hover img{opacity:.9}
footer{padding-block:32px;font-size:.875rem;color:#999}
footer{align-items:baseline}
footer span{line-height:1.8}
footer span a{text-decoration:underline #555 1px;text-underline-offset:.3em}
footer div{display:flex;flex-wrap:wrap;gap:0 24px}
footer div a{padding-block:6px}
@media(max-width:760px){
header{padding-block:14px}
header,footer{padding-inline:20px}
nav{width:100%;justify-content:space-between;gap:8px;font-size:.9375rem}
main{padding:0 20px 72px}
.intro{padding:72px 0}
h1{font-size:2.0625rem;margin:0 0 24px}
h2{font-size:1.5rem;margin-bottom:14px}
.head{margin-bottom:14px}
section+section{margin-top:64px}
.logos,.logos:has(a:nth-child(4)){padding:44px 20px;gap:36px 48px}
.logos:has(a:nth-child(4)){column-gap:24px}
.logos:has(a:nth-child(4)) a{flex-basis:130px}
.logos img{width:calc(var(--w)*.8)}
footer{padding-block:28px;flex-direction:column;align-items:flex-start}
}
`.replaceAll("\n", "");
