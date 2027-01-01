/* Agora Arcade · custom question sets
 *
 * Teachers build a question set at questions.html. The whole set travels inside the
 * game link (after "#qset="), so nothing is stored on a server and no account is needed.
 * A game that supports custom questions loads this file, then asks
 * AgoraQuestions.current() for the set (null when the link has none).
 *
 * Links can hold any mix of:
 *   lib=id,id   sets from the question library (agora-sets.js, loaded only when needed)
 *   qset=...    the teacher's own questions, packed into the link
 *   mix=1       also use the game's built-in questions, about half the time
 *
 * Set format (after unpacking):
 *   { title, subject, grade, questions: [ { q, a, wrong: [1-3 strings], hint, ex } ] }
 *
 * Includes LZ-String 1.5.0 (MIT License, Copyright (c) 2013 pieroxy) for short links.
 */
(function () {
  "use strict";
  var LZ = (function () { var LZString=function(){var r=String.fromCharCode,o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",e={};function t(r,o){if(!e[r]){e[r]={};for(var n=0;n<r.length;n++)e[r][r.charAt(n)]=n}return e[r][o]}var i={compressToBase64:function(r){if(null==r)return"";var n=i._compress(r,6,function(r){return o.charAt(r)});switch(n.length%4){default:case 0:return n;case 1:return n+"===";case 2:return n+"==";case 3:return n+"="}},decompressFromBase64:function(r){return null==r?"":""==r?null:i._decompress(r.length,32,function(n){return t(o,r.charAt(n))})},compressToUTF16:function(o){return null==o?"":i._compress(o,15,function(o){return r(o+32)})+" "},decompressFromUTF16:function(r){return null==r?"":""==r?null:i._decompress(r.length,16384,function(o){return r.charCodeAt(o)-32})},compressToUint8Array:function(r){for(var o=i.compress(r),n=new Uint8Array(2*o.length),e=0,t=o.length;e<t;e++){var s=o.charCodeAt(e);n[2*e]=s>>>8,n[2*e+1]=s%256}return n},decompressFromUint8Array:function(o){if(null==o)return i.decompress(o);for(var n=new Array(o.length/2),e=0,t=n.length;e<t;e++)n[e]=256*o[2*e]+o[2*e+1];var s=[];return n.forEach(function(o){s.push(r(o))}),i.decompress(s.join(""))},compressToEncodedURIComponent:function(r){return null==r?"":i._compress(r,6,function(r){return n.charAt(r)})},decompressFromEncodedURIComponent:function(r){return null==r?"":""==r?null:(r=r.replace(/ /g,"+"),i._decompress(r.length,32,function(o){return t(n,r.charAt(o))}))},compress:function(o){return i._compress(o,16,function(o){return r(o)})},_compress:function(r,o,n){if(null==r)return"";var e,t,i,s={},u={},a="",p="",c="",l=2,f=3,h=2,d=[],m=0,v=0;for(i=0;i<r.length;i+=1)if(a=r.charAt(i),Object.prototype.hasOwnProperty.call(s,a)||(s[a]=f++,u[a]=!0),p=c+a,Object.prototype.hasOwnProperty.call(s,p))c=p;else{if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++),s[p]=f++,c=String(a)}if(""!==c){if(Object.prototype.hasOwnProperty.call(u,c)){if(c.charCodeAt(0)<256){for(e=0;e<h;e++)m<<=1,v==o-1?(v=0,d.push(n(m)),m=0):v++;for(t=c.charCodeAt(0),e=0;e<8;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}else{for(t=1,e=0;e<h;e++)m=m<<1|t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t=0;for(t=c.charCodeAt(0),e=0;e<16;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1}0==--l&&(l=Math.pow(2,h),h++),delete u[c]}else for(t=s[c],e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;0==--l&&(l=Math.pow(2,h),h++)}for(t=2,e=0;e<h;e++)m=m<<1|1&t,v==o-1?(v=0,d.push(n(m)),m=0):v++,t>>=1;for(;;){if(m<<=1,v==o-1){d.push(n(m));break}v++}return d.join("")},decompress:function(r){return null==r?"":""==r?null:i._decompress(r.length,32768,function(o){return r.charCodeAt(o)})},_decompress:function(o,n,e){var t,i,s,u,a,p,c,l=[],f=4,h=4,d=3,m="",v=[],g={val:e(0),position:n,index:1};for(t=0;t<3;t+=1)l[t]=t;for(s=0,a=Math.pow(2,2),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;c=r(s);break;case 2:return""}for(l[3]=c,i=c,v.push(c);;){if(g.index>o)return"";for(s=0,a=Math.pow(2,d),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;switch(c=s){case 0:for(s=0,a=Math.pow(2,8),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 1:for(s=0,a=Math.pow(2,16),p=1;p!=a;)u=g.val&g.position,g.position>>=1,0==g.position&&(g.position=n,g.val=e(g.index++)),s|=(u>0?1:0)*p,p<<=1;l[h++]=r(s),c=h-1,f--;break;case 2:return v.join("")}if(0==f&&(f=Math.pow(2,d),d++),l[c])m=l[c];else{if(c!==h)return null;m=i+i.charAt(0)}v.push(m),l[h++]=i+m.charAt(0),i=m,0==--f&&(f=Math.pow(2,d),d++)}}};return i}();"function"==typeof define&&define.amd?define(function(){return LZString}):"undefined"!=typeof module&&null!=module?module.exports=LZString:"undefined"!=typeof angular&&null!=angular&&angular.module("LZString",[]).factory("LZString",function(){return LZString});; return LZString; })();

  var LIMITS = { questions: 100, q: 300, a: 120, hint: 200, ex: 300, title: 80, subject: 40, grade: 20 };

  var GAMES = [
    { id: "critters", name: "Scholar Critters", href: "scholar-critters.html", min: 4,
      blurb: "Every attack and every catch asks one of your questions." },
    { id: "ccq", name: "Four Score", href: "capitol-clues-quick-pick.html", min: 3, max: 20,
      blurb: "A fast, timed round of up to 20 of your questions, with an optional hint button and a no-timer choice." },
    { id: "ntl", name: "Name That Leader", href: "name-that-leader.html", min: 3,
      blurb: "2 to 6 teams race to answer on a big screen. Fewer clues used means more points." },
    { id: "cts", name: "Claim the States", href: "claim-the-states.html", min: 4,
      blurb: "Groups answer your questions to attack, trade for discounts and more. For longer games, save this link and use it each day." },
    { id: "eagles", name: "Eagles and Elephants", href: "eagles-and-elephants.html", min: 4,
      blurb: "Your questions earn money, troops and backup in a strategy game. For longer games, save this link and use it each day." },
    { id: "mythkeep", name: "Mythkeep", href: "mythkeep.html", min: 4,
      blurb: "Your questions earn gold to build a stronghold and lead a hero." },
    { id: "standto", name: "Stand To", href: "stand-to.html", min: 4,
      blurb: "Your questions unlock weapons and earn supplies in a World War I trench game." }
  ];

  function str(v, max) {
    return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
  }

  /* Cleans a set: trims text, drops blank or broken questions, removes duplicate choices. */
  function normalize(set) {
    set = set || {};
    var out = {
      title: str(set.title, LIMITS.title) || "My questions",
      subject: str(set.subject, LIMITS.subject),
      grade: str(set.grade, LIMITS.grade),
      questions: []
    };
    (Array.isArray(set.questions) ? set.questions : []).forEach(function (x) {
      if (!x) return;
      var q = str(x.q, LIMITS.q), a = str(x.a, LIMITS.a);
      if (!q || !a) return;
      var seen = {}; seen[a.toLowerCase()] = 1;
      var wrong = (Array.isArray(x.wrong) ? x.wrong : []).map(function (w) { return str(w, LIMITS.a); })
        .filter(function (w) { var k = w.toLowerCase(); if (!w || seen[k]) return false; seen[k] = 1; return true; })
        .slice(0, 3);
      if (!wrong.length) return;
      out.questions.push({ q: q, a: a, wrong: wrong, hint: str(x.hint, LIMITS.hint), ex: str(x.ex, LIMITS.ex) });
    });
    out.questions = out.questions.slice(0, LIMITS.questions);
    return out;
  }

  /* Compact array form keeps links short: [1, title, subject, grade, [[q, a, [wrong], hint, ex], ...]] */
  function pack(set) {
    var s = normalize(set);
    var arr = [1, s.title, s.subject, s.grade, s.questions.map(function (x) {
      var row = [x.q, x.a, x.wrong];
      if (x.hint || x.ex) row.push(x.hint);
      if (x.ex) row.push(x.ex);
      return row;
    })];
    return LZ.compressToEncodedURIComponent(JSON.stringify(arr));
  }

  function unpack(code) {
    try {
      var json = LZ.decompressFromEncodedURIComponent(String(code || ""));
      if (!json) return null;
      var arr = JSON.parse(json);
      if (!Array.isArray(arr) || arr[0] !== 1 || !Array.isArray(arr[4])) return null;
      var set = normalize({ title: arr[1], subject: arr[2], grade: arr[3], questions: arr[4].map(function (r) {
        return Array.isArray(r) ? { q: r[0], a: r[1], wrong: r[2], hint: r[3], ex: r[4] } : null;
      }) });
      return set.questions.length ? set : null;
    } catch (e) { return null; }
  }

  function codeFromHash(hash) {
    var h = String(hash || "").replace(/^#/, "");
    var parts = h.split("&");
    for (var i = 0; i < parts.length; i++) if (parts[i].indexOf("qset=") === 0) return parts[i].slice(5);
    return "";
  }

  function hashPart(name, hash) {
    var h = String(hash == null ? location.hash : hash).replace(/^#/, "").split("&");
    for (var i = 0; i < h.length; i++) if (h[i].indexOf(name + "=") === 0) return h[i].slice(name.length + 1);
    return "";
  }
  function libIds(hash) { return hashPart("lib", hash).split(",").filter(function (x) { return /^[\w-]+$/.test(x); }); }
  /* The library file is large, so games only load it when the link asks for a library set. */
  if (libIds().length && !window.AGORA_SETS && document.readyState === "loading") document.write('<script src="agora-sets.js"><\/script>');

  function game(id) { return GAMES.filter(function (g) { return g.id === id; })[0] || null; }

  /* Link that opens a game with this set. base = page the link is relative to. */
  function linkFor(gameId, set, base) {
    var g = game(gameId); if (!g) return "";
    var u = new URL(g.href, base || location.href);
    u.search = ""; u.hash = "qset=" + pack(set);
    return u.href;
  }
  /* Link for a choice made on questions.html: { lib: [ids], own: set or null, mix: true/false } */
  function pickHash(pick) {
    var p = [];
    if (pick.lib && pick.lib.length) p.push("lib=" + pick.lib.join(","));
    if (pick.mix) p.push("mix=1");
    if (pick.own && pick.own.questions.length) p.push("qset=" + pack(pick.own));
    return p.join("&");
  }
  function pickLink(gameId, pick, base) {
    var g = game(gameId); if (!g) return "";
    var u = new URL(g.href, base || location.href);
    u.search = ""; u.hash = pickHash(pick);
    return u.href;
  }
  /* Opens questions.html with this game and its current choices already filled in. */
  function changeLink() {
    var here = location.pathname.split("/").pop(), g = GAMES.filter(function (x) { return x.href === here || x.href === here + ".html"; })[0];
    var u = new URL("questions.html", location.href);
    u.search = ""; u.hash = (g ? "game=" + g.id + "&" : "") + location.hash.replace(/^#/, "");
    return u.href;
  }
  function editLink(set, base) {
    var u = new URL("questions.html", base || location.href);
    u.search = ""; u.hash = "qset=" + pack(set);
    return u.href;
  }

  var cached;
  function current() {
    if (cached !== undefined) return cached;
    var own = unpack(codeFromHash(location.hash)), ids = libIds(), parts = [];
    ids.forEach(function (id) {
      var s = (window.AGORA_SETS || []).filter(function (x) { return x.id === id; })[0];
      if (s) parts.push({ title: s.title, subject: s.subject, grade: s.grade, questions: s.questions.map(function (r) { return { q: r[0], a: r[1], wrong: r[2].slice(0, 3), hint: r[3] || "", ex: r[4] || "" }; }) });
    });
    if (own) parts.push(own);
    if (!parts.length) return (cached = null);
    var same = function (k) { return parts.every(function (p) { return p[k] === parts[0][k]; }) ? parts[0][k] : ""; };
    cached = { title: parts.length === 1 ? parts[0].title : parts.length + " question sets", subject: same("subject"), grade: same("grade"),
      questions: [].concat.apply([], parts.map(function (p) { return p.questions; })), mix: hashPart("mix") === "1" };
    return cached;
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* Should the next question come from the chosen sets? Always, unless the game's own questions are mixed in. */
  function useOwn() { var s = current(); return !!s && (!s.mix || Math.random() < 0.5); }

  /* Endless shuffled deck: goes through every question before repeating. */
  function deck(set) {
    set = set || current(); if (!set) return null;
    var pile = [], last = null;
    return {
      set: set,
      next: function () {
        if (!pile.length) { pile = shuffle(set.questions); if (pile.length > 1 && pile[pile.length - 1] === last) pile.unshift(pile.pop()); }
        last = pile.pop();
        return { q: last.q, a: last.a, wrong: last.wrong.slice(), opts: shuffle([last.a].concat(last.wrong)), hint: last.hint, ex: last.ex };
      }
    };
  }

  /* A slim bar at the top of a game saying custom questions are on. */
  function banner() {
    var set = current(); if (!set || window.AGORA_NO_BAR || document.getElementById("aq-bar")) return;
    var bar = document.createElement("div");
    bar.id = "aq-bar";
    bar.setAttribute("role", "status");
    bar.style.cssText = "background:#14233f;color:#fbf6ea;font:600 15px/1.35 'Atkinson Hyperlegible','Segoe UI',system-ui,sans-serif;padding:8px 14px;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;justify-content:center;position:relative;z-index:50";
    var label = document.createElement("span");
    label.textContent = "Custom questions: " + set.title + " · " + set.questions.length + " question" + (set.questions.length === 1 ? "" : "s") + (set.mix ? " + this game's built-in questions" : "");
    var edit = document.createElement("a");
    edit.href = changeLink(); edit.textContent = "Change questions"; edit.target = "_blank"; edit.rel = "noopener";
    edit.style.cssText = "color:#e3b04b";
    var off = document.createElement("a");
    off.href = location.pathname + location.search; off.textContent = "Use regular questions";
    off.style.cssText = "color:#e3b04b";
    off.addEventListener("click", function (e) { e.preventDefault(); location.replace(location.pathname + location.search); });
    bar.appendChild(label); bar.appendChild(edit); bar.appendChild(off);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
  /* A different question link pasted into the same tab only changes the part after "#", so load it properly. */
  window.addEventListener("hashchange", function () { if (!window.AGORA_PICKER && (hashPart("lib") || hashPart("qset"))) location.reload(); });

  window.AgoraQuestions = {
    LIMITS: LIMITS, games: GAMES, game: game,
    normalize: normalize, pack: pack, unpack: unpack, codeFromHash: codeFromHash,
    linkFor: linkFor, editLink: editLink, current: current, deck: deck,
    hashPart: hashPart, libIds: libIds, pickLink: pickLink, pickHash: pickHash, changeLink: changeLink, useOwn: useOwn
  };
})();
