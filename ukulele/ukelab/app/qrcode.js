// 나누기를 누를 때만 받는 작은 파일. qrcode-generator (MIT, © 2009 Kazuhiko Arase)
import qrcode from 'qrcode-generator';
globalThis.UkeQr = (t) => { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return { n, d }; };
