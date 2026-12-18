var Wo=typeof self<"u"?self:{};function tm(e){t:{for(var t=["CLOSURE_FLAGS"],n=Wo,i=0;i<t.length;i++)if((n=n[t[i]])==null){t=null;break t}t=n}return(e=t&&t[e])!=null&&e}function zs(){throw Error("Invalid UTF8")}function $f(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}var za,ch,cy=typeof TextDecoder<"u",ly,hy=typeof TextEncoder<"u";function em(e){if(hy)e=(ly||=new TextEncoder).encode(e);else{let n=0,i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(128>t)i[n++]=t;else{if(2048>t)i[n++]=t>>6|192;else{if(55296<=t&&57343>=t){if(56319>=t&&s<e.length){let r=e.charCodeAt(++s);if(56320<=r&&57343>=r){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}var zo,nm=tm(610401301),uy=tm(188588736),Qf=Wo.navigator;function yh(e){return!!nm&&!!zo&&zo.brands.some((({brand:t})=>t&&t.indexOf(e)!=-1))}function Jn(e){var t;return(t=Wo.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(e)!=-1}function fs(){return!!nm&&!!zo&&0<zo.brands.length}function lh(){return fs()?yh("Chromium"):(Jn("Chrome")||Jn("CriOS"))&&!(!fs()&&Jn("Edge"))||Jn("Silk")}function Hh(e){return Hh[" "](e),e}zo=Qf&&Qf.userAgentData||null,Hh[" "]=function(){};var dy=!fs()&&(Jn("Trident")||Jn("MSIE"));!Jn("Android")||lh(),lh(),Jn("Safari")&&(lh()||!fs()&&Jn("Coast")||!fs()&&Jn("Opera")||!fs()&&Jn("Edge")||(fs()?yh("Microsoft Edge"):Jn("Edg/"))||fs()&&yh("Opera"));var im={},Lo=null;function fy(e){var t=e.length,n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,o){function a(p){for(;c<r.length;){var g=r.charAt(c++),y=Lo[g];if(y!=null)return y;if(!/^[\s\xa0]*$/.test(g))throw Error("Unknown base64 encoding at char: "+g)}return p}sm();for(var c=0;;){var l=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&l===-1)break;o(l<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function sm(){if(!Lo){Lo={};for(var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"],n=0;5>n;n++){var i=e.concat(t[n].split(""));im[n]=i;for(var s=0;s<i.length;s++){var r=i[s];Lo[r]===void 0&&(Lo[r]=s)}}}}var rm=typeof Uint8Array<"u",om=!dy&&typeof btoa=="function";function tp(e){if(!om){var t;t===void 0&&(t=0),sm(),t=im[t];var n=Array(Math.floor(e.length/3)),i=t[64]||"";let c=0,l=0;for(;c<e.length-2;c+=3){var s=e[c],r=e[c+1],o=e[c+2],a=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|o>>6],o=t[63&o],n[l++]=a+s+r+o}switch(a=0,o=i,e.length-c){case 2:o=t[(15&(a=e[c+1]))<<2]||i;case 1:e=e[c],n[l]=t[e>>2]+t[(3&e)<<4|a>>4]+o+i}return n.join("")}for(t="",n=0,i=e.length-10240;n<i;)t+=String.fromCharCode.apply(null,e.subarray(n,n+=10240));return t+=String.fromCharCode.apply(null,n?e.subarray(n):e),btoa(t)}var ep=/[-_.]/g,py={"-":"+",_:"/",".":"="};function my(e){return py[e]||""}function am(e){if(!om)return fy(e);ep.test(e)&&(e=e.replace(ep,my)),e=atob(e);let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Xo(e){return rm&&e!=null&&e instanceof Uint8Array}var gy;function hc(){return gy||=new Uint8Array(0)}var gr={},_y;function cm(e){if(e!==gr)throw Error("illegal external caller")}function Xs(){return _y||=new qi(null,gr)}function Vh(e){cm(gr);var t=e.g;return(t=t==null||Xo(t)?t:typeof t=="string"?am(t):null)==null?t:e.g=t}var qi=class{constructor(e,t){if(cm(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}h(){let e=Vh(this);return e?new Uint8Array(e):hc()}};function lm(e,t){return Error(`Invalid wire type: ${e} (at position ${t})`)}function Gh(){return Error("Failed to read varint, encoding is invalid.")}function hm(e,t){return Error(`Tried to read past the end of the data ${t} > ${e}`)}function Wh(e){if(typeof e=="string")return{buffer:am(e),P:!1};if(Array.isArray(e))return{buffer:new Uint8Array(e),P:!1};if(e.constructor===Uint8Array)return{buffer:e,P:!1};if(e.constructor===ArrayBuffer)return{buffer:new Uint8Array(e),P:!1};if(e.constructor===qi)return{buffer:Vh(e)||hc(),P:!0};if(e instanceof Uint8Array)return{buffer:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),P:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function Xh(){return typeof BigInt=="function"}var yy=typeof Uint8Array.prototype.slice=="function",um,ye=0,He=0;function Hs(e){let t=0>e,n=(e=Math.abs(e))>>>0;if(e=Math.floor((e-n)/4294967296),t){let[i,s]=Zh(n,e);e=s,n=i}ye=n>>>0,He=e>>>0}function qh(e){let t=um||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+e,!0),He=0,ye=t.getUint32(0,!0)}function xh(e,t){return 4294967296*t+(e>>>0)}function Yh(e,t){let n=2147483648&t;return n&&(t=~t>>>0,(e=1+~e>>>0)==0&&(t=t+1>>>0)),e=xh(e,t),n?-e:e}function Qa(e,t){if(e>>>=0,2097151>=(t>>>=0))var n=""+(4294967296*t+e);else Xh()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,1e7<=e&&(n+=Math.floor(e/1e7),e%=1e7),1e7<=n&&(t+=Math.floor(n/1e7),n%=1e7),n=t+np(n)+np(e));return n}function np(e){return e=String(e),"0000000".slice(e.length)+e}function dm(){var e=ye,t=He;if(2147483648&t)if(Xh())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{let[n,i]=Zh(e,t);e="-"+Qa(n,i)}else e=Qa(e,t);return e}function uc(e){if(16>e.length)Hs(Number(e));else if(Xh())e=BigInt(e),ye=Number(e&BigInt(4294967295))>>>0,He=Number(e>>BigInt(32)&BigInt(4294967295));else{let t=+(e[0]==="-");He=ye=0;let n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){let r=Number(e.slice(i,s));He*=1e6,ye=1e6*ye+r,4294967296<=ye&&(He+=Math.trunc(ye/4294967296),He>>>=0,ye>>>=0)}if(t){let[i,s]=Zh(ye,He);ye=i,He=s}}}function Zh(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function jh(e,t){let n,i=0,s=0,r=0,o=e.h,a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(32>r&&128&n);for(32<r&&(s|=(127&n)>>4),r=3;32>r&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Vs(e,a),128>n)return t(i>>>0,s>>>0);throw Gh()}function Kh(e){let t=0,n=e.g,i=n+10,s=e.h;for(;n<i;){let r=s[n++];if(t|=r,(128&r)==0)return Vs(e,n),!!(127&t)}throw Gh()}function ms(e){let t=e.h,n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Gh();return Vs(e,n),s}function gs(e){return ms(e)>>>0}function vh(e){var t=e.h;let n=e.g,i=t[n],s=t[n+1],r=t[n+2];return t=t[n+3],Vs(e,e.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function Mh(e){var t=vh(e);e=2*(t>>31)+1;let n=t>>>23&255;return t&=8388607,n==255?t?NaN:1/0*e:n==0?e*Math.pow(2,-149)*t:e*Math.pow(2,n-150)*(t+Math.pow(2,23))}function xy(e){return ms(e)}function hh(e,t,{ca:n=!1}={}){e.ca=n,t&&(t=Wh(t),e.h=t.buffer,e.m=t.P,e.j=0,e.l=e.h.length,e.g=e.j)}function Vs(e,t){if(e.g=t,t>e.l)throw hm(e.l,t)}function fm(e,t){if(0>t)throw Error(`Tried to read a negative byte length: ${t}`);let n=e.g,i=n+t;if(i>e.l)throw hm(t,e.l-n);return e.g=i,n}function pm(e,t){if(t==0)return Xs();var n=fm(e,t);return e.ca&&e.m?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?hc():yy?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Xs():new qi(n,gr)}var ip=[];function mm(e){var t=e.g;if(t.g==t.l)return!1;e.l=e.g.g;var n=gs(e.g);if(t=n>>>3,!(0<=(n&=7)&&5>=n))throw lm(n,e.l);if(1>t)throw Error(`Invalid field number: ${t} (at position ${e.l})`);return e.m=t,e.h=n,!0}function Xa(e){switch(e.h){case 0:e.h!=0?Xa(e):Kh(e.g);break;case 1:Vs(e=e.g,e.g+8);break;case 2:if(e.h!=2)Xa(e);else{var t=gs(e.g);Vs(e=e.g,e.g+t)}break;case 5:Vs(e=e.g,e.g+4);break;case 3:for(t=e.m;;){if(!mm(e))throw Error("Unmatched start-group tag: stream EOF");if(e.h==4){if(e.m!=t)throw Error("Unmatched end-group tag");break}Xa(e)}break;default:throw lm(e.h,e.l)}}function qo(e,t,n){let i=e.g.l,s=gs(e.g),r=e.g.g+s,o=r-i;if(0>=o&&(e.g.l=r,n(t,e,void 0,void 0,void 0),o=r-e.g.g),o)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-o} bytes, either the data ended unexpectedly or the message misreported its own length`);return e.g.g=r,e.g.l=i,t}function Jh(e){var t=gs(e.g),n=fm(e=e.g,t);if(e=e.h,cy){var i,s=e;(i=ch)||(i=ch=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(za===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),za=!0}catch{za=!1}}throw!za&&(ch=void 0),a}}else{t=(r=n)+t,n=[];let a,c=null;for(;r<t;){var o=e[r++];128>o?n.push(o):224>o?r>=t?zs():(a=e[r++],194>o||(192&a)!=128?(r--,zs()):n.push((31&o)<<6|63&a)):240>o?r>=t-1?zs():(a=e[r++],(192&a)!=128||o===224&&160>a||o===237&&160<=a||(192&(i=e[r++]))!=128?(r--,zs()):n.push((15&o)<<12|(63&a)<<6|63&i)):244>=o?r>=t-2?zs():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,zs()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):zs(),8192<=n.length&&(c=$f(c,n),n.length=0)}r=$f(c,n)}return r}function gm(e){let t=gs(e.g);return pm(e.g,t)}function dc(e,t,n){var i=gs(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var Ha=[];function sp(e){return e?/^\d+$/.test(e)?(uc(e),new rp(ye,He)):null:vy||=new rp(0,0)}var rp=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},vy;function op(e){return e?/^-?\d+$/.test(e)?(uc(e),new ap(ye,He)):null:My||=new ap(0,0)}var ap=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}},My;function tc(e,t,n){for(;0<n||127<t;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Yo(e,t){for(;127<t;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function fc(e,t){if(0<=t)Yo(e,t);else{for(let n=0;9>n;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Ho(e,t){e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function _r(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function ti(e,t,n){Yo(e.g,8*t+n)}function $h(e,t){return ti(e,t,2),t=e.g.end(),_r(e,t),t.push(e.h),t}function Qh(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;127<n;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function pc(e,t,n){ti(e,t,2),Yo(e.g,n.length),_r(e,e.g.end()),_r(e,n)}function Sh(e,t,n,i){n!=null&&(t=$h(e,t),i(n,e),Qh(e,t))}var _s=class{constructor(t,n,i,s){this.g=t,this.h=n,this.l=i,this.pa=s}};function Bn(e){return Array.prototype.slice.call(e)}function mc(e){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():e}var Ri=mc(),cp=mc("0di"),uh=mc("2ex"),lp=mc("0dg"),tu=Ri?(e,t)=>{e[Ri]|=t}:(e,t)=>{e.g!==void 0?e.g|=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}})},ec=Ri?(e,t)=>{e[Ri]&=~t}:(e,t)=>{e.g!==void 0&&(e.g&=~t)};function hn(e,t,n){return n?e|t:e&~t}var De=Ri?e=>0|e[Ri]:e=>0|e.g,ce=Ri?e=>e[Ri]:e=>e.g,Ie=Ri?(e,t)=>(e[Ri]=t,e):(e,t)=>(e.g!==void 0?e.g=t:Object.defineProperties(e,{g:{value:t,configurable:!0,writable:!0,enumerable:!1}}),e);function Tr(e){return tu(e,34),e}function Sy(e,t){Ie(t,-14591&(0|e))}function bh(e,t){Ie(t,-14557&(34|e))}function _m(e){return(e=e>>14&1023)===0?536870912:e}var eu,Zo={},ym={};function hp(e){return!(!e||typeof e!="object"||e.Ja!==ym)}function nu(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)&&e.constructor===Object}function iu(e,t,n){if(e!=null){if(typeof e=="string")e=e?new qi(e,gr):Xs();else if(e.constructor!==qi)if(Xo(e))e=e.length?new qi(n?e:new Uint8Array(e),gr):Xs();else{if(!t)throw Error();e=void 0}}return e}function nc(e,t,n){if(!Array.isArray(e)||e.length)return!1;let i=De(e);return!!(1&i)||!(!t||!(Array.isArray(t)?t.includes(n):t.has(n)))&&(Ie(e,1|i),!0)}var up=[];function Ii(e){if(2&e)throw Error()}Ie(up,55),eu=Object.freeze(up);var ic=class e{constructor(t,n,i){this.l=0,this.g=t,this.h=n,this.m=i}next(){if(this.l<this.g.length){let t=this.g[this.l++];return{done:!1,value:this.h?this.h.call(this.m,t):t}}return{done:!0,value:void 0}}[Symbol.iterator](){return new e(this.g,this.h,this.m)}},ps,by,Ey;function xm(e,t){(t=ps?t[ps]:void 0)&&(e[ps]=Bn(t))}function vm(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Mm(){let e=Error();vm(e,"incident"),(function(t){Wo.setTimeout((()=>{throw t}),0)})(e)}function Eh(e){return vm(e=Error(e),"warning"),e}function Ss(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Sm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}Object.freeze(new class{}),Object.freeze(new class{});var Ty=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function gc(e){let t=typeof e;return t==="number"?Number.isFinite(e):t==="string"&&Ty.test(e)}function wr(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?0|e:void 0}function wy(e){if(e==null)return e;if(typeof e=="string"){if(!e)return;e=+e}return typeof e=="number"&&Number.isFinite(e)?e>>>0:void 0}function dp(e){return e[0]!=="-"&&(20>e.length||e.length===20&&184467>Number(e.substring(0,6)))}function bm(e){return e[0]==="-"?20>e.length||e.length===20&&-922337<Number(e.substring(0,7)):19>e.length||e.length===19&&922337>Number(e.substring(0,6))}function su(e){return e=Math.trunc(e),Number.isSafeInteger(e)||(Hs(e),e=Yh(ye,He)),e}function ru(e){var t=Math.trunc(Number(e));return Number.isSafeInteger(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),bm(e)||(uc(e),e=dm()),e)}function sc(e){return e==null?e:gc(e)?typeof e=="number"?su(e):ru(e):void 0}function jo(e){if(typeof e!="string")throw Error();return e}function Ar(e){if(e!=null&&typeof e!="string")throw Error();return e}function Gs(e){return e==null||typeof e=="string"?e:void 0}function ou(e,t,n,i){if(e!=null&&typeof e=="object"&&e.X===Zo)return e;if(!Array.isArray(e))return n?2&i?(e=t[cp])?t=e:(Tr((e=new t).s),t=t[cp]=e):t=new t:t=void 0,t;let s=n=De(e);return s===0&&(s|=32&i),s|=2&i,s!==n&&Ie(e,s),new t(e)}function Ay(e,t,n){if(t){var i=!!i;if(!gc(t=e))throw Eh("int64");typeof t=="string"?i=ru(t):i?(i=Math.trunc(t),Number.isSafeInteger(i)?i=String(i):bm(t=String(i))?i=t:(Hs(i),i=dm())):i=su(t)}else i=sc(e);return typeof(n=(e=i)==null?n?0:void 0:e)=="string"&&(i=+n,Number.isSafeInteger(i))?i:n}var rc,au,Ry;function oc(e){switch(typeof e){case"boolean":return au||=[0,void 0,!0];case"number":return 0<e?void 0:e===0?Ry||=[0,void 0]:[-e,void 0];case"string":return[0,e];case"object":return e}}function Ws(e,t){return Em(e,t[0],t[1])}function Em(e,t,n){if(e==null&&(e=rc),rc=void 0,e==null){var i=96;n?(e=[n],i|=512):e=[],t&&(i=-16760833&i|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(2048&(i=De(e)))throw Error("farr");if(64&i)return e;if(i|=64,n&&(i|=512,n!==e[0]))throw Error("mid");t:{let s=(n=e).length;if(s){let r=s-1;if(nu(n[r])){if(1024<=(t=r-(+!!(512&(i|=256))-1)))throw Error("pvtlmt");i=-16760833&i|(1023&t)<<14;break t}}if(t){if(1024<(t=Math.max(t,s-(+!!(512&i)-1))))throw Error("spvt");i=-16760833&i|(1023&t)<<14}}}return Ie(e,i),e}var Cy={},Py=(function(){try{return Hh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Do=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}},Ly=Py?(Object.setPrototypeOf(Do.prototype,Map.prototype),Object.defineProperties(Do.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Do):class extends Map{constructor(){super()}};function fp(e){return e}function dh(e){if(2&e.N)throw Error("Cannot mutate an immutable Map")}var Qn=class extends Ly{constructor(e,t,n=fp,i=fp){super();let s=De(e);s|=64,Ie(e,s),this.N=s,this.U=t,this.S=n,this.Z=this.U?Iy:i;for(let r=0;r<e.length;r++){let o=e[r],a=n(o[0],!1,!0),c=o[1];t?c===void 0&&(c=null):c=i(o[1],!1,!0,void 0,void 0,s),super.set(a,c)}}oa(e=pp){if(this.size!==0)return this.Y(e)}Y(e=pp){let t=[],n=super.entries();for(var i;!(i=n.next()).done;)(i=i.value)[0]=e(i[0]),i[1]=e(i[1]),t.push(i);return t}clear(){dh(this),super.clear()}delete(e){return dh(this),super.delete(this.S(e,!0,!1))}entries(){var e=this.na();return new ic(e,Dy,this)}keys(){return this.Ia()}values(){var e=this.na();return new ic(e,Qn.prototype.get,this)}forEach(e,t){super.forEach(((n,i)=>{e.call(t,this.get(i),i,this)}))}set(e,t){return dh(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.Z(t,!0,!0,this.U,!1,this.N))}Oa(e){let t=this.S(e[0],!1,!0);e=e[1],e=this.U?e===void 0?null:e:this.Z(e,!1,!0,void 0,!1,this.N),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);let t=super.get(e);if(t!==void 0){var n=this.U;return n?((n=this.Z(t,!1,!0,n,this.ta,this.N))!==t&&super.set(e,n),n):t}}na(){return Array.from(super.keys())}Ia(){return super.keys()}[Symbol.iterator](){return this.entries()}};function Iy(e,t,n,i,s,r){return e=ou(e,i,n,r),s&&(e=yc(e)),e}function pp(e){return e}function Dy(e){return[e,this.get(e)]}var Uy;function mp(){return Uy||=new Qn(Tr([]),void 0,void 0,void 0,Cy)}function cu(e,t,n,i,s){if(e!=null){if(Array.isArray(e))e=nc(e,void 0,0)?void 0:s&&2&De(e)?e:_c(e,t,n,i!==void 0,s);else if(nu(e)){let r={};for(let o in e)r[o]=cu(e[o],t,n,i,s);e=r}else e=t(e,i);return e}}function _c(e,t,n,i,s){let r=i||n?De(e):0;i=i?!!(32&r):void 0;let o=Bn(e);for(let a=0;a<o.length;a++)o[a]=cu(o[a],t,n,i,s);return n&&(xm(o,e),n(r,o)),o}function Ny(e){return cu(e,lu,void 0,void 0,!1)}function lu(e){return e.X===Zo?e.toJSON():e instanceof Qn?e.oa(Ny):(function(t){switch(typeof t){case"number":return isFinite(t)?t:String(t);case"boolean":return t?1:0;case"object":if(t)if(Array.isArray(t)){if(nc(t,void 0,0))return}else{if(Xo(t))return tp(t);if(t instanceof qi){let n=t.g;return n==null?"":typeof n=="string"?n:t.g=tp(n)}if(t instanceof Qn)return t.oa()}}return t})(e)}function Th(e,t,n=bh){if(e!=null){if(rm&&e instanceof Uint8Array)return t?e:new Uint8Array(e);if(Array.isArray(e)){var i=De(e);return 2&i||(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),e=t?Ie(e,-12293&(34|i)):_c(e,Th,4&i?bh:n,!0,!0)),e}return e.X===Zo?(n=e.s,e=2&(i=ce(n))?e:hu(e,n,i,!0)):e instanceof Qn&&!(2&e.N)&&(n=Tr(e.Y(Th)),e=new Qn(n,e.U,e.S,e.Z)),e}}function hu(e,t,n,i){return e=e.constructor,rc=t=Tm(t,n,i),t=new e(t),rc=void 0,t}function Tm(e,t,n){let i=n||2&t?bh:Sy,s=!!(32&t);return e=(function(r,o,a){let c=Bn(r);var l=c.length;let h=256&o?c[l-1]:void 0;for(l+=h?-1:0,o=512&o?1:0;o<l;o++)c[o]=a(c[o]);if(h){o=c[o]={};for(let u in h)o[u]=a(h[u])}return xm(c,r),c})(e,t,(r=>Th(r,s,i))),tu(e,32|(n?2:0)),e}function yc(e){let t=e.s,n=ce(t);return 2&n?hu(e,t,n,!1):e}function wm(e,t,n,i){return!(4&t)||n!=null&&(!i&&n===0&&(4096&t||8192&t)&&5>(e.constructor[lp]=1+(0|e.constructor[lp]))&&Mm(),n!==0&&!(n&t))}function ys(e,t){return Di(e=e.s,ce(e),t)}function gp(e,t,n,i){if(!(0>(t=i+(+!!(512&t)-1))||t>=e.length||t>=n))return e[t]}function Di(e,t,n,i){if(n===-1)return null;let s=_m(t);if(!(n>=s)){var r=e.length;return i&&256&t&&(i=e[r-1][n])!=null?(gp(e,t,s,n)&&uh!=null&&(4<=(t=(e=Ey??={})[uh]||0)||(e[uh]=t+1,Mm())),i):gp(e,t,s,n)}return 256&t?e[e.length-1][n]:void 0}function me(e,t,n,i){let s=e.s,r=ce(s);return Ii(r),xe(s,r,t,n,i),e}function xe(e,t,n,i,s){let r=_m(t);if(n>=r||s){let o=t;if(256&t)s=e[e.length-1];else{if(i==null)return o;s=e[r+(+!!(512&t)-1)]={},o|=256}return s[n]=i,n<r&&(e[n+(+!!(512&t)-1)]=void 0),o!==t&&Ie(e,o),o}return e[n+(+!!(512&t)-1)]=i,256&t&&n in(e=e[e.length-1])&&delete e[n],t}function Rr(e,t,n,i,s){var r=2&t;let o=Di(e,t,n,s);Array.isArray(o)||(o=eu);let a=!(2&i);i=!(1&i);let c=!!(32&t),l=De(o);return l!==0||!c||r||a?1&l||(l|=1,Ie(o,l)):(l|=33,Ie(o,l)),r?(e=!1,2&l||(Tr(o),e=!!(4&l)),(i||e)&&Object.freeze(o)):(r=!!(2&l)||!!(2048&l),i&&r?(o=Bn(o),i=1,c&&!a&&(i|=32),Ie(o,i),xe(e,t,n,o,s)):a&&32&l&&!r&&ec(o,32)),o}function qa(e,t){e=e.s;let n=ce(e),i=Di(e,n,t),s=Ss(i);return s!=null&&s!==i&&xe(e,n,t,s),s}function Am(e){e=e.s;let t=ce(e),n=Di(e,t,1),i=iu(n,!0,!!(34&t));return i!=null&&i!==n&&xe(e,t,1,i),i}function pr(e,t,n){let i=e.s,s=ce(i),r=2&s?1:2,o=Rm(i,s,t);var a=De(o);if(wm(e,a,void 0,!1)){(4&a||Object.isFrozen(o))&&(o=Bn(o),a=qs(a,s),s=xe(i,s,t,o));let c=e=0;for(;e<o.length;e++){let l=n(o[e]);l!=null&&(o[c++]=l)}c<e&&(o.length=c),a=hn(a=Cm(a,s),20,!0),a=hn(a,4096,!1),a=hn(a,8192,!1),Ie(o,a),2&a&&Object.freeze(o)}return Uo(a)||(n=a,(a=(e=r===1||r===4&&!!(32&a))?hn(a,2,!0):yr(a,s,!1))!==n&&Ie(o,a),e&&Object.freeze(o)),r===2&&Uo(a)&&(o=Bn(o),a=yr(a=qs(a,s),s,!1),Ie(o,a),xe(i,s,t,o)),o}function Rm(e,t,n){return e=Di(e,t,n),Array.isArray(e)?e:eu}function Cm(e,t){return e===0&&(e=qs(e,t)),hn(e,1,!0)}function Uo(e){return!!(2&e)&&!!(4&e)||!!(2048&e)}function Pm(e){e=Bn(e);for(let t=0;t<e.length;t++){let n=e[t]=Bn(e[t]);Array.isArray(n[1])&&(n[1]=Tr(n[1]))}return e}function ac(e,t,n){{let a=e.s,c=ce(a);if(Ii(c),n==null)xe(a,c,t);else{var i,s=De(n),r=s,o=!!(2&s)||Object.isFrozen(n);if((i=!o)&&(i=!1),wm(e,s))for(s=21,o&&(n=Bn(n),r=0,s=yr(s=qs(s,c),c,!0)),e=0;e<n.length;e++)n[e]=jo(n[e]);i&&(n=Bn(n),r=0,s=yr(s=qs(s,c),c,!0)),s!==r&&Ie(n,s),xe(a,c,t,n)}}}function wh(e,t,n,i){e=e.s;let s=ce(e);Ii(s),xe(e,s,t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ko(e,t,n,i){let s=ce(e);Ii(s),e=Rr(e,s,t,2),i=n(i,!!(4&(t=De(e)))&&!!(4096&t)),e.push(i)}function Oy(e){return e}function fh(e,t){return uu(e=e.s,ce(e),p0)===t?t:-1}function uu(e,t,n){let i=0;for(let s=0;s<n.length;s++){let r=n[s];Di(e,t,r)!=null&&(i!==0&&(t=xe(e,t,i)),i=r)}return i}function du(e,t,n,i){let s=ce(e);Ii(s);let r=Di(e,s,n,i),o;if(r!=null&&r.X===Zo)return(t=yc(r))!==r&&xe(e,s,n,t,i),t.s;if(Array.isArray(r)){let a=De(r);o=2&a?Tm(r,a,!1):r,o=Ws(o,t)}else o=Ws(void 0,t);return o!==r&&xe(e,s,n,o,i),o}function Lm(e,t,n,i){e=e.s;let s=ce(e),r=Di(e,s,n,i);return(t=ou(r,t,!1,s))!==r&&t!=null&&xe(e,s,n,t,i),t}function ee(e,t,n,i=!1){if((t=Lm(e,t,n,i))==null)return t;e=e.s;let s=ce(e);if(!(2&s)){let r=yc(t);r!==t&&xe(e,s,n,t=r,i)}return t}function Im(e,t,n,i,s,r){var o=2,a=!!(2&t);o=a?1:o,s=!!s,r&&=!a,a=Rm(e,t,i);var c=De(a);let l=!!(4&c);if(!l){var h=a,u=t;let d=!!(2&(c=Cm(c,t)));d&&(u=hn(u,2,!0));let p=!d,g=!0,y=0,m=0;for(;y<h.length;y++){let f=ou(h[y],n,!1,u);if(f instanceof n){if(!d){let x=!!(2&De(f.s));p&&=!x,g&&=x}h[m++]=f}}m<y&&(h.length=m),c=hn(c,4,!0),c=hn(c,16,g),c=hn(c,8,p),Ie(h,c),d&&Object.freeze(h)}if(r&&!(8&c||!a.length&&(o===1||o===4&&32&c))){for(Uo(c)&&(a=Bn(a),c=qs(c,t),t=xe(e,t,i,a)),n=a,r=c,h=0;h<n.length;h++)(c=n[h])!==(u=yc(c))&&(n[h]=u);r=hn(r,8,!0),r=hn(r,16,!n.length),Ie(n,r),c=r}return Uo(c)||(n=c,(c=(r=o===1||o===4&&!!(32&c))?hn(c,!a.length||16&c&&(!l||32&c)?2:2048,!0):yr(c,t,s))!==n&&Ie(a,c),r&&Object.freeze(a)),o===2&&Uo(c)&&(a=Bn(a),c=yr(c=qs(c,t),t,s),Ie(a,c),xe(e,t,i,a)),a}function Zi(e,t,n){e=e.s;let i=ce(e);return Im(e,i,t,n,!1,!(2&i))}function wt(e,t,n,i,s){return i==null&&(i=void 0),me(e,n,i,s)}function No(e,t,n,i){i==null&&(i=void 0),e=e.s;let s=ce(e);Ii(s),(n=uu(e,s,n))&&n!==t&&i!=null&&(s=xe(e,s,n)),xe(e,s,t,i)}function qs(e,t){return e=hn(e,2,!!(2&t)),e=hn(e,32,!0),hn(e,2048,!1)}function yr(e,t,n){return 32&t&&n||(e=hn(e,32,!1)),e}function cc(e,t,n,i){e=e.s;let s=ce(e);Ii(s),t=Im(e,s,n,t,!0),n=i??new n,t.push(n),2&De(n.s)?ec(t,8):ec(t,16)}function $n(e,t){return wr(ys(e,t))}function ai(e,t){return e??t}function Fe(e,t){return ai(qa(e,t),0)}function Ci(e,t){return ai(Gs(ys(e,t)),"")}function Vo(e,t,n){if(n!=null&&typeof n!="boolean")throw e=typeof n,Error(`Expected boolean but got ${e!="object"?e:n?Array.isArray(n)?"array":e:"null"}: ${n}`);me(e,t,n)}function Pi(e,t,n){if(n!=null){if(typeof n!="number"||!Number.isFinite(n))throw Eh("int32");n|=0}me(e,t,n)}function _t(e,t,n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);me(e,t,n)}function ci(e,t,n){t.g?t.m(e,t.g,t.h,n,!0):t.m(e,t.h,n,!0)}Qn.prototype.toJSON=void 0,Qn.prototype.Ja=ym;var gt=class{constructor(e,t){this.s=Em(e,t)}toJSON(){return Dm(this,_c(this.s,lu,void 0,void 0,!1),!0)}l(){var e=Hx;return e.g?e.l(this,e.g,e.h,!0):e.l(this,e.h,e.defaultValue,!0)}clone(){let e=this.s;return hu(this,e,ce(e),!1)}P(){return!!(2&De(this.s))}};function Dm(e,t,n){var i=uy?void 0:e.constructor.B;let s=ce(n?e.s:t);if(!(e=t.length))return t;let r,o;if(nu(n=t[e-1])){t:{var a=n;let h={},u=!1;for(var c in a){let d=a[c];if(Array.isArray(d)){let p=d;(nc(d,i,+c)||hp(d)&&d.size===0)&&(d=null),d!=p&&(u=!0)}d!=null?h[c]=d:u=!0}if(u){for(var l in h){a=h;break t}a=null}}a!=n&&(r=!0),e--}for(c=+!!(512&s)-1;0<e&&(n=t[l=e-1],l-=c,n==null||nc(n,i,l)||hp(n)&&n.size===0);e--)o=!0;return(r||o)&&(t=Array.prototype.slice.call(t,0,e),a&&t.push(a)),t}function Um(e){return Array.isArray(e)?e[0]instanceof _s?e:[Yy,e]:[e,void 0]}function Cr(e,t){if(Array.isArray(t)){var n=De(t);if(4&n)return t;for(var i=0,s=0;i<t.length;i++){let r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),Ie(t,-12289&(5|n)),2&n&&Object.freeze(t),t}}gt.prototype.X=Zo,gt.prototype.toString=function(){return Dm(this,this.s,!1).toString()};var _p=Symbol();function fu(e){let t=e[_p];if(!t){let n=Om(e),i=mu(e),s=i.l;t=s?(r,o)=>s(r,o,i):(r,o)=>{for(;mm(o)&&o.h!=4;){var a=o.m,c=i[a];if(!c){var l=i.ea;l&&(l=l[a])&&(c=i[a]=Fy(l))}c&&c(o,r,a)||(a=(c=o).l,Xa(c),c.ia?c=void 0:(l=c.g.g-a,c.g.g=a,c=pm(c.g,l)),a=r,c&&(ps||=Symbol(),(l=a[ps])?l.push(c):a[ps]=[c]))}n===Nm||n===Ya||n.j||(r[by||=Symbol()]=n)},e[_p]=t}return t}function Fy(e){let t=(e=Um(e))[0].g;if(e=e[1]){let n=fu(e),i=mu(e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}var Oo=class{},Nm,Ya,Fo=Symbol();function By(e,t,n){let i=n[1],s;if(i){let r=i[Fo];s=r?r.T:oc(i[0]),e[t]=r??i}s&&s===au?(e.g||(e.g=new Set)).add(t):n[0]&&(e.h||(e.h=new Set)).add(t)}function yp(e,t){return[e.l,!t||0<t[0]?void 0:t]}function Om(e){var t=e[Fo];if(t)return t;if(!(t=pu(e,e[Fo]=new Oo,yp,yp,By)).ea&&!t.h&&!t.g){let n=!0;for(let i in t)isNaN(i)||(n=!1);n?(oc(e[0])===au?Ya?t=Ya:((t=new Oo).T=oc(!0),t=Ya=t):t=Nm||=new Oo,t=e[Fo]=t):t.j=!0}return t}function ky(e,t,n){e[t]=n}function pu(e,t,n,i,s=ky){t.T=oc(e[0]);let r=0;var o=e[++r];o&&o.constructor===Object&&(t.ea=o,typeof(o=e[++r])=="function"&&(t.l=o,t.m=e[++r],o=e[++r]));let a={};for(;Array.isArray(o)&&typeof o[0]=="number"&&0<o[0];){for(var c=0;c<o.length;c++)a[o[c]]=o;o=e[++r]}for(c=1;o!==void 0;){let u;typeof o=="number"&&(c+=o,o=e[++r]);var l=void 0;if(o instanceof _s?u=o:(u=Zy,r--),u.pa){o=e[++r],l=e;var h=r;typeof o=="function"&&(o=o(),l[h]=o),l=o}for(h=c+1,typeof(o=e[++r])=="number"&&0>o&&(h-=o,o=e[++r]);c<h;c++){let d=a[c];s(t,c,l?i(u,l,d):n(u,d))}}return t}var xp=Symbol();function Fm(e){let t=e[xp];if(!t){let n=xc(e);t=(i,s)=>km(i,s,n),e[xp]=t}return t}var Ah=Symbol();function zy(e){return e.h}function Hy(e,t){let n,i,s=e.h;return(r,o,a)=>s(r,o,a,i||=xc(t).T,n||=Fm(t))}function xc(e){let t=e[Ah];return t||(t=pu(e,e[Ah]={},zy,Hy),Bm(e),t)}var Rh=Symbol();function Vy(e,t){let n=e.g;return t?(i,s,r)=>n(i,s,r,t):n}function Gy(e,t,n){let i=e.g,s,r;return(o,a,c)=>i(o,a,c,r||=mu(t).T,s||=fu(t),n)}function mu(e){let t=e[Rh];return t||(Om(e),t=pu(e,e[Rh]={},Vy,Gy),Bm(e),t)}function Bm(e){Rh in e&&Fo in e&&Ah in e&&(e.length=0)}function vp(e,t){var n=e[t];if(n)return n;if((n=e.ea)&&(n=n[t])){var i=(n=Um(n))[0].h;if(n=n[1]){let s=Fm(n),r=xc(n).T;n=(n=e.m)?n(r,s):(o,a,c)=>i(o,a,c,r,s)}else n=i;return e[t]=n}}function km(e,t,n){for(var i=ce(e),s=+!!(512&i)-1,r=e.length,o=512&i?1:0,a=r+(256&i?-1:0);o<a;o++){let c=e[o];if(c==null)continue;let l=o-s,h=vp(n,l);h&&h(t,c,l)}if(256&i){i=e[r-1];for(let c in i)s=+c,Number.isNaN(s)||(r=i[c])!=null&&(a=vp(n,s))&&a(t,r,s)}if(e=ps?e[ps]:void 0)for(_r(t,t.g.end()),n=0;n<e.length;n++)_r(t,Vh(e[n])||hc())}function Cn(e,t){return new _s(e,t,!1,!1)}function Pr(e,t){return new _s(e,t,!0,!1)}function vc(e,t){return new _s(e,t,!1,!0)}function Pn(e,t,n){xe(e,ce(e),t,n)}var Wy=vc((function(e,t,n,i,s){return e.h===2&&(e=qo(e,Ws([void 0,void 0],i),s),Ii(i=ce(t)),(s=Di(t,i,n))instanceof Qn?(2&s.N)!=0?((s=s.Y()).push(e),xe(t,i,n,s)):s.Oa(e):Array.isArray(s)?(2&De(s)&&xe(t,i,n,s=Pm(s)),s.push(e)):xe(t,i,n,[e]),!0)}),(function(e,t,n,i,s){if(t instanceof Qn)t.forEach(((r,o)=>{Sh(e,n,Ws([o,r],i),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let o=t[r];Array.isArray(o)&&Sh(e,n,Ws(o,i),s)}}));function zm(e,t,n){t:if(t!=null){if(gc(t)){if(typeof t=="string"){t=ru(t);break t}if(typeof t=="number"){t=su(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&op(t),t!=null&&(ti(e,n,0),typeof t=="number"?(e=e.g,Hs(t),tc(e,ye,He)):(n=op(t),tc(e.g,n.h,n.g))))}function Hm(e,t,n){(t=wr(t))!=null&&t!=null&&(ti(e,n,0),fc(e.g,t))}function Vm(e,t,n){(t=Sm(t))!=null&&(ti(e,n,0),e.g.g.push(t?1:0))}function Gm(e,t,n){(t=Gs(t))!=null&&pc(e,n,em(t))}function Mc(e,t,n,i,s){Sh(e,n,t instanceof gt?t.s:Array.isArray(t)?Ws(t,i):void 0,s)}function Wm(e,t,n){(t=t==null||typeof t=="string"||Xo(t)||t instanceof qi?t:void 0)!=null&&pc(e,n,Wh(t).buffer)}function Xm(e,t,n){return(e.h===5||e.h===2)&&(t=Rr(t,ce(t),n,2,!1),e.h==2?dc(e,Mh,t):t.push(Mh(e.g)),!0)}var Ve,Yi=Cn((function(e,t,n){if(e.h!==1)return!1;var i=e.g;e=vh(i);let s=vh(i);i=2*(s>>31)+1;let r=s>>>20&2047;return e=4294967296*(1048575&s)+e,Pn(t,n,r==2047?e?NaN:1/0*i:r==0?i*Math.pow(2,-1074)*e:i*Math.pow(2,r-1075)*(e+4503599627370496)),!0}),(function(e,t,n){(t=Ss(t))!=null&&(ti(e,n,1),e=e.g,(n=um||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),ye=n.getUint32(0,!0),He=n.getUint32(4,!0),Ho(e,ye),Ho(e,He))})),qe=Cn((function(e,t,n){return e.h===5&&(Pn(t,n,Mh(e.g)),!0)}),(function(e,t,n){(t=Ss(t))!=null&&(ti(e,n,5),e=e.g,qh(t),Ho(e,ye))})),Xy=Pr(Xm,(function(e,t,n){if((t=Cr(Ss,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ti(i,s,5),i=i.g,qh(r),Ho(i,ye))}})),gu=Pr(Xm,(function(e,t,n){if((t=Cr(Ss,t))!=null&&t.length){ti(e,n,2),Yo(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,qh(t[i]),Ho(n,ye)}})),xs=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,jh(e.g,Yh)),!0)}),zm),ph=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=jh(e.g,Yh))===0?void 0:e),!0)}),zm),qy=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,jh(e.g,xh)),!0)}),(function(e,t,n){t:if(t!=null){if(gc(t)){if(typeof t=="string"){var i=Math.trunc(Number(t));Number.isSafeInteger(i)&&0<=i?t=String(i):((i=t.indexOf("."))!==-1&&(t=t.substring(0,i)),dp(t)||(uc(t),t=Qa(ye,He)));break t}if(typeof t=="number"){t=0<=(t=Math.trunc(t))&&Number.isSafeInteger(t)?t:(function(s){if(0>s){Hs(s);let r=Qa(ye,He);return s=Number(r),Number.isSafeInteger(s)?s:r}return dp(String(s))?s:(Hs(s),xh(ye,He))})(t);break t}}t=void 0}t!=null&&(typeof t=="string"&&sp(t),t!=null&&(ti(e,n,0),typeof t=="number"?(e=e.g,Hs(t),tc(e,ye,He)):(n=sp(t),tc(e.g,n.h,n.g))))})),Ue=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,ms(e.g)),!0)}),Hm),Sc=Pr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Rr(t,ce(t),n,2,!1),e.h==2?dc(e,ms,t):t.push(ms(e.g)),!0)}),(function(e,t,n){if((t=Cr(wr,t))!=null&&t.length){n=$h(e,n);for(let i=0;i<t.length;i++)fc(e.g,t[i]);Qh(e,n)}})),xr=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=ms(e.g))===0?void 0:e),!0)}),Hm),Be=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,Kh(e.g)),!0)}),Vm),Bo=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,(e=Kh(e.g))===!1?void 0:e),!0)}),Vm),un=Pr((function(e,t,n){return e.h===2&&(Ko(t,n,Oy,e=Jh(e)),!0)}),(function(e,t,n){if((t=Cr(Gs,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&pc(i,s,em(r))}})),vs=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=Jh(e))===""?void 0:e),!0)}),Gm),he=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,Jh(e)),!0)}),Gm),Yy=vc((function(e,t,n,i,s){return e.h===2&&(qo(e,du(t,i,n,!0),s),!0)}),Mc),Zy=vc((function(e,t,n,i,s){return e.h===2&&(qo(e,du(t,i,n),s),!0)}),Mc);Ve=new _s((function(e,t,n,i,s){if(e.h!==2)return!1;i=Ws(void 0,i);let r=ce(t);Ii(r);let o=Rr(t,r,n,3);return r=ce(t),4&De(o)&&(o=Bn(o),Ie(o,-2079&(1|De(o))),xe(t,r,n,o)),o.push(i),qo(e,i,s),!0}),(function(e,t,n,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Mc(e,t[r],n,i,s)}),!0,!0);var fe=vc((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=ce(t);return Ii(o),(r=uu(t,o,r))&&n!==r&&xe(t,o,r),qo(e,t=du(t,i,n),s),!0}),Mc),qm=Cn((function(e,t,n){return e.h===2&&(Pn(t,n,gm(e)),!0)}),Wm),jy=Pr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Rr(t,ce(t),n,2,!1),e.h==2?dc(e,gs,t):t.push(gs(e.g)),!0)}),(function(e,t,n){if((t=Cr(wy,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(ti(i,s,0),Yo(i.g,r))}})),Li=Cn((function(e,t,n){return e.h===0&&(Pn(t,n,ms(e.g)),!0)}),(function(e,t,n){(t=wr(t))!=null&&(t=parseInt(t,10),ti(e,n,0),fc(e.g,t))})),Ky=Pr((function(e,t,n){return(e.h===0||e.h===2)&&(t=Rr(t,ce(t),n,2,!1),e.h==2?dc(e,xy,t):t.push(ms(e.g)),!0)}),(function(e,t,n){if((t=Cr(wr,t))!=null&&t.length){n=$h(e,n);for(let i=0;i<t.length;i++)fc(e.g,t[i]);Qh(e,n)}})),Ch=class{constructor(t,n){this.h=t,this.g=n,this.l=ee,this.m=wt,this.defaultValue=void 0}};function li(e,t){return new Ch(e,t)}function bs(e,t){return(n,i)=>{if(Ha.length){let r=Ha.pop();r.o(i),hh(r.g,n,i),n=r}else n=new class{constructor(r,o){if(ip.length){let a=ip.pop();hh(a,r,o),r=a}else r=new class{constructor(a,c){this.h=null,this.m=!1,this.g=this.l=this.j=0,hh(this,a,c)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.ca=!1}}(r,o);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(o)}o({ia:r=!1}={}){this.ia=r}}(n,i);try{let r=new e,o=r.s;fu(t)(o,n);var s=r}finally{n.g.clear(),n.m=-1,n.h=-1,100>Ha.length&&Ha.push(n)}return s}}function bc(e){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let o=this.g;return this.g=[],o}}}};km(this.s,t,xc(e)),_r(t,t.g.end());let n=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let o=0;o<s;o++){let a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var Mp=class extends gt{constructor(e){super(e)}},Ym=[0,vs,Cn((function(e,t,n){return e.h===2&&(Pn(t,n,(e=gm(e))===Xs()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof gt){let i=t.Qa;return void(i&&(t=i(t),t!=null&&pc(e,n,Wh(t).buffer)))}if(Array.isArray(t))return}Wm(e,t,n)}))],Jy=[0,he],Zm=[0,Ue,Li,Be,-1,Sc,Li,-1],$y=[0,Be,-1],jm=class extends gt{constructor(){super()}};jm.B=[6];var Km=[0,Be,he,Be,Li,-1,Ky,he,-1,$y,Li],Jm=[0,he,-2],Sp=class extends gt{constructor(){super()}},$m=[0],Qm=[0,Ue,Be,-4],kn=class extends gt{constructor(e){super(e,2)}},be={},Qy=[-2,be,Be];be[336783863]=[0,he,Be,-1,Ue,[0,[1,2,3,4,5,6],fe,$m,fe,Km,fe,Jm,fe,Qm,fe,Zm,fe,[0,he]],Jy,Be,[0,[1,3],[2,4],fe,[0,Sc],-1,fe,[0,un],-1,Ve,[0,he,-1]],he];var tx=[0,vs,Bo],t0=[0,ph,-1,Bo,-3,ph,Sc,vs,xr,ph,-1,Bo,xr,Bo,-2,vs],Jo=[-1,{}],e0=[0,he,1,Jo],n0=[0,he,un,Jo];function zn(e,t){wh(e,2,Ar(t),"")}function ge(e,t){Ko(e.s,3,jo,t)}function te(e,t){Ko(e.s,4,jo,t)}var dn=class extends gt{constructor(e){super(e,500)}o(e){return wt(this,0,7,e)}};dn.B=[3,4,5,6,8,13,17,1005];var ex=[-500,vs,-1,un,-3,Qy,Ve,Ym,xr,-1,e0,n0,Ve,tx,vs,t0,xr,un,987,un],nx=[0,vs,-1,Jo],ix=[-500,he,-1,[-1,{}],998,he],sx=[-500,he,un,-1,[-2,{},Be],997,un,-1],rx=[-500,he,un,Jo,998,un];function Hn(e,t){cc(e,1,dn,t)}function ve(e,t){Ko(e.s,10,jo,t)}function ie(e,t){Ko(e.s,15,jo,t)}var vn=class extends gt{constructor(e){super(e,500)}o(e){return wt(this,0,1001,e)}};vn.B=[1,6,7,9,10,15,16,17,14,1002];var i0=[-500,Ve,ex,4,Ve,ix,Ve,sx,xr,Ve,rx,un,xr,e0,n0,Ve,nx,un,-2,t0,vs,-1,Bo,979,Jo,Ve,Ym],ox=bs(vn,i0);vn.prototype.g=bc(i0);var ax=[0,Ve,[0,Ue,-2]],cx=class extends gt{constructor(e){super(e)}},lx=[0,Ue,qe,he,-1],_u=class extends gt{constructor(e){super(e)}g(){return Zi(this,cx,1)}};_u.B=[1];var s0=[0,Ve,lx],Ec=bs(_u,s0),hx=[0,Ue,qe],ux=[0,Ue,-1,ax],dx=class extends gt{constructor(e){super(e)}},fx=[0,Ue,-3],px=[0,qe,-3],mx=class extends gt{constructor(e){super(e)}},gx=[0,qe,-1,he,qe],Za=class extends gt{constructor(e){super(e)}h(){return ee(this,dx,2)}g(){return Zi(this,mx,5)}};Za.B=[5];var _x=[0,Li,fx,px,ux,Ve,gx],r0=class extends gt{constructor(e){super(e)}};r0.B=[1,2,3,8,9];var o0=bs(r0,[0,un,Sc,gu,_x,he,-1,xs,Ve,hx,un,xs]),a0=class extends gt{constructor(e){super(e)}},yx=[0,qe,-4],c0=class extends gt{constructor(e){super(e)}};c0.B=[1];var mr=bs(c0,[0,Ve,yx]),l0=class extends gt{constructor(e){super(e)}},xx=[0,qe,-4],h0=class extends gt{constructor(e){super(e)}};h0.B=[1];var $o=bs(h0,[0,Ve,xx]),u0=class extends gt{constructor(e){super(e)}};u0.B=[3];var vx=[0,Ue,-1,gu,Li],d0=class extends gt{constructor(){super()}};d0.prototype.g=bc([0,qe,-4,xs]);var Mx=class extends gt{constructor(e){super(e)}},Sx=[0,1,Ue,he,s0],f0=class extends gt{constructor(e){super(e)}};f0.B=[1];var bx=bs(f0,[0,Ve,Sx,xs]),Ph=class extends gt{constructor(e){super(e)}};Ph.B=[1];var Ex=class extends gt{constructor(e){super(e)}qa(){let e=Am(this);return e??Xs()}},Tx=class extends gt{constructor(e){super(e)}},p0=[1,2],wx=[0,p0,fe,[0,gu],fe,[0,qm],Ue,he],m0=class extends gt{constructor(e){super(e)}};m0.B=[1];var Ax=bs(m0,[0,Ve,wx,xs]),Tc=class extends gt{constructor(e){super(e)}};Tc.B=[4,5];var g0=[0,he,Ue,qe,un,-1],bp=class extends gt{constructor(e){super(e)}},Rx=[0,Be,-1],Ep=class extends gt{constructor(e){super(e)}},ja=[1,2,3,4,5],lc=class extends gt{constructor(e){super(e)}g(){return Am(this)!=null}h(){return Gs(ys(this,2))!=null}},_0=[0,qm,he,[0,Ue,xs,-1],[0,qy,xs]],Ee=class extends gt{constructor(e){super(e)}g(){return Sm(ys(this,2))??!1}},ke=[0,_0,Be,[0,ja,fe,Qm,fe,Km,fe,Zm,fe,$m,fe,Jm],Li],wc=class extends gt{constructor(e){super(e)}},yu=[0,ke,qe,-1,Ue],Cx=li(502141897,wc);be[502141897]=yu;var y0=[0,_0];be[512499200]=y0;var x0=[0,y0];be[515723506]=x0;var Px=bs(class extends gt{constructor(e){super(e)}},[0,[0,Li,-1,Xy,jy],vx]),v0=[0,ke];be[508981768]=v0;var M0=class extends gt{constructor(e){super(e)}},xu=[0,ke,qe,v0,Be],S0=class extends gt{constructor(e){super(e)}},b0=[0,ke,yu,xu,qe,x0];be[508968149]=xu;var Lx=li(508968150,S0);be[508968150]=b0;var E0=class extends gt{constructor(e){super(e)}},Ix=li(513916220,E0);be[513916220]=[0,ke,b0,Ue];var fr=class extends gt{constructor(e){super(e)}h(){return ee(this,Tc,2)}g(){me(this,2)}},T0=[0,ke,g0];be[478825465]=T0;var w0=[0,ke];be[478825422]=w0;var Dx=class extends gt{constructor(e){super(e)}},A0=[0,ke,w0,T0,-1],R0=class extends gt{constructor(e){super(e)}},C0=[0,ke,qe,Ue],vu=class extends gt{constructor(e){super(e)}},Mu=[0,ke,qe],Su=class extends gt{constructor(e){super(e)}},P0=[0,ke,C0,Mu,qe],L0=class extends gt{constructor(e){super(e)}},Ux=[0,ke,P0,A0];be[463370452]=A0,be[464864288]=C0,be[474472470]=Mu;var Nx=li(462713202,Su);be[462713202]=P0;var Ox=li(479097054,L0);be[479097054]=Ux;var Fx=class extends gt{constructor(e){super(e)}},Bx=[0,ke],I0=class extends gt{constructor(e){super(e)}},bu=[0,ke,qe,-1,Ue];be[514774813]=bu;var D0=class extends gt{constructor(e){super(e)}},Eu=[0,ke,qe,Be];be[518928384]=Eu;var U0=class extends gt{constructor(){super()}};U0.prototype.g=bc([0,ke,Mu,Bx,yu,xu,bu,Eu]);var N0=class extends gt{constructor(e){super(e)}},kx=li(456383383,N0);be[456383383]=[0,ke,g0];var O0=class extends gt{constructor(e){super(e)}},zx=li(476348187,O0);be[476348187]=[0,ke,Rx];var F0=class extends gt{constructor(e){super(e)}},B0=[0,Li,-1],Lh=class extends gt{constructor(e){super(e)}};Lh.B=[3];var Hx=li(458105876,class extends gt{constructor(e){super(e)}g(){var e=this.s;let t=ce(e);var n=2&t;return e=(function(i,s,r){var o=Lh;let a=2&s,c=!1;if(r==null){if(a)return mp();r=[]}else if(r.constructor===Qn){if((2&r.N)==0||a)return r;r=r.Y()}else Array.isArray(r)?c=!!(2&De(r)):r=[];if(a){if(!r.length)return mp();c||(c=!0,Tr(r))}else c&&(c=!1,r=Pm(r));return c||(64&De(r)?ec(r,32):32&s&&tu(r,32)),xe(i,s,2,o=new Qn(r,o,Ay,void 0),!1),o})(e,t,Di(e,t,2)),e==null||!n&&Lh&&(e.ta=!0),n=e}});be[458105876]=[0,B0,Wy,[!0,xs,[0,he,-1,un]]];var Tu=class extends gt{constructor(e){super(e)}},k0=li(458105758,Tu);be[458105758]=[0,ke,he,B0];var wu=class extends gt{constructor(e){super(e)}};wu.B=[5,6];var Vx=li(443442058,wu);be[443442058]=[0,ke,he,Ue,qe,un,-1];var z0=class extends gt{constructor(e){super(e)}},Gx=li(516587230,z0);function Ih(e,t){return t=t?t.clone():new Tc,e.displayNamesLocale!==void 0?me(t,1,Ar(e.displayNamesLocale)):e.displayNamesLocale===void 0&&me(t,1),e.maxResults!==void 0?Pi(t,2,e.maxResults):"maxResults"in e&&me(t,2),e.scoreThreshold!==void 0?_t(t,3,e.scoreThreshold):"scoreThreshold"in e&&me(t,3),e.categoryAllowlist!==void 0?ac(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&me(t,4),e.categoryDenylist!==void 0?ac(t,5,e.categoryDenylist):"categoryDenylist"in e&&me(t,5),t}function Au(e,t=-1,n=""){return{categories:e.map((i=>({index:ai($n(i,1),0)??-1,score:Fe(i,2)??0,categoryName:Ci(i,3)??"",displayName:Ci(i,4)??""}))),headIndex:t,headName:n}}function H0(e){var t=pr(e,3,Ss),n=pr(e,2,wr),i=pr(e,1,Gs),s=pr(e,9,Gs);let r={categories:[],keypoints:[]};for(let o=0;o<t.length;o++)r.categories.push({score:t[o],index:n[o]??-1,categoryName:i[o]??"",displayName:s[o]??""});if((t=ee(e,Za,4)?.h())&&(r.boundingBox={originX:$n(t,1)??0,originY:$n(t,2)??0,width:$n(t,3)??0,height:$n(t,4)??0,angle:0}),ee(e,Za,4)?.g().length)for(let o of ee(e,Za,4).g())r.keypoints.push({x:qa(o,1)??0,y:qa(o,2)??0,score:qa(o,4)??0,label:Gs(ys(o,3))??""});return r}function Ac(e){let t=[];for(let n of Zi(e,l0,1))t.push({x:Fe(n,1)??0,y:Fe(n,2)??0,z:Fe(n,3)??0,visibility:Fe(n,4)??0});return t}function ko(e){let t=[];for(let n of Zi(e,a0,1))t.push({x:Fe(n,1)??0,y:Fe(n,2)??0,z:Fe(n,3)??0,visibility:Fe(n,4)??0});return t}function Tp(e){return Array.from(e,(t=>127<t?t-256:t))}function wp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(0>=i||0>=s)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}var Va;be[516587230]=[0,ke,bu,Eu,qe];var Wx=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function V0(){if(Va===void 0)try{await WebAssembly.instantiate(Wx),Va=!0}catch{Va=!1}return Va}async function Co(e,t=""){let n=await V0()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${e}_${n}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var ds=class{};function G0(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&1<=e.length&&17<=Number(e[1])))}async function Ap(e){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(e.toString())}function W0(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function St(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Rp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=W0(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Cp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(let s of i)e.i._free(s);e.i._free(t)}function Ei(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function us(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}ds.forVisionTasks=function(e){return Co("vision",e)},ds.forTextTasks=function(e){return Co("text",e)},ds.forGenAiExperimentalTasks=function(e){return Co("genai_experimental",e)},ds.forGenAiTasks=function(e){return Co("genai",e)},ds.forAudioTasks=function(e){return Co("audio",e)},ds.isSimdSupported=function(){return V0()};async function Xx(e,t,n,i){return e=await(async(s,r,o,a,c)=>{if(r&&await Ap(r),!self.ModuleFactory||o&&(await Ap(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&c&&((r=self.Module).locateFile=c.locateFile,c.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=c.mainScriptUrlOrBlob)),c=await self.ModuleFactory(self.Module||c),self.ModuleFactory=self.Module=void 0,new s(c,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function mh(e,t){let n=ee(e.baseOptions,lc,1)||new lc;typeof t=="string"?(me(n,2,Ar(t)),me(n,1)):t instanceof Uint8Array&&(me(n,1,iu(t,!1,!1)),me(n,2)),wt(e.baseOptions,0,1,n)}function Pp(e){try{let t=e.K.length;if(t===1)throw Error(e.K[0].message);if(1<t)throw Error("Encountered multiple errors: "+e.K.map((n=>n.message)).join(", "))}finally{e.K=[]}}function pt(e,t){e.J=Math.max(e.J,t)}function Rc(e,t){e.C=new dn,zn(e.C,"PassThroughCalculator"),ge(e.C,"free_memory"),te(e.C,"free_memory_unused_out"),ve(t,"free_memory"),Hn(t,e.C)}function vr(e,t){ge(e.C,t),te(e.C,t+"_unused_out")}function Cc(e){e.g.addBoolToStream(!0,"free_memory",e.J)}var Ka=class{constructor(e){this.g=e,this.K=[],this.J=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){if(t){let n=e.baseOptions||{};if(e.baseOptions?.modelAssetBuffer&&e.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(ee(this.baseOptions,lc,1)?.g()||ee(this.baseOptions,lc,1)?.h()||e.baseOptions?.modelAssetBuffer||e.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=ee(i.baseOptions,Ep,3);if(!r){var o=r=new Ep,a=new Sp;No(o,4,ja,a)}"delegate"in s&&(s.delegate==="GPU"?(s=r,o=new jm,No(s,2,ja,o)):(s=r,o=new Sp,No(s,4,ja,o))),wt(i.baseOptions,0,3,r)})(this,n),n.modelAssetPath)return fetch(n.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${n.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),mh(this,"/model.dat"),this.m(),this.L()}));if(n.modelAssetBuffer instanceof Uint8Array)mh(this,n.modelAssetBuffer);else if(n.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:o,value:a}=await i.read();if(o)break;s.push(a),r+=a.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let o of s)i.set(o,r),r+=o.length;return i})(n.modelAssetBuffer).then((i=>{mh(this,i),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}fa(){let e;if(this.g.fa((t=>{e=ox(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.K.push(Error(i))})),this.g.Ma(),this.g.setGraph(e,t),this.C=void 0,Pp(this)}finishProcessing(){this.g.finishProcessing(),Pp(this)}close(){this.C=void 0,this.g.closeGraph()}};function xn(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Ka.prototype.close=Ka.prototype.close,(function(e,t){e=e.split(".");var n,i=Wo;for((e[0]in i)||i.execScript===void 0||i.execScript("var "+e[0]);e.length&&(n=e.shift());)e.length||t===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=t})("TaskRunner",Ka);var Dh=class{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function Lp(e,t,n){let i=e.g;if(n=xn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Ip(e,t){let n=e.g,i=xn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);let s=xn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.K),n.vertexAttribPointer(e.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);let r=xn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.J),n.vertexAttribPointer(e.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Dh(n,i,s,r)}function Ru(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Qo(e,t,n,i){return Ru(e,t),e.h||(e.m(),e.D()),n?(e.v||(e.v=Ip(e,!0)),n=e.v):(e.A||(e.A=Ip(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ms(e,t,n){return Ru(e,t),e=xn(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function Pc(e,t,n){Ru(e,t),e.u||(e.u=xn(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Cu(e){e.g?.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Lr=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let e=this.g;if(this.h=xn(e.createProgram(),"Failed to create WebGL program"),this.ba=Lp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.aa=Lp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.K=e.getAttribLocation(this.h,"aVertex"),this.J=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){let e=this.g;e.deleteProgram(this.h),e.deleteShader(this.ba),e.deleteShader(this.aa)}this.u&&this.g.deleteFramebuffer(this.u),this.A&&this.A.close(),this.v&&this.v.close()}},qx=class extends Lr{H(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.C=Ms(this,e,e.LINEAR),e.activeTexture(e.TEXTURE2),this.j=Ms(this,e,e.NEAREST)}m(){super.m();let e=this.g;this.M=xn(e.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.V=xn(e.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.L=xn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.L,0),e.uniform1i(this.M,1),e.uniform1i(this.V,2)}close(){this.C&&this.g.deleteTexture(this.C),this.j&&this.g.deleteTexture(this.j),super.close()}},Yx=class extends Lr{H(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}D(){let e=this.g;e.activeTexture(e.TEXTURE1),this.j=Ms(this,e),e.activeTexture(e.TEXTURE2),this.C=Ms(this,e)}m(){super.m();let e=this.g;this.L=xn(e.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.M=xn(e.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.I=xn(e.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let e=this.g;e.uniform1i(this.I,0),e.uniform1i(this.L,1),e.uniform1i(this.M,2)}close(){this.j&&this.g.deleteTexture(this.j),this.C&&this.g.deleteTexture(this.C),super.close()}};function Xi(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Uh(e){var t=Xi(e,1);if(!t){if(t=Xi(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);let i=Mr(e);var n=Pu(e);if(Pc(n,i,X0(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function X0(e){let t=Xi(e,2);if(!t){let n=Mr(e);t=Y0(e);let i=Uh(e),s=q0(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),Nh(e)}return t}function Mr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=xn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function q0(e){if(e=Mr(e),!Ga)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Ga=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Ga=e.R16F}return Ga}function Pu(e){return e.l||(e.l=new Lr),e.l}function Y0(e){let t=Mr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Xi(e,2);return n||(n=Ms(Pu(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Nh(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Ga,Xe=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Dp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Ha(){return!!Xi(this,0)}la(){return!!Xi(this,1)}R(){return!!Xi(this,2)}ka(){return(t=Xi(e=this,0))||(t=Uh(e),t=new Uint8Array(t.map((n=>255*n))),e.g.push(t)),t;var e,t}ja(){return Uh(this)}O(){return X0(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=Mr(this),s=Pu(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=q0(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Pc(s,i,n),Qo(s,i,!1,(()=>{Y0(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Nh(this)})),Cu(s),Nh(this)}}e.push(n)}return new Xe(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Mr(this).deleteTexture(Xi(this,2)),Dp=-1}};Xe.prototype.close=Xe.prototype.close,Xe.prototype.clone=Xe.prototype.clone,Xe.prototype.getAsWebGLTexture=Xe.prototype.O,Xe.prototype.getAsFloat32Array=Xe.prototype.ja,Xe.prototype.getAsUint8Array=Xe.prototype.ka,Xe.prototype.hasWebGLTexture=Xe.prototype.R,Xe.prototype.hasFloat32Array=Xe.prototype.la,Xe.prototype.hasUint8Array=Xe.prototype.Ha;var Dp=250,Zx={color:"white",lineWidth:4,radius:6};function gh(e){return{...Zx,fillColor:(e=e||{}).color,...e}}function Wi(e,t){return e instanceof Function?e(t):e}function Up(e,t,n){return Math.max(Math.min(t,n),Math.min(Math.max(t,n),e))}function Po(e){if(!e.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return e.l}function Go(e){if(!e.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return e.j}function Np(e,t,n){if(t.R())n(t.O());else{let i=t.la()?t.ja():t.ka();e.m=e.m??new Lr;let s=Go(e);n((e=new Xe([i],t.m,!1,s.canvas,e.m,t.width,t.height)).O()),e.close()}}function Op(e,t,n,i){let s=(function(a){return a.g||(a.g=new qx),a.g})(e),r=Go(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;Qo(s,r,!0,(()=>{(function(c,l,h,u){let d=c.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,l),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,c.C),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),c.I&&(function(p,g){if(p!==g)return!1;p=p.entries(),g=g.entries();for(let[m,f]of p){p=m;let x=f;var y=g.next();if(y.done)return!1;let[_,b]=y.value;if(y=b,p!==_||x[0]!==y[0]||x[1]!==y[1]||x[2]!==y[2]||x[3]!==y[3])return!1}return!!g.next().done})(c.I,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j);else{c.I=u;let p=Array(1024).fill(0);u.forEach(((g,y)=>{if(g.length!==4)throw Error(`Color at index ${y} is not a four-channel value.`);p[4*y]=g[0],p[4*y+1]=g[1],p[4*y+2]=g[2],p[4*y+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,c.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(p))}})(s,t,o,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let a=s.g;a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,null),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,null)}))}function Fp(e,t,n,i){let s=Go(e),r=(function(c){return c.h||(c.h=new Yx),c.h})(e),o=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,a=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;Qo(r,s,!0,(()=>{var c=r.g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,t),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,r.j),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,o),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,r.C),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,a),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(c=r.g).activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,null),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,null)}))}var wn=class{constructor(e,t){e instanceof CanvasRenderingContext2D||e instanceof OffscreenCanvasRenderingContext2D?(this.l=e,this.j=t):this.j=e}Aa(e,t){if(e){var n=Po(this);t=gh(t),n.save();var i=n.canvas,s=0;for(let r of e)n.fillStyle=Wi(t.fillColor,{index:s,from:r}),n.strokeStyle=Wi(t.color,{index:s,from:r}),n.lineWidth=Wi(t.lineWidth,{index:s,from:r}),(e=new Path2D).arc(r.x*i.width,r.y*i.height,Wi(t.radius,{index:s,from:r}),0,2*Math.PI),n.fill(e),n.stroke(e),++s;n.restore()}}za(e,t,n){if(e&&t){var i=Po(this);n=gh(n),i.save();var s=i.canvas,r=0;for(let o of t){i.beginPath(),t=e[o.start];let a=e[o.end];t&&a&&(i.strokeStyle=Wi(n.color,{index:r,from:t,to:a}),i.lineWidth=Wi(n.lineWidth,{index:r,from:t,to:a}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(a.x*s.width,a.y*s.height)),++r,i.stroke()}i.restore()}}wa(e,t){let n=Po(this);t=gh(t),n.save(),n.beginPath(),n.lineWidth=Wi(t.lineWidth,{}),n.strokeStyle=Wi(t.color,{}),n.fillStyle=Wi(t.fillColor,{}),n.moveTo(e.originX,e.originY),n.lineTo(e.originX+e.width,e.originY),n.lineTo(e.originX+e.width,e.originY+e.height),n.lineTo(e.originX,e.originY+e.height),n.lineTo(e.originX,e.originY),n.stroke(),n.fill(),n.restore()}xa(e,t,n=[0,0,0,255]){this.l?(function(i,s,r,o){let a=Go(i);Np(i,s,(c=>{Op(i,c,r,o),(c=Po(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,n,t):Op(this,e.O(),n,t)}ya(e,t,n){this.l?(function(i,s,r,o){let a=Go(i);Np(i,s,(c=>{Fp(i,c,r,o),(c=Po(i)).drawImage(a.canvas,0,0,c.canvas.width,c.canvas.height)}))})(this,e,t,n):Fp(this,e.O(),t,n)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function Ai(e,t){switch(t){case 0:return e.g.find((n=>n instanceof ImageData));case 1:return e.g.find((n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Z0(e){var t=Ai(e,0);if(!t){t=Sr(e);let n=Lc(e),i=new Uint8Array(e.width*e.height*4);Pc(n,t,Ja(e)),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,i),Cu(n),t=new ImageData(new Uint8ClampedArray(i.buffer),e.width,e.height),e.g.push(t)}return t}function Ja(e){let t=Ai(e,2);if(!t){let n=Sr(e);t=$a(e);let i=Ai(e,1)||Z0(e);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Io(e)}return t}function Sr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when iniitializing the image.");return e.h||(e.h=xn(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function Lc(e){return e.l||(e.l=new Lr),e.l}function $a(e){let t=Sr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Ai(e,2);return n||(n=Ms(Lc(e),t),e.g.push(n),e.m=!0),t.bindTexture(t.TEXTURE_2D,n),n}function Io(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}function Bp(e){let t=Sr(e);return Qo(Lc(e),t,!0,(()=>(function(n,i){let s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();let r=s.width,o=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=o,n})(e,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(e.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return e.canvas.transferToImageBitmap()}))))}wn.prototype.close=wn.prototype.close,wn.prototype.drawConfidenceMask=wn.prototype.ya,wn.prototype.drawCategoryMask=wn.prototype.xa,wn.prototype.drawBoundingBox=wn.prototype.wa,wn.prototype.drawConnectors=wn.prototype.za,wn.prototype.drawLandmarks=wn.prototype.Aa,wn.lerp=function(e,t,n,i,s){return Up(i*(1-(e-t)/(n-t))+s*(1-(n-e)/(n-t)),i,s)},wn.clamp=Up;var nn=class{constructor(e,t,n,i,s,r,o){this.g=e,this.j=t,this.m=n,this.canvas=i,this.l=s,this.width=r,this.height=o,(this.j||this.m)&&--kp===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ga(){return!!Ai(this,0)}ma(){return!!Ai(this,1)}R(){return!!Ai(this,2)}Ea(){return Z0(this)}Da(){var e=Ai(this,1);return e||(Ja(this),$a(this),e=Bp(this),Io(this),this.g.push(e),this.j=!0),e}O(){return Ja(this)}clone(){let e=[];for(let t of this.g){let n;if(t instanceof ImageData)n=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Sr(this),s=Lc(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Pc(s,i,n),Qo(s,i,!1,(()=>{$a(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Io(this)})),Cu(s),Io(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Ja(this),$a(this),n=Bp(this),Io(this)}e.push(n)}return new nn(e,this.ma(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Ai(this,1).close(),this.m&&Sr(this).deleteTexture(Ai(this,2)),kp=-1}};nn.prototype.close=nn.prototype.close,nn.prototype.clone=nn.prototype.clone,nn.prototype.getAsWebGLTexture=nn.prototype.O,nn.prototype.getAsImageBitmap=nn.prototype.Da,nn.prototype.getAsImageData=nn.prototype.Ea,nn.prototype.hasWebGLTexture=nn.prototype.R,nn.prototype.hasImageBitmap=nn.prototype.ma,nn.prototype.hasImageData=nn.prototype.Ga;var kp=250;function hi(...e){return e.map((([t,n])=>({start:t,end:n})))}var jx=(function(e){return class extends e{Ma(){this.i._registerModelResourcesGraphService()}}})((zp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:G0()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){let t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){let n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),St(this,i||"input_audio",(r=>{St(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}fa(e){Ei(this,"__graph_config__",(t=>{e(t)})),St(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){let r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),St(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){St(this,t,(i=>{let[s,r]=Rp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){St(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){St(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){St(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){St(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){St(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){St(this,t,(i=>{St(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){St(this,t,(i=>{Cp(this,Object.keys(e),(s=>{Cp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){St(this,n,(s=>{St(this,t,(r=>{let o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){St(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){St(this,t,(i=>{let s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of e)St(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){St(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){St(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){St(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){St(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){St(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){St(this,t,(n=>{St(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){St(this,n,(i=>{St(this,t,(s=>{let r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){St(this,t,(n=>{let i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of e)St(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){Ei(this,e,t),St(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){us(this,e,t),St(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){Ei(this,e,t),St(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){us(this,e,t),St(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ei(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),St(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends zp{get ha(){return this.i}sa(e,t,n){St(this,t,(i=>{let[s,r]=Rp(this,e,i);this.ha._addBoundTextureAsImageToStream(i,s,r,n)}))}W(e,t){Ei(this,e,t),St(this,e,(n=>{this.ha._attachImageListener(n)}))}da(e,t){us(this,e,t),St(this,e,(n=>{this.ha._attachImageVectorListener(n)}))}})),zp,ei=class extends jx{};async function Kt(e,t,n){return(async function(i,s,r,o){return Xx(i,s,r,o)})(e,n.canvas??(G0()?void 0:document.createElement("canvas")),t,n)}function j0(e,t,n,i){if(e.V){let r=new d0;if(n?.regionOfInterest){if(!e.ra)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(0>s.left||0>s.top||1<s.right||1<s.bottom)throw Error("Expected RectF values to be in [0,1].");_t(r,1,(s.left+s.right)/2),_t(r,2,(s.top+s.bottom)/2),_t(r,4,s.right-s.left),_t(r,3,s.bottom-s.top)}else _t(r,1,.5),_t(r,2,.5),_t(r,4,1),_t(r,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(_t(r,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[o,a]=W0(t);n=Fe(r,3)*a/o,s=Fe(r,4)*o/a,_t(r,4,n),_t(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.V,i)}e.g.sa(t,e.ba,i??performance.now()),e.finishProcessing()}function ni(e,t,n){if(e.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");j0(e,t,n,e.J+1)}function Ui(e,t,n,i){if(!e.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");j0(e,t,n,i)}function br(e,t,n,i){var s=t.data;let r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Xe([s],n,!1,e.g.i.canvas,e.M,r,t),i?e.clone():e}var Rn=class extends Ka{constructor(e,t,n,i){super(e),this.g=e,this.ba=t,this.V=n,this.ra=i,this.M=new Lr}l(e,t=!0){if("runningMode"in e&&Vo(this.baseOptions,2,!!e.runningMode&&e.runningMode!=="IMAGE"),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.M.close(),super.close()}};Rn.prototype.close=Rn.prototype.close;var Zn=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},wt(e=this.h=new wc,0,1,t=new Ee),_t(this.h,2,.5),_t(this.h,3,.3)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&_t(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&_t(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},ni(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ui(this,e,n,t),this.j}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect_in"),ie(e,"detections");let t=new kn;ci(t,Cx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect_in"),te(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=o0(r),this.j.detections.push(H0(i));pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Zn.prototype.detectForVideo=Zn.prototype.G,Zn.prototype.detect=Zn.prototype.F,Zn.prototype.setOptions=Zn.prototype.o,Zn.createFromModelPath=async function(e,t){return Kt(Zn,e,{baseOptions:{modelAssetPath:t}})},Zn.createFromModelBuffer=function(e,t){return Kt(Zn,e,{baseOptions:{modelAssetBuffer:t}})},Zn.createFromOptions=function(e,t){return Kt(Zn,e,t)};var Lu=hi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Iu=hi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Du=hi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),K0=hi([474,475],[475,476],[476,477],[477,474]),Uu=hi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Nu=hi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),J0=hi([469,470],[470,471],[471,472],[472,469]),Ou=hi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),$0=[...Lu,...Iu,...Du,...Uu,...Nu,...Ou],Q0=hi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Hp(e){e.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Le=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.u={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,wt(e=this.h=new S0,0,1,t=new Ee),this.H=new M0,wt(this.h,0,3,this.H),this.j=new wc,wt(this.h,0,2,this.j),Pi(this.j,4,1),_t(this.j,2,.5),_t(this.H,2,.5),_t(this.h,4,.5)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numFaces"in e&&Pi(this.j,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&_t(this.j,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&_t(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&_t(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Hp(this),ni(this,e,t),this.u}G(e,t,n){return Hp(this),Ui(this,e,n,t),this.u}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"face_landmarks");let t=new kn;ci(t,Lx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=$o(r),this.u.faceLandmarks.push(Ac(i));pt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{pt(this,i)})),this.outputFaceBlendshapes&&(ie(e,"blendshapes"),te(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Ec(r),this.u.faceBlendshapes.push(Au(i.g()??[]));pt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{pt(this,i)}))),this.outputFacialTransformationMatrixes&&(ie(e,"face_geometry"),te(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ee(Px(r),u0,2))&&this.u.facialTransformationMatrixes.push({rows:ai($n(i,1),0)??0,columns:ai($n(i,2),0)??0,data:pr(i,3,Ss).slice()??[]});pt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Le.prototype.detectForVideo=Le.prototype.G,Le.prototype.detect=Le.prototype.F,Le.prototype.setOptions=Le.prototype.o,Le.createFromModelPath=function(e,t){return Kt(Le,e,{baseOptions:{modelAssetPath:t}})},Le.createFromModelBuffer=function(e,t){return Kt(Le,e,{baseOptions:{modelAssetBuffer:t}})},Le.createFromOptions=function(e,t){return Kt(Le,e,t)},Le.FACE_LANDMARKS_LIPS=Lu,Le.FACE_LANDMARKS_LEFT_EYE=Iu,Le.FACE_LANDMARKS_LEFT_EYEBROW=Du,Le.FACE_LANDMARKS_LEFT_IRIS=K0,Le.FACE_LANDMARKS_RIGHT_EYE=Uu,Le.FACE_LANDMARKS_RIGHT_EYEBROW=Nu,Le.FACE_LANDMARKS_RIGHT_IRIS=J0,Le.FACE_LANDMARKS_FACE_OVAL=Ou,Le.FACE_LANDMARKS_CONTOURS=$0,Le.FACE_LANDMARKS_TESSELATION=Q0;var Ti=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!0),wt(e=this.j=new E0,0,1,t=new Ee)}get baseOptions(){return ee(this.j,Ee,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){return super.l(e)}Pa(e,t,n){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:n,ni(this,e,i??{}),!this.h)return this.u}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"stylized_image");let t=new kn;ci(t,Ix,this.j);let n=new dn;zn(n,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"STYLIZED_IMAGE:stylized_image"),n.o(t),Hn(e,n),this.g.W("stylized_image",((i,s)=>{var r=!this.h,o=i.data,a=i.width;let c=a*(i=i.height);if(o instanceof Uint8Array)if(o.length===3*c){let l=new Uint8ClampedArray(4*c);for(let h=0;h<c;++h)l[4*h]=o[3*h],l[4*h+1]=o[3*h+1],l[4*h+2]=o[3*h+2],l[4*h+3]=255;o=new ImageData(l,a,i)}else{if(o.length!==4*c)throw Error("Unsupported channel count: "+o.length/c);o=new ImageData(new Uint8ClampedArray(o.buffer,o.byteOffset,o.length),a,i)}else if(!(o instanceof WebGLTexture))throw Error(`Unsupported format: ${o.constructor.name}`);a=new nn([o],!1,!1,this.g.i.canvas,this.M,a,i),this.u=r=r?a.clone():a,this.h&&this.h(r),pt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.u=null,this.h&&this.h(null),pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ti.prototype.stylize=Ti.prototype.Pa,Ti.prototype.setOptions=Ti.prototype.o,Ti.createFromModelPath=function(e,t){return Kt(Ti,e,{baseOptions:{modelAssetPath:t}})},Ti.createFromModelBuffer=function(e,t){return Kt(Ti,e,{baseOptions:{modelAssetBuffer:t}})},Ti.createFromOptions=function(e,t){return Kt(Ti,e,t)};var Fu=hi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Vp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Gp(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function Wp(e,t=!0){let n=[];for(let s of e){var i=Ec(s);e=[];for(let r of i.g())i=t&&$n(r,1)!=null?ai($n(r,1),0):-1,e.push({score:Fe(r,2)??0,index:i,categoryName:Ci(r,3)??"",displayName:Ci(r,4)??""});n.push(e)}return n}var Nn=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.v=new L0,0,1,t=new Ee),this.A=new Su,wt(this.v,0,2,this.A),this.u=new vu,wt(this.A,0,3,this.u),this.h=new R0,wt(this.A,0,2,this.h),this.j=new Dx,wt(this.v,0,3,this.j),_t(this.h,2,.5),_t(this.A,4,.5),_t(this.u,2,.5)}get baseOptions(){return ee(this.v,Ee,1)}set baseOptions(e){wt(this.v,0,1,e)}o(e){if(Pi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&_t(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&_t(this.A,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&_t(this.u,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new fr,n=t,i=Ih(e.cannedGesturesClassifierOptions,ee(this.j,fr,3)?.h());wt(n,0,2,i),wt(this.j,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&ee(this.j,fr,3)?.g();return e.customGesturesClassifierOptions?(wt(n=t=new fr,0,2,i=Ih(e.customGesturesClassifierOptions,ee(this.j,fr,4)?.h())),wt(this.j,0,4,t)):e.customGesturesClassifierOptions===void 0&&ee(this.j,fr,4)?.g(),this.l(e)}Ka(e,t){return Vp(this),ni(this,e,t),Gp(this)}La(e,t,n){return Vp(this),Ui(this,e,n,t),Gp(this)}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"hand_gestures"),ie(e,"hand_landmarks"),ie(e,"world_hand_landmarks"),ie(e,"handedness");let t=new kn;ci(t,Ox,this.v);let n=new dn;zn(n,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"HAND_GESTURES:hand_gestures"),te(n,"LANDMARKS:hand_landmarks"),te(n,"WORLD_LANDMARKS:world_hand_landmarks"),te(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=$o(r);let o=[];for(let a of Zi(i,l0,1))o.push({x:Fe(a,1)??0,y:Fe(a,2)??0,z:Fe(a,3)??0,visibility:Fe(a,4)??0});this.landmarks.push(o)}pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=mr(r);let o=[];for(let a of Zi(i,a0,1))o.push({x:Fe(a,1)??0,y:Fe(a,2)??0,z:Fe(a,3)??0,visibility:Fe(a,4)??0});this.worldLandmarks.push(o)}pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...Wp(i,!1)),pt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...Wp(i)),pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Xp(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Nn.prototype.recognizeForVideo=Nn.prototype.La,Nn.prototype.recognize=Nn.prototype.Ka,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=function(e,t){return Kt(Nn,e,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(e,t){return Kt(Nn,e,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(e,t){return Kt(Nn,e,t)},Nn.HAND_CONNECTIONS=Fu;var yn=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wt(e=this.j=new Su,0,1,t=new Ee),this.u=new vu,wt(this.j,0,3,this.u),this.h=new R0,wt(this.j,0,2,this.h),Pi(this.h,3,1),_t(this.h,2,.5),_t(this.u,2,.5),_t(this.j,4,.5)}get baseOptions(){return ee(this.j,Ee,1)}set baseOptions(e){wt(this.j,0,1,e)}o(e){return"numHands"in e&&Pi(this.h,3,e.numHands??1),"minHandDetectionConfidence"in e&&_t(this.h,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&_t(this.j,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&_t(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ni(this,e,t),Xp(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ui(this,e,n,t),Xp(this)}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"hand_landmarks"),ie(e,"world_hand_landmarks"),ie(e,"handedness");let t=new kn;ci(t,Nx,this.j);let n=new dn;zn(n,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"LANDMARKS:hand_landmarks"),te(n,"WORLD_LANDMARKS:world_hand_landmarks"),te(n,"HANDEDNESS:handedness"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=$o(r),this.landmarks.push(Ac(i));pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=mr(r),this.worldLandmarks.push(ko(i));pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;let a=[];for(let c of i){i=Ec(c);let l=[];for(let h of i.g())l.push({score:Fe(h,2)??0,index:ai($n(h,1),0)??-1,categoryName:Ci(h,3)??"",displayName:Ci(h,4)??""});a.push(l)}o.call(r,...a),pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};yn.prototype.detectForVideo=yn.prototype.G,yn.prototype.detect=yn.prototype.F,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return Kt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return Kt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return Kt(yn,e,t)},yn.HAND_CONNECTIONS=Fu;var tg=hi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function qp(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Yp(e){try{if(!e.I)return e.h;e.I(e.h)}finally{Cc(e)}}function Wa(e,t){e=$o(e),t.push(Ac(e))}var Se=class extends Rn{constructor(e,t){super(new ei(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,wt(e=this.A=new U0,0,1,t=new Ee),this.u=new vu,wt(this.A,0,2,this.u),this.aa=new Fx,wt(this.A,0,3,this.aa),this.j=new wc,wt(this.A,0,4,this.j),this.H=new M0,wt(this.A,0,5,this.H),this.v=new I0,wt(this.A,0,6,this.v),this.D=new D0,wt(this.A,0,7,this.D),_t(this.j,2,.5),_t(this.j,3,.3),_t(this.H,2,.5),_t(this.v,2,.5),_t(this.v,3,.3),_t(this.D,2,.5),_t(this.u,2,.5)}get baseOptions(){return ee(this.A,Ee,1)}set baseOptions(e){wt(this.A,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&_t(this.j,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&_t(this.j,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&_t(this.H,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&_t(this.v,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&_t(this.v,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&_t(this.D,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&_t(this.u,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.I=typeof t=="function"?t:n,qp(this),ni(this,e,i),Yp(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.I=typeof n=="function"?n:i,qp(this),Ui(this,e,s,t),Yp(this)}m(){var e=new vn;ve(e,"input_frames_image"),ie(e,"pose_landmarks"),ie(e,"pose_world_landmarks"),ie(e,"face_landmarks"),ie(e,"left_hand_landmarks"),ie(e,"left_hand_world_landmarks"),ie(e,"right_hand_landmarks"),ie(e,"right_hand_world_landmarks");let t=new kn,n=new Mp;wh(n,1,Ar("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))me(s,2,_c(r,lu,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof qi||Xo(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");wh(s,2,iu(r,!1,!1),Xs())}})(n,this.A.g());let i=new dn;zn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),cc(i,8,Mp,n),ge(i,"IMAGE:input_frames_image"),te(i,"POSE_LANDMARKS:pose_landmarks"),te(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),te(i,"FACE_LANDMARKS:face_landmarks"),te(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),te(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),te(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),te(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Hn(e,i),Rc(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Wa(s,this.h.poseLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=mr(s),o.push(ko(s)),pt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{pt(this,s)})),this.outputPoseSegmentationMasks&&(te(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),vr(this,"pose_segmentation_mask"),this.g.W("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[br(this,s,!0,!this.I)],pt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],pt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Wa(s,this.h.faceLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{pt(this,s)})),this.outputFaceBlendshapes&&(ie(e,"extra_blendshapes"),te(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Ec(s),o.push(Au(s.g()??[]))),pt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{pt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Wa(s,this.h.leftHandLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=mr(s),o.push(ko(s)),pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Wa(s,this.h.rightHandLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=mr(s),o.push(ko(s)),pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{pt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Se.prototype.detectForVideo=Se.prototype.G,Se.prototype.detect=Se.prototype.F,Se.prototype.setOptions=Se.prototype.o,Se.createFromModelPath=function(e,t){return Kt(Se,e,{baseOptions:{modelAssetPath:t}})},Se.createFromModelBuffer=function(e,t){return Kt(Se,e,{baseOptions:{modelAssetBuffer:t}})},Se.createFromOptions=function(e,t){return Kt(Se,e,t)},Se.HAND_CONNECTIONS=Fu,Se.POSE_CONNECTIONS=tg,Se.FACE_LANDMARKS_LIPS=Lu,Se.FACE_LANDMARKS_LEFT_EYE=Iu,Se.FACE_LANDMARKS_LEFT_EYEBROW=Du,Se.FACE_LANDMARKS_LEFT_IRIS=K0,Se.FACE_LANDMARKS_RIGHT_EYE=Uu,Se.FACE_LANDMARKS_RIGHT_EYEBROW=Nu,Se.FACE_LANDMARKS_RIGHT_IRIS=J0,Se.FACE_LANDMARKS_FACE_OVAL=Ou,Se.FACE_LANDMARKS_CONTOURS=$0,Se.FACE_LANDMARKS_TESSELATION=Q0;var jn=class extends Rn{constructor(e,t){super(new ei(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},wt(e=this.h=new N0,0,1,t=new Ee)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return wt(this.h,0,2,Ih(e,ee(this.h,Tc,2))),this.l(e)}ua(e,t){return this.j={classifications:[]},ni(this,e,t),this.j}va(e,t,n){return this.j={classifications:[]},Ui(this,e,n,t),this.j}m(){var e=new vn;ve(e,"input_image"),ve(e,"norm_rect"),ie(e,"classifications");let t=new kn;ci(t,kx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ge(n,"IMAGE:input_image"),ge(n,"NORM_RECT:norm_rect"),te(n,"CLASSIFICATIONS:classifications"),n.o(t),Hn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let o={classifications:Zi(r,Mx,1).map((a=>Au(ee(a,_u,4)?.g()??[],ai($n(a,2),0),Ci(a,3))))};return sc(ys(r,2))!=null&&(o.timestampMs=ai(sc(ys(r,2)),0)),o})(bx(i)),pt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};jn.prototype.classifyForVideo=jn.prototype.va,jn.prototype.classify=jn.prototype.ua,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(e,t){return Kt(jn,e,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(e,t){return Kt(jn,e,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(e,t){return Kt(jn,e,t)};var On=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!0),this.h=new O0,this.embeddings={embeddings:[]},wt(e=this.h,0,1,t=new Ee)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){var t=this.h,n=ee(this.h,bp,2);return n=n?n.clone():new bp,e.l2Normalize!==void 0?Vo(n,1,e.l2Normalize):"l2Normalize"in e&&me(n,1),e.quantize!==void 0?Vo(n,2,e.quantize):"quantize"in e&&me(n,2),wt(t,0,2,n),this.l(e)}Ba(e,t){return ni(this,e,t),this.embeddings}Ca(e,t,n){return Ui(this,e,n,t),this.embeddings}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"embeddings_out");let t=new kn;ci(t,zx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"EMBEDDINGS:embeddings_out"),n.o(t),Hn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=Ax(i),this.embeddings=(function(r){return{embeddings:Zi(r,Tx,1).map((o=>{let a={headIndex:ai($n(o,3),0)??-1,headName:Ci(o,4)??""};if(Lm(o,Ph,fh(o,1))!==void 0)o=pr(o=ee(o,Ph,fh(o,1)),1,Ss),a.floatEmbedding=o.slice();else{let c=new Uint8Array(0);a.quantizedEmbedding=ee(o,Ex,fh(o,2))?.qa()?.h()??c}return a})),timestampMs:ai(sc(ys(r,2)),0)}})(i),pt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};On.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=wp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=wp(Tp(e.quantizedEmbedding),Tp(t.quantizedEmbedding))}return e},On.prototype.embedForVideo=On.prototype.Ca,On.prototype.embed=On.prototype.Ba,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(e,t){return Kt(On,e,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(e,t){return Kt(On,e,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(e,t){return Kt(On,e,t)};var Oh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};function Zp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function jp(e){try{let t=new Oh(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Cc(e)}}Oh.prototype.close=Oh.prototype.close;var An=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Tu,this.v=new F0,wt(this.h,0,3,this.v),wt(e=this.h,0,1,t=new Ee)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?me(this.h,2,Ar(e.displayNamesLocale)):"displayNamesLocale"in e&&me(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){(function(e){let t=Zi(e.fa(),dn,1).filter((n=>Ci(n,1).includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],1<t.length)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(ee(t[0],kn,7)?.l()?.g()??new Map).forEach(((n,i)=>{e.u[Number(i)]=Ci(n,1)}))})(this)}ga(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Zp(this),ni(this,e,i),jp(this)}Na(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Zp(this),Ui(this,e,s,t),jp(this)}Fa(){return this.u}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect");let t=new kn;ci(t,k0,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),n.o(t),Hn(e,n),Rc(this,e),this.outputConfidenceMasks&&(ie(e,"confidence_masks"),te(n,"CONFIDENCE_MASKS:confidence_masks"),vr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>br(this,r,!0,!this.j))),pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],pt(this,i)}))),this.outputCategoryMask&&(ie(e,"category_mask"),te(n,"CATEGORY_MASK:category_mask"),vr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=br(this,i,!1,!this.j),pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,pt(this,i)}))),ie(e,"quality_scores"),te(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};An.prototype.getLabels=An.prototype.Fa,An.prototype.segmentForVideo=An.prototype.Na,An.prototype.segment=An.prototype.ga,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(e,t){return Kt(An,e,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(e,t){return Kt(An,e,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(e,t){return Kt(An,e,t)};var Fh=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){this.confidenceMasks?.forEach((e=>{e.close()})),this.categoryMask?.close()}};Fh.prototype.close=Fh.prototype.close;var Kx=class extends gt{constructor(e){super(e)}},Er=[0,Ue,-2],Jx=[0,Yi,-3,Be],Ic=[0,Yi,-3,Be,Yi,-1],eg=[0,Ic],$x=[0,eg,Er],Qx=[0,Ic,Er],ng=[0,Ic,Ue,-1],t2=[0,ng,Er],e2=[0,Yi,-3,Be,Er,-1],n2=[0,Yi,-3,Be,Li],_h=class extends gt{constructor(e){super(e)}},Kp=[0,Yi,-1,Be],ig=class extends gt{constructor(){super()}};ig.B=[1];var Jp=class extends gt{constructor(e){super(e)}},Bh=[1,2,3,4,5,6,7,8,9,10,14,15],i2=[0,Bh,fe,Ic,fe,Qx,fe,eg,fe,$x,fe,Kp,fe,n2,fe,Jx,fe,[0,he,Yi,-2,Be,Ue,Be,-1,2,Yi,Er],fe,ng,fe,t2,Yi,Er,he,fe,e2,fe,[0,Ve,Kp]],s2=[0,he,Ue,-1,Be],kh=class extends gt{constructor(){super()}};kh.B=[1],kh.prototype.g=bc([0,Ve,i2,he,s2]);var wi=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Tu,this.v=new F0,wt(this.h,0,3,this.v),wt(e=this.h,0,1,t=new Ee)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}ga(e,t,n,i){let s=typeof n!="function"?n:{};this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.J+1,i=new kh;let r=new Jp;var o=new Kx;if(Pi(o,1,255),wt(r,0,12,o),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var a=new _h;Vo(a,3,!0),_t(a,1,t.keypoint.x),_t(a,2,t.keypoint.y),No(r,5,Bh,a)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(a of(o=new ig,t.scribble))Vo(t=new _h,3,!0),_t(t,1,a.x),_t(t,2,a.y),cc(o,1,_h,t);No(r,15,Bh,o)}cc(i,1,Jp,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",n),ni(this,e,s);t:{try{let l=new Fh(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var c=l;break t}this.j(l)}finally{Cc(this)}c=void 0}return c}m(){var e=new vn;ve(e,"image_in"),ve(e,"roi_in"),ve(e,"norm_rect_in");let t=new kn;ci(t,k0,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),ge(n,"IMAGE:image_in"),ge(n,"ROI:roi_in"),ge(n,"NORM_RECT:norm_rect_in"),n.o(t),Hn(e,n),Rc(this,e),this.outputConfidenceMasks&&(ie(e,"confidence_masks"),te(n,"CONFIDENCE_MASKS:confidence_masks"),vr(this,"confidence_masks"),this.g.da("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>br(this,r,!0,!this.j))),pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],pt(this,i)}))),this.outputCategoryMask&&(ie(e,"category_mask"),te(n,"CATEGORY_MASK:category_mask"),vr(this,"category_mask"),this.g.W("category_mask",((i,s)=>{this.categoryMask=br(this,i,!1,!this.j),pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,pt(this,i)}))),ie(e,"quality_scores"),te(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};wi.prototype.segment=wi.prototype.ga,wi.prototype.setOptions=wi.prototype.o,wi.createFromModelPath=function(e,t){return Kt(wi,e,{baseOptions:{modelAssetPath:t}})},wi.createFromModelBuffer=function(e,t){return Kt(wi,e,{baseOptions:{modelAssetBuffer:t}})},wi.createFromOptions=function(e,t){return Kt(wi,e,t)};var Kn=class extends Rn{constructor(e,t){super(new ei(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},wt(e=this.h=new wu,0,1,t=new Ee)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?me(this.h,2,Ar(e.displayNamesLocale)):"displayNamesLocale"in e&&me(this.h,2),e.maxResults!==void 0?Pi(this.h,3,e.maxResults):"maxResults"in e&&me(this.h,3),e.scoreThreshold!==void 0?_t(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&me(this.h,4),e.categoryAllowlist!==void 0?ac(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&me(this.h,5),e.categoryDenylist!==void 0?ac(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&me(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},ni(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},Ui(this,e,n,t),this.j}m(){var e=new vn;ve(e,"input_frame_gpu"),ve(e,"norm_rect"),ie(e,"detections");let t=new kn;ci(t,Vx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.ObjectDetectorGraph"),ge(n,"IMAGE:input_frame_gpu"),ge(n,"NORM_RECT:norm_rect"),te(n,"DETECTIONS:detections"),n.o(t),Hn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=o0(r),this.j.detections.push(H0(i));pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Kn.prototype.detectForVideo=Kn.prototype.G,Kn.prototype.detect=Kn.prototype.F,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(e,t){return Kt(Kn,e,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(e,t){return Kt(Kn,e,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(e,t){return Kt(Kn,e,t)};var zh=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach((e=>{e.close()}))}};function $p(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Qp(e){try{let t=new zh(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.j)return t;e.j(t)}finally{Cc(e)}}zh.prototype.close=zh.prototype.close;var Fn=class extends Rn{constructor(e,t){super(new ei(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,wt(e=this.h=new z0,0,1,t=new Ee),this.D=new D0,wt(this.h,0,3,this.D),this.v=new I0,wt(this.h,0,2,this.v),Pi(this.v,4,1),_t(this.v,2,.5),_t(this.D,2,.5),_t(this.h,4,.5)}get baseOptions(){return ee(this.h,Ee,1)}set baseOptions(e){wt(this.h,0,1,e)}o(e){return"numPoses"in e&&Pi(this.v,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&_t(this.v,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&_t(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&_t(this.D,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,$p(this),ni(this,e,i),Qp(this)}G(e,t,n,i){let s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,$p(this),Ui(this,e,s,t),Qp(this)}m(){var e=new vn;ve(e,"image_in"),ve(e,"norm_rect"),ie(e,"normalized_landmarks"),ie(e,"world_landmarks"),ie(e,"segmentation_masks");let t=new kn;ci(t,Gx,this.h);let n=new dn;zn(n,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ge(n,"IMAGE:image_in"),ge(n,"NORM_RECT:norm_rect"),te(n,"NORM_LANDMARKS:normalized_landmarks"),te(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Hn(e,n),Rc(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=$o(r),this.landmarks.push(Ac(i));pt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],pt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=mr(r),this.worldLandmarks.push(ko(i));pt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],pt(this,i)})),this.outputSegmentationMasks&&(te(n,"SEGMENTATION_MASK:segmentation_masks"),vr(this,"segmentation_masks"),this.g.da("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>br(this,r,!0,!this.j))),pt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fn.prototype.detectForVideo=Fn.prototype.G,Fn.prototype.detect=Fn.prototype.F,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=function(e,t){return Kt(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return Kt(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return Kt(Fn,e,t)},Fn.POSE_CONNECTIONS=tg;var le={colors:{bg:331034,fog:331034,champagneGold:16767334,deepGreen:202762,accentRed:10027008},quality:{high:{count:450,dustCount:2e3,snowCount:1e3,pixelRatio:2},medium:{count:390,dustCount:1200,snowCount:600,pixelRatio:1.5},low:{count:360,dustCount:1600,snowCount:720,pixelRatio:1}},particles:{treeHeight:24,treeRadius:8},render:{},camera:{z:50,minDistance:15,maxDistance:120},photos:{maxCount:120,loops:3,placeholderCount:5},preload:{manifest:"./images/manifest.json",fallbackImages:["https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=600","https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=600","https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=600"]},gestures:{fistExtensionRatio:1.5,openExtensionRatio:1.7,pinchRatio:.35,minHandSize:.02}},zt={mode:"TREE",focusTarget:null,hand:{detected:!1,x:0,y:0},rotation:{x:0,y:0},userControllingCamera:!1};function sg(){let e=new URLSearchParams(location.search).get("quality"),n=e!==null&&Object.prototype.hasOwnProperty.call(le.quality,e)?e:r2(),{count:i,dustCount:s,snowCount:r,pixelRatio:o}=le.quality[n];return Object.assign(le.particles,{count:i,dustCount:s,snowCount:r}),Object.assign(le.render,{pixelRatio:o}),le.activeQuality=n,n}function r2(){let e=window.matchMedia?.("(pointer: coarse)").matches,t=navigator.hardwareConcurrency||4,n=Math.min(window.innerWidth,window.innerHeight)<500;return e&&(n||t<=4)?"low":e||t<=4?"medium":"high"}var cr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},lr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},o2=0,rg=1,a2=2;var H1=1,c2=2,ts=3,Us=0,mn=1,Ze=2;var Ls=0,eo=1,oi=2,og=3,ag=4,l2=5,$s=100,h2=101,u2=102,cg=103,lg=104,d2=200,f2=201,p2=202,m2=203,vd=204,Md=205,g2=206,_2=207,y2=208,x2=209,v2=210,M2=211,S2=212,b2=213,E2=214,T2=0,w2=1,A2=2,hl=3,R2=4,C2=5,P2=6,L2=7,V1=0,I2=1,D2=2,Is=0,U2=1,N2=2,O2=3,mf=4,F2=5,B2=6;var G1=300,so=301,ro=302,Sd=303,bd=304,Vl=306,oo=1e3,mi=1001,Ed=1002,bn=1003,hg=1004;var Bu=1005;var si=1006,k2=1007;var ga=1008;var Ds=1009,z2=1010,H2=1011,gf=1012,W1=1013,Cs=1014,Ps=1015,_a=1016,X1=1017,q1=1018,er=1020,V2=1021,gi=1023,G2=1024,W2=1025,nr=1026,ao=1027,X2=1028,Y1=1029,q2=1030,Z1=1031,j1=1033,ku=33776,zu=33777,Hu=33778,Vu=33779,ug=35840,dg=35841,fg=35842,pg=35843,K1=36196,mg=37492,gg=37496,_g=37808,yg=37809,xg=37810,vg=37811,Mg=37812,Sg=37813,bg=37814,Eg=37815,Tg=37816,wg=37817,Ag=37818,Rg=37819,Cg=37820,Pg=37821,Gu=36492,Lg=36494,Ig=36495,Y2=36283,Dg=36284,Ug=36285,Ng=36286;var ul=2300,dl=2301,Wu=2302,Og=2400,Fg=2401,Bg=2402;var J1=3e3,ir=3001,Z2=3200,j2=3201,$1=0,K2=1,ri="",Ne="srgb",is="srgb-linear",_f="display-p3",Gl="display-p3-linear",fl="linear",Me="srgb",pl="rec709",ml="p3";var Ir=7680;var kg=519,J2=512,$2=513,Q2=514,Q1=515,tv=516,ev=517,nv=518,iv=519,Td=35044,Wl=35048;var zg="300 es",wd=1035,es=2e3,gl=2001,Fi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hg=1234567,ha=Math.PI/180,co=180/Math.PI;function ns(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[n&63|128]+fn[n>>8&255]+"-"+fn[n>>16&255]+fn[n>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Ye(e,t,n){return Math.max(t,Math.min(n,e))}function yf(e,t){return(e%t+t)%t}function sv(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function rv(e,t,n){return e!==t?(n-e)/(t-e):0}function ua(e,t,n){return(1-n)*e+n*t}function ov(e,t,n,i){return ua(e,t,1-Math.exp(-n*i))}function av(e,t=1){return t-Math.abs(yf(e,t*2)-t)}function cv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function lv(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function hv(e,t){return e+Math.floor(Math.random()*(t-e+1))}function uv(e,t){return e+Math.random()*(t-e)}function dv(e){return e*(.5-Math.random())}function fv(e){e!==void 0&&(Hg=e);let t=Hg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function pv(e){return e*ha}function mv(e){return e*co}function Ad(e){return(e&e-1)===0&&e!==0}function gv(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function _l(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function _v(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":e.set(a*h,c*u,c*d,a*l);break;case"YZY":e.set(c*d,a*h,c*u,a*l);break;case"ZXZ":e.set(c*u,c*d,a*h,a*l);break;case"XZX":e.set(a*h,c*g,c*p,a*l);break;case"YXY":e.set(c*p,a*h,c*g,a*l);break;case"ZYZ":e.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ue(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var vi={DEG2RAD:ha,RAD2DEG:co,generateUUID:ns,clamp:Ye,euclideanModulo:yf,mapLinear:sv,inverseLerp:rv,lerp:ua,damp:ov,pingpong:av,smoothstep:cv,smootherstep:lv,randInt:hv,randFloat:uv,randFloatSpread:dv,seededRandom:fv,degToRad:pv,radToDeg:mv,isPowerOfTwo:Ad,ceilPowerOfTwo:gv,floorPowerOfTwo:_l,setQuaternionFromProperEuler:_v,normalize:ue,denormalize:Oi},lt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],x=s[1],_=s[4],b=s[7],R=s[2],w=s[5],A=s[8];return r[0]=o*y+a*x+c*R,r[3]=o*m+a*_+c*w,r[6]=o*f+a*b+c*A,r[1]=l*y+h*x+u*R,r[4]=l*m+h*_+u*w,r[7]=l*f+h*b+u*A,r[2]=d*y+p*x+g*R,r[5]=d*m+p*_+g*w,r[8]=d*f+p*b+g*A,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return n*o*h-n*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=n*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*n-s*c)*y,t[5]=(s*r-a*n)*y,t[6]=p*y,t[7]=(i*c-l*n)*y,t[8]=(o*n-i*r)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Xu.makeScale(t,n)),this}rotate(t){return this.premultiply(Xu.makeRotation(-t)),this}translate(t,n){return this.premultiply(Xu.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xu=new jt;function t_(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ya(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function yv(){let e=ya("canvas");return e.style.display="block",e}var Vg={};function da(e){e in Vg||(Vg[e]=!0,console.warn(e))}var Gg=new jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wg=new jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Dc={[is]:{transfer:fl,primaries:pl,toReference:e=>e,fromReference:e=>e},[Ne]:{transfer:Me,primaries:pl,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[Gl]:{transfer:fl,primaries:ml,toReference:e=>e.applyMatrix3(Wg),fromReference:e=>e.applyMatrix3(Gg)},[_f]:{transfer:Me,primaries:ml,toReference:e=>e.convertSRGBToLinear().applyMatrix3(Wg),fromReference:e=>e.applyMatrix3(Gg).convertLinearToSRGB()}},xv=new Set([is,Gl]),de={enabled:!0,_workingColorSpace:is,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!xv.has(e))throw new Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let i=Dc[t].toReference,s=Dc[n].fromReference;return s(i(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return Dc[e].primaries},getTransfer:function(e){return e===ri?fl:Dc[e].transfer}};function no(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function qu(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Dr,yl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Dr===void 0&&(Dr=ya("canvas")),Dr.width=t.width,Dr.height=t.height;let i=Dr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Dr}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ya("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=no(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(no(n[i]/255)*255):n[i]=no(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vv=0,xl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=ns(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yu(s[o].image)):r.push(Yu(s[o]))}else r=Yu(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Yu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?yl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mv=0,Xn=class e extends Fi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=mi,s=mi,r=si,o=ga,a=gi,c=Ds,l=e.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=ns(),this.name="",this.source=new xl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ir?Ne:ri),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==G1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ne?ir:J1}set encoding(t){da("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ir?Ne:ri}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=G1;Xn.DEFAULT_ANISOTROPY=1;var we=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(l+1)/2,b=(p+1)/2,R=(f+1)/2,w=(h+d)/4,A=(u+y)/4,U=(g+m)/4;return _>b&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=A/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=U/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=U/r),this.set(i,s,r,n),this}let x=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rd=class extends Fi{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new we(0,0,t,n),this.scissorTest=!1,this.viewport=new we(0,0,t,n);let s={width:t,height:n,depth:1};i.encoding!==void 0&&(da("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ir?Ne:ri),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,n,i=1){(this.width!==t||this.height!==n||this.depth!==i)&&(this.width=t,this.height=n,this.depth=i,this.texture.image.width=t,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},t.texture.image);return this.texture.source=new xl(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class extends Rd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},vl=class extends Xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cd=class extends Xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=p,t[n+2]=g,t[n+3]=y;return}if(u!==y||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*y,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let R=Math.sqrt(_),w=Math.atan2(R,f*x);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let b=a*x;if(c=c*m+d*b,l=l*m+p*b,h=h*m+g*b,u=u*m+y*b,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[n]=c,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[n]=a*g+h*u+c*p-l*d,t[n+1]=c*g+h*d+l*u-a*p,t[n+2]=l*g+h*p+a*d-c*u,t[n+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-n)*h)/l,d=Math.sin(n*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=Math.random(),n=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(n*Math.cos(s),i*Math.sin(r),i*Math.cos(r),n*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Xg.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Xg.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zu.copy(this).projectOnVector(t),this.sub(Zu)}reflect(t){return this.sub(Zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zu=new C,Xg=new _i,rs=class{constructor(t=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ui.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ui.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ui.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ta),Nc.subVectors(this.max,ta),Ur.subVectors(t.a,ta),Nr.subVectors(t.b,ta),Or.subVectors(t.c,ta),Es.subVectors(Nr,Ur),Ts.subVectors(Or,Nr),Ys.subVectors(Ur,Or);let n=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Ys.z,Ys.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Ys.z,0,-Ys.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Ys.y,Ys.x,0];return!ju(n,Ur,Nr,Or,Nc)||(n=[1,0,0,0,1,0,0,0,1],!ju(n,Ur,Nr,Or,Nc))?!1:(Oc.crossVectors(Es,Ts),n=[Oc.x,Oc.y,Oc.z],ju(n,Ur,Nr,Or,Nc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ji=[new C,new C,new C,new C,new C,new C,new C,new C],ui=new C,Uc=new rs,Ur=new C,Nr=new C,Or=new C,Es=new C,Ts=new C,Ys=new C,ta=new C,Nc=new C,Oc=new C,Zs=new C;function ju(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Zs.fromArray(e,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=t.dot(Zs),l=n.dot(Zs),h=i.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Sv=new rs,ea=new C,Ku=new C,os=class{constructor(t=new C,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):Sv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ea.subVectors(t,this.center);let n=ea.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ku.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ea.copy(t.center).add(Ku)),this.expandByPoint(ea.copy(t.center).sub(Ku))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ki=new C,Ju=new C,Fc=new C,ws=new C,$u=new C,Bc=new C,Qu=new C,Ns=class{constructor(t=new C,n=new C(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ki.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Ju.copy(t).add(n).multiplyScalar(.5),Fc.copy(n).sub(t).normalize(),ws.copy(this.origin).sub(Ju);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Fc),a=ws.dot(this.direction),c=-ws.dot(Fc),l=ws.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ju).addScaledVector(Fc,d),p}intersectSphere(t,n){Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,n,i,s,r){$u.subVectors(n,t),Bc.subVectors(i,t),Qu.crossVectors($u,Bc);let o=this.direction.dot(Qu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,t);let c=a*this.direction.dot(Bc.crossVectors(ws,Bc));if(c<0)return null;let l=a*this.direction.dot($u.cross(ws));if(l<0||c+l>o)return null;let h=-a*ws.dot(Qu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class e{constructor(t,n,i,s,r,o,a,c,l,h,u,d,p,g,y,m){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,y,m)}set(t,n,i,s,r,o,a,c,l,h,u,d,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,y=a*u;n[0]=c*h,n[4]=-c*u,n[8]=l,n[1]=p+g*l,n[5]=d-y*l,n[9]=-a*c,n[2]=y-d*l,n[6]=g+p*l,n[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,y=l*u;n[0]=d+y*a,n[4]=g*a-p,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=p*a-g,n[6]=y+d*a,n[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,y=l*u;n[0]=d-y*a,n[4]=-o*u,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*h,n[9]=y-d*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,y=a*u;n[0]=c*h,n[4]=g*l-p,n[8]=d*l+y,n[1]=c*u,n[5]=y*l+d,n[9]=p*l-g,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,y=a*l;n[0]=c*h,n[4]=y-d*u,n[8]=g*u+p,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-l*h,n[6]=p*u+g,n[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,y=a*l;n[0]=c*h,n[4]=-u,n[8]=l*h,n[1]=d*u+y,n[5]=o*h,n[9]=p*u-g,n[2]=g*u-p,n[6]=a*h,n[10]=y*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bv,t,Ev)}lookAt(t,n,i){let s=this.elements;return Vn.subVectors(t,n),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),As.crossVectors(i,Vn),As.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),As.crossVectors(i,Vn)),As.normalize(),kc.crossVectors(Vn,As),s[0]=As.x,s[4]=kc.x,s[8]=Vn.x,s[1]=As.y,s[5]=kc.y,s[9]=Vn.y,s[2]=As.z,s[6]=kc.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],x=i[3],_=i[7],b=i[11],R=i[15],w=s[0],A=s[4],U=s[8],v=s[12],T=s[1],O=s[5],Y=s[9],it=s[13],I=s[2],N=s[6],G=s[10],q=s[14],X=s[3],W=s[7],Z=s[11],et=s[15];return r[0]=o*w+a*T+c*I+l*X,r[4]=o*A+a*O+c*N+l*W,r[8]=o*U+a*Y+c*G+l*Z,r[12]=o*v+a*it+c*q+l*et,r[1]=h*w+u*T+d*I+p*X,r[5]=h*A+u*O+d*N+p*W,r[9]=h*U+u*Y+d*G+p*Z,r[13]=h*v+u*it+d*q+p*et,r[2]=g*w+y*T+m*I+f*X,r[6]=g*A+y*O+m*N+f*W,r[10]=g*U+y*Y+m*G+f*Z,r[14]=g*v+y*it+m*q+f*et,r[3]=x*w+_*T+b*I+R*X,r[7]=x*A+_*O+b*N+R*W,r[11]=x*U+_*Y+b*G+R*Z,r[15]=x*v+_*it+b*q+R*et,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*p-i*c*p)+y*(+n*c*p-n*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+n*l*u-n*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+f*(-s*a*h-n*c*u+n*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],x=u*m*l-y*d*l+y*c*p-a*m*p-u*c*f+a*d*f,_=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,b=h*y*l-g*u*l+g*a*p-o*y*p-h*a*f+o*u*f,R=g*u*c-h*y*c-g*a*d+o*y*d+h*a*m-o*u*m,w=n*x+i*_+s*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=x*A,t[1]=(y*d*r-u*m*r-y*s*p+i*m*p+u*s*f-i*d*f)*A,t[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*f+i*c*f)*A,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*p-i*c*p)*A,t[4]=_*A,t[5]=(h*m*r-g*d*r+g*s*p-n*m*p-h*s*f+n*d*f)*A,t[6]=(g*c*r-o*m*r-g*s*l+n*m*l+o*s*f-n*c*f)*A,t[7]=(o*d*r-h*c*r+h*s*l-n*d*l-o*s*p+n*c*p)*A,t[8]=b*A,t[9]=(g*u*r-h*y*r-g*i*p+n*y*p+h*i*f-n*u*f)*A,t[10]=(o*y*r-g*a*r+g*i*l-n*y*l-o*i*f+n*a*f)*A,t[11]=(h*a*r-o*u*r-h*i*l+n*u*l+o*i*p-n*a*p)*A,t[12]=R*A,t[13]=(h*y*s-g*u*s+g*i*d-n*y*d-h*i*m+n*u*m)*A,t[14]=(g*a*s-o*y*s-g*i*c+n*y*c+o*i*m-n*a*m)*A,t[15]=(o*u*s-h*a*s+h*i*c-n*u*c-o*i*d+n*a*d)*A,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,y=o*h,m=o*u,f=a*u,x=c*l,_=c*h,b=c*u,R=i.x,w=i.y,A=i.z;return s[0]=(1-(y+f))*R,s[1]=(p+b)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(p-b)*w,s[5]=(1-(d+f))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+_)*A,s[9]=(m-x)*A,s[10]=(1-(d+y))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let l=1/r,h=1/o,u=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,n.setFromRotationMatrix(di),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=es){let c=this.elements,l=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),p,g;if(a===es)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gl)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=es){let c=this.elements,l=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*l,p=(i+s)*h,g,y;if(a===es)g=(o+r)*u,y=-2*u;else if(a===gl)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Fr=new C,di=new re,bv=new C(0,0,0),Ev=new C(1,1,1),As=new C,kc=new C,Vn=new C,qg=new re,Yg=new _i,Ml=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return qg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qg,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Yg.setFromEuler(this),this.setFromQuaternion(Yg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ml.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Tv=0,Zg=new C,Br=new _i,Ji=new re,zc=new C,na=new C,wv=new C,Av=new _i,jg=new C(1,0,0),Kg=new C(0,1,0),Jg=new C(0,0,1),Rv={type:"added"},Cv={type:"removed"},Ae=class e extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new C,n=new Ml,i=new _i,s=new C(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Br.setFromAxisAngle(t,n),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,n){return Br.setFromAxisAngle(t,n),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(jg,t)}rotateY(t){return this.rotateOnAxis(Kg,t)}rotateZ(t){return this.rotateOnAxis(Jg,t)}translateOnAxis(t,n){return Zg.copy(t).applyQuaternion(this.quaternion),this.position.add(Zg.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(jg,t)}translateY(t){return this.translateOnAxis(Kg,t)}translateZ(t){return this.translateOnAxis(Jg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?zc.copy(t):zc.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(na,zc,this.up):Ji.lookAt(zc,na,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Ji),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Cv)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,wv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++){let r=n[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new C(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new C,$i=new C,td=new C,Qi=new C,kr=new C,zr=new C,$g=new C,ed=new C,nd=new C,id=new C,Hc=!1,tr=class e{constructor(t=new C,n=new C,i=new C){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),fi.subVectors(t,n),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){fi.subVectors(s,n),$i.subVectors(i,n),td.subVectors(t,n);let o=fi.dot(fi),a=fi.dot($i),c=fi.dot(td),l=$i.dot($i),h=$i.dot(td),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getUV(t,n,i,s,r,o,a,c){return Hc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hc=!0),this.getInterpolation(t,n,i,s,r,o,a,c)}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static isFrontFacing(t,n,i,s){return fi.subVectors(i,n),$i.subVectors(t,n),fi.cross($i).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),fi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,i,s,r){return Hc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hc=!0),e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),zr.subVectors(r,i),ed.subVectors(t,i);let c=kr.dot(ed),l=zr.dot(ed);if(c<=0&&l<=0)return n.copy(i);nd.subVectors(t,s);let h=kr.dot(nd),u=zr.dot(nd);if(h>=0&&u<=h)return n.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(i).addScaledVector(kr,o);id.subVectors(t,r);let p=kr.dot(id),g=zr.dot(id);if(g>=0&&p<=g)return n.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),n.copy(i).addScaledVector(zr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return $g.subVectors(r,s),a=(u-h)/(u-h+(p-g)),n.copy(s).addScaledVector($g,a);let f=1/(m+y+d);return o=y*f,a=d*f,n.copy(i).addScaledVector(kr,o).addScaledVector(zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},e_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function sd(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ct=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=de.workingColorSpace){return this.r=t,this.g=n,this.b=i,de.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=de.workingColorSpace){if(t=yf(t,1),n=Ye(n,0,1),i=Ye(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=sd(o,r,t+1/3),this.g=sd(o,r,t),this.b=sd(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,n=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ne){let i=e_[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}copyLinearToSRGB(t){return this.r=qu(t.r),this.g=qu(t.g),this.b=qu(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return de.fromWorkingColorSpace(pn.copy(this),t),Math.round(Ye(pn.r*255,0,255))*65536+Math.round(Ye(pn.g*255,0,255))*256+Math.round(Ye(pn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=de.workingColorSpace){de.fromWorkingColorSpace(pn.copy(this),n);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,n=de.workingColorSpace){return de.fromWorkingColorSpace(pn.copy(this),n),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ne){de.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,i=pn.g,s=pn.b;return t!==Ne?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+n,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Rs),t.getHSL(Vc);let i=ua(Rs.h,Vc.h,n),s=ua(Rs.s,Vc.s,n),r=ua(Rs.l,Vc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Ct;Ct.NAMES=e_;var Pv=0,Bi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=eo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=Md,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==eo&&(i.blending=this.blending),this.side!==Us&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vd&&(i.blendSrc=this.blendSrc),this.blendDst!==Md&&(i.blendDst=this.blendDst),this.blendEquation!==$s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=V1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new C,Gc=new lt,je=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Td,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ps,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Gc.fromBufferAttribute(this,n),Gc.applyMatrix3(t),this.setXY(n,Gc.x,Gc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Oi(n,this.array)),n}setX(t,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Oi(n,this.array)),n}setY(t,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Oi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Oi(n,this.array)),n}setW(t,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Td&&(t.usage=this.usage),t}};var Sl=class extends je{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var bl=class extends je{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var oe=class extends je{constructor(t,n,i){super(new Float32Array(t),n,i)}};var Lv=0,ii=new re,rd=new Ae,Hr=new C,Gn=new rs,ia=new rs,sn=new C,Re=class e extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t_(t)?bl:Sl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,n,i){return ii.makeTranslation(t,n,i),this.applyMatrix4(ii),this}scale(t,n,i){return ii.makeScale(t,n,i),this.applyMatrix4(ii),this}lookAt(t){return rd.lookAt(t),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(t){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Gn.min,ia.min),Gn.expandByPoint(sn),sn.addVectors(Gn.max,ia.max),Gn.expandByPoint(sn)):(Gn.expandByPoint(ia.min),Gn.expandByPoint(ia.max))}Gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)sn.fromBufferAttribute(a,l),c&&(Hr.fromBufferAttribute(t,l),sn.add(Hr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=n.position.array,r=n.normal.array,o=n.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<a;T++)l[T]=new C,h[T]=new C;let u=new C,d=new C,p=new C,g=new lt,y=new lt,m=new lt,f=new C,x=new C;function _(T,O,Y){u.fromArray(s,T*3),d.fromArray(s,O*3),p.fromArray(s,Y*3),g.fromArray(o,T*2),y.fromArray(o,O*2),m.fromArray(o,Y*2),d.sub(u),p.sub(u),y.sub(g),m.sub(g);let it=1/(y.x*m.y-m.x*y.y);isFinite(it)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-y.y).multiplyScalar(it),x.copy(p).multiplyScalar(y.x).addScaledVector(d,-m.x).multiplyScalar(it),l[T].add(f),l[O].add(f),l[Y].add(f),h[T].add(x),h[O].add(x),h[Y].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let T=0,O=b.length;T<O;++T){let Y=b[T],it=Y.start,I=Y.count;for(let N=it,G=it+I;N<G;N+=3)_(i[N+0],i[N+1],i[N+2])}let R=new C,w=new C,A=new C,U=new C;function v(T){A.fromArray(r,T*3),U.copy(A);let O=l[T];R.copy(O),R.sub(A.multiplyScalar(A.dot(O))).normalize(),w.crossVectors(U,O);let it=w.dot(h[T])<0?-1:1;c[T*4]=R.x,c[T*4+1]=R.y,c[T*4+2]=R.z,c[T*4+3]=it}for(let T=0,O=b.length;T<O;++T){let Y=b[T],it=Y.start,I=Y.count;for(let N=it,G=it+I;N<G;N+=3)v(i[N+0]),v(i[N+1]),v(i[N+2])}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)sn.fromBufferAttribute(t,n),sn.normalize(),t.setXYZ(n,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,i);c.push(p)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(n));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qg=new re,js=new Ns,Wc=new os,t1=new C,Vr=new C,Gr=new C,Wr=new C,od=new C,Xc=new C,qc=new lt,Yc=new lt,Zc=new lt,e1=new C,n1=new C,i1=new C,jc=new C,Kc=new C,Gt=class extends Ae{constructor(t=new Re,n=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(od.fromBufferAttribute(u,t),o?Xc.addScaledVector(od,h):Xc.addScaledVector(od.sub(n),h))}n.add(Xc)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wc.copy(i.boundingSphere),Wc.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(Wc.containsPoint(js.origin)===!1&&(js.intersectSphere(Wc,t1)===null||js.origin.distanceToSquared(t1)>(t.far-t.near)**2))&&(Qg.copy(r).invert(),js.copy(t.ray).applyMatrix4(Qg),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,js)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,R=_;b<R;b+=3){let w=a.getX(b),A=a.getX(b+1),U=a.getX(b+2);s=Jc(this,f,t,i,l,h,u,w,A,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=a.getX(m),_=a.getX(m+1),b=a.getX(m+2);s=Jc(this,o,t,i,l,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],x=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,R=_;b<R;b+=3){let w=b,A=b+1,U=b+2;s=Jc(this,f,t,i,l,h,u,w,A,U),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=m,_=m+1,b=m+2;s=Jc(this,o,t,i,l,h,u,x,_,b),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function Iv(e,t,n,i,s,r,o,a){let c;if(t.side===mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Us,a),c===null)return null;Kc.copy(a),Kc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Kc);return l<n.near||l>n.far?null:{distance:l,point:Kc.clone(),object:e}}function Jc(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,Vr),e.getVertexPosition(c,Gr),e.getVertexPosition(l,Wr);let h=Iv(e,t,n,i,Vr,Gr,Wr,jc);if(h){s&&(qc.fromBufferAttribute(s,a),Yc.fromBufferAttribute(s,c),Zc.fromBufferAttribute(s,l),h.uv=tr.getInterpolation(jc,Vr,Gr,Wr,qc,Yc,Zc,new lt)),r&&(qc.fromBufferAttribute(r,a),Yc.fromBufferAttribute(r,c),Zc.fromBufferAttribute(r,l),h.uv1=tr.getInterpolation(jc,Vr,Gr,Wr,qc,Yc,Zc,new lt),h.uv2=h.uv1),o&&(e1.fromBufferAttribute(o,a),n1.fromBufferAttribute(o,c),i1.fromBufferAttribute(o,l),h.normal=tr.getInterpolation(jc,Vr,Gr,Wr,e1,n1,i1,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};tr.getNormal(Vr,Gr,Wr,u.normal),h.face=u}return h}var En=class e extends Re{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,n,t,o,r,0),g("z","y","x",1,-1,i,n,-t,o,r,1),g("x","z","y",1,1,t,i,n,s,o,2),g("x","z","y",1,-1,t,i,-n,s,o,3),g("x","y","z",1,-1,t,n,i,s,r,4),g("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(y,m,f,x,_,b,R,w,A,U,v){let T=b/A,O=R/U,Y=b/2,it=R/2,I=w/2,N=A+1,G=U+1,q=0,X=0,W=new C;for(let Z=0;Z<G;Z++){let et=Z*O-it;for(let dt=0;dt<N;dt++){let V=dt*T-Y;W[y]=V*x,W[m]=et*_,W[f]=I,l.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[f]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(dt/A),u.push(1-Z/U),q+=1}}for(let Z=0;Z<U;Z++)for(let et=0;et<A;et++){let dt=d+et+N*Z,V=d+et+N*(Z+1),K=d+(et+1)+N*(Z+1),ut=d+(et+1)+N*Z;c.push(dt,V,ut),c.push(V,K,ut),X+=6}a.addGroup(p,X,v),p+=X,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function Sn(e){let t={};for(let n=0;n<e.length;n++){let i=lo(e[n]);for(let s in i)t[s]=i[s]}return t}function Dv(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function n_(e){return e.getRenderTarget()===null?e.outputColorSpace:de.workingColorSpace}var Uv={clone:lo,merge:Sn},Nv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nv,this.fragmentShader=Ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lo(t.uniforms),this.uniformsGroups=Dv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},El=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=es}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends El{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(ha*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Xr=-90,qr=1,Pd=class extends Ae{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Xr,qr,t,n);s.layers=this.layers,this.add(s);let r=new cn(Xr,qr,t,n);r.layers=this.layers,this.add(r);let o=new cn(Xr,qr,t,n);o.layers=this.layers,this.add(o);let a=new cn(Xr,qr,t,n);a.layers=this.layers,this.add(a);let c=new cn(Xr,qr,t,n);c.layers=this.layers,this.add(c);let l=new cn(Xr,qr,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Tl=class extends Xn{constructor(t,n,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],n=n!==void 0?n:so,super(t,n,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ld=class extends ss{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];n.encoding!==void 0&&(da("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ir?Ne:ri),this.texture=new Tl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:si}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new En(5,5,5),r=new as({name:"CubemapFromEquirect",uniforms:lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ls});r.uniforms.tEquirect.value=n;let o=new Gt(s,r),a=n.minFilter;return n.minFilter===ga&&(n.minFilter=si),new Pd(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},ad=new C,Fv=new C,Bv=new jt,pi=class{constructor(t=new C(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=ad.subVectors(i,n).cross(Fv.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(ad),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||Bv.getNormalMatrix(t),s=this.coplanarPoint(ad).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new os,$c=new C,va=class{constructor(t=new pi,n=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=es){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],y=s[10],m=s[11],f=s[12],x=s[13],_=s[14],b=s[15];if(i[0].setComponents(c-r,d-l,m-p,b-f).normalize(),i[1].setComponents(c+r,d+l,m+p,b+f).normalize(),i[2].setComponents(c+o,d+h,m+g,b+x).normalize(),i[3].setComponents(c-o,d-h,m-g,b-x).normalize(),i[4].setComponents(c-a,d-u,m-y,b-_).normalize(),n===es)i[5].setComponents(c+a,d+u,m+y,b+_).normalize();else if(n===gl)i[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if($c.x=s.normal.x>0?t.max.x:t.min.x,$c.y=s.normal.y>0?t.max.y:t.min.y,$c.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($c)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function i_(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function kv(e,t){let n=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,g=e.createBuffer();e.bindBuffer(h,g),e.bufferData(h,u,d),l.onUploadCallback();let y;if(u instanceof Float32Array)y=e.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(n)y=e.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=e.SHORT;else if(u instanceof Uint32Array)y=e.UNSIGNED_INT;else if(u instanceof Int32Array)y=e.INT;else if(u instanceof Int8Array)y=e.BYTE;else if(u instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(e.bindBuffer(u,l),p.count===-1&&g.length===0&&e.bufferSubData(u,0,d),g.length!==0){for(let y=0,m=g.length;y<m;y++){let f=g[y];n?e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):e.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(n?e.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):e.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(e.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var cs=class e extends Re{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=n/c,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let x=f*d-o;for(let _=0;_<l;_++){let b=_*u-r;g.push(b,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let x=0;x<a;x++){let _=x+l*f,b=x+l*(f+1),R=x+1+l*(f+1),w=x+1+l*f;p.push(_,b,w),p.push(b,R,w)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},zv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$v=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,aM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,lM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gM="gl_FragColor = linearToOutputTexel( gl_FragColor );",_M=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,yM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,SM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,RM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,CM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,PM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,DM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,UM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,BM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,kM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,HM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,VM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,qM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,YM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,KM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$M=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QM=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,e3=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,n3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,i3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,s3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,r3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,m3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,E3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,T3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,A3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,C3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Y3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Z3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,j3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,oS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,aS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_S=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:zv,alphahash_pars_fragment:Hv,alphamap_fragment:Vv,alphamap_pars_fragment:Gv,alphatest_fragment:Wv,alphatest_pars_fragment:Xv,aomap_fragment:qv,aomap_pars_fragment:Yv,batching_pars_vertex:Zv,batching_vertex:jv,begin_vertex:Kv,beginnormal_vertex:Jv,bsdfs:$v,iridescence_fragment:Qv,bumpmap_pars_fragment:tM,clipping_planes_fragment:eM,clipping_planes_pars_fragment:nM,clipping_planes_pars_vertex:iM,clipping_planes_vertex:sM,color_fragment:rM,color_pars_fragment:oM,color_pars_vertex:aM,color_vertex:cM,common:lM,cube_uv_reflection_fragment:hM,defaultnormal_vertex:uM,displacementmap_pars_vertex:dM,displacementmap_vertex:fM,emissivemap_fragment:pM,emissivemap_pars_fragment:mM,colorspace_fragment:gM,colorspace_pars_fragment:_M,envmap_fragment:yM,envmap_common_pars_fragment:xM,envmap_pars_fragment:vM,envmap_pars_vertex:MM,envmap_physical_pars_fragment:DM,envmap_vertex:SM,fog_vertex:bM,fog_pars_vertex:EM,fog_fragment:TM,fog_pars_fragment:wM,gradientmap_pars_fragment:AM,lightmap_fragment:RM,lightmap_pars_fragment:CM,lights_lambert_fragment:PM,lights_lambert_pars_fragment:LM,lights_pars_begin:IM,lights_toon_fragment:UM,lights_toon_pars_fragment:NM,lights_phong_fragment:OM,lights_phong_pars_fragment:FM,lights_physical_fragment:BM,lights_physical_pars_fragment:kM,lights_fragment_begin:zM,lights_fragment_maps:HM,lights_fragment_end:VM,logdepthbuf_fragment:GM,logdepthbuf_pars_fragment:WM,logdepthbuf_pars_vertex:XM,logdepthbuf_vertex:qM,map_fragment:YM,map_pars_fragment:ZM,map_particle_fragment:jM,map_particle_pars_fragment:KM,metalnessmap_fragment:JM,metalnessmap_pars_fragment:$M,morphcolor_vertex:QM,morphnormal_vertex:t3,morphtarget_pars_vertex:e3,morphtarget_vertex:n3,normal_fragment_begin:i3,normal_fragment_maps:s3,normal_pars_fragment:r3,normal_pars_vertex:o3,normal_vertex:a3,normalmap_pars_fragment:c3,clearcoat_normal_fragment_begin:l3,clearcoat_normal_fragment_maps:h3,clearcoat_pars_fragment:u3,iridescence_pars_fragment:d3,opaque_fragment:f3,packing:p3,premultiplied_alpha_fragment:m3,project_vertex:g3,dithering_fragment:_3,dithering_pars_fragment:y3,roughnessmap_fragment:x3,roughnessmap_pars_fragment:v3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:S3,shadowmap_vertex:b3,shadowmask_pars_fragment:E3,skinbase_vertex:T3,skinning_pars_vertex:w3,skinning_vertex:A3,skinnormal_vertex:R3,specularmap_fragment:C3,specularmap_pars_fragment:P3,tonemapping_fragment:L3,tonemapping_pars_fragment:I3,transmission_fragment:D3,transmission_pars_fragment:U3,uv_pars_fragment:N3,uv_pars_vertex:O3,uv_vertex:F3,worldpos_vertex:B3,background_vert:k3,background_frag:z3,backgroundCube_vert:H3,backgroundCube_frag:V3,cube_vert:G3,cube_frag:W3,depth_vert:X3,depth_frag:q3,distanceRGBA_vert:Y3,distanceRGBA_frag:Z3,equirect_vert:j3,equirect_frag:K3,linedashed_vert:J3,linedashed_frag:$3,meshbasic_vert:Q3,meshbasic_frag:tS,meshlambert_vert:eS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:sS,meshnormal_vert:rS,meshnormal_frag:oS,meshphong_vert:aS,meshphong_frag:cS,meshphysical_vert:lS,meshphysical_frag:hS,meshtoon_vert:uS,meshtoon_frag:dS,points_vert:fS,points_frag:pS,shadow_vert:mS,shadow_frag:gS,sprite_vert:_S,sprite_frag:yS},ct={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Ni={basic:{uniforms:Sn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Sn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Sn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Sn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Sn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Sn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Sn([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Sn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Sn([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Sn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Sn([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Sn([ct.common,ct.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Sn([ct.lights,ct.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Ni.physical={uniforms:Sn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Qc={r:0,b:0,g:0};function xS(e,t,n,i,s,r,o){let a=new Ct(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(m,f){let x=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?n:t).get(_)),_===null?y(a,c):_&&_.isColor&&(y(_,1),x=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||x)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Vl)?(h===void 0&&(h=new Gt(new En(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:lo(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=de.getTransfer(_.colorSpace)!==Me,(u!==_||d!==_.version||p!==e.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=e.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Gt(new cs(2,2),new as({name:"BackgroundMaterial",uniforms:lo(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function y(m,f){m.getRGB(Qc,n_(e)),i.buffers.color.setClear(Qc.r,Qc.g,Qc.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),c=f,y(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,y(a,c)},render:g}}function vS(e,t,n,i){let s=e.getParameter(e.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(I,N,G,q,X){let W=!1;if(o){let Z=y(q,G,N);l!==Z&&(l=Z,p(l.object)),W=f(I,q,G,X),W&&x(I,q,G,X)}else{let Z=N.wireframe===!0;(l.geometry!==q.id||l.program!==G.id||l.wireframe!==Z)&&(l.geometry=q.id,l.program=G.id,l.wireframe=Z,W=!0)}X!==null&&n.update(X,e.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,U(I,N,G,q),X!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(X).buffer))}function d(){return i.isWebGL2?e.createVertexArray():r.createVertexArrayOES()}function p(I){return i.isWebGL2?e.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?e.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function y(I,N,G){let q=G.wireframe===!0,X=a[I.id];X===void 0&&(X={},a[I.id]=X);let W=X[N.id];W===void 0&&(W={},X[N.id]=W);let Z=W[q];return Z===void 0&&(Z=m(d()),W[q]=Z),Z}function m(I){let N=[],G=[],q=[];for(let X=0;X<s;X++)N[X]=0,G[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:q,object:I,attributes:{},index:null}}function f(I,N,G,q){let X=l.attributes,W=N.attributes,Z=0,et=G.getAttributes();for(let dt in et)if(et[dt].location>=0){let K=X[dt],ut=W[dt];if(ut===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor)),K===void 0||K.attribute!==ut||ut&&K.data!==ut.data)return!0;Z++}return l.attributesNum!==Z||l.index!==q}function x(I,N,G,q){let X={},W=N.attributes,Z=0,et=G.getAttributes();for(let dt in et)if(et[dt].location>=0){let K=W[dt];K===void 0&&(dt==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),dt==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let ut={};ut.attribute=K,K&&K.data&&(ut.data=K.data),X[dt]=ut,Z++}l.attributes=X,l.attributesNum=Z,l.index=q}function _(){let I=l.newAttributes;for(let N=0,G=I.length;N<G;N++)I[N]=0}function b(I){R(I,0)}function R(I,N){let G=l.newAttributes,q=l.enabledAttributes,X=l.attributeDivisors;G[I]=1,q[I]===0&&(e.enableVertexAttribArray(I),q[I]=1),X[I]!==N&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,N),X[I]=N)}function w(){let I=l.newAttributes,N=l.enabledAttributes;for(let G=0,q=N.length;G<q;G++)N[G]!==I[G]&&(e.disableVertexAttribArray(G),N[G]=0)}function A(I,N,G,q,X,W,Z){Z===!0?e.vertexAttribIPointer(I,N,G,X,W):e.vertexAttribPointer(I,N,G,q,X,W)}function U(I,N,G,q){if(i.isWebGL2===!1&&(I.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let X=q.attributes,W=G.getAttributes(),Z=N.defaultAttributeValues;for(let et in W){let dt=W[et];if(dt.location>=0){let V=X[et];if(V===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let K=V.normalized,ut=V.itemSize,vt=n.get(V);if(vt===void 0)continue;let yt=vt.buffer,Ot=vt.type,Ft=vt.bytesPerElement,Pt=i.isWebGL2===!0&&(Ot===e.INT||Ot===e.UNSIGNED_INT||V.gpuType===W1);if(V.isInterleavedBufferAttribute){let Jt=V.data,F=Jt.stride,Qe=V.offset;if(Jt.isInstancedInterleavedBuffer){for(let At=0;At<dt.locationSize;At++)R(dt.location+At,Jt.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Jt.meshPerAttribute*Jt.count)}else for(let At=0;At<dt.locationSize;At++)b(dt.location+At);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let At=0;At<dt.locationSize;At++)A(dt.location+At,ut/dt.locationSize,Ot,K,F*Ft,(Qe+ut/dt.locationSize*At)*Ft,Pt)}else{if(V.isInstancedBufferAttribute){for(let Jt=0;Jt<dt.locationSize;Jt++)R(dt.location+Jt,V.meshPerAttribute);I.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Jt=0;Jt<dt.locationSize;Jt++)b(dt.location+Jt);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let Jt=0;Jt<dt.locationSize;Jt++)A(dt.location+Jt,ut/dt.locationSize,Ot,K,ut*Ft,ut/dt.locationSize*Jt*Ft,Pt)}}else if(Z!==void 0){let K=Z[et];if(K!==void 0)switch(K.length){case 2:e.vertexAttrib2fv(dt.location,K);break;case 3:e.vertexAttrib3fv(dt.location,K);break;case 4:e.vertexAttrib4fv(dt.location,K);break;default:e.vertexAttrib1fv(dt.location,K)}}}}w()}function v(){Y();for(let I in a){let N=a[I];for(let G in N){let q=N[G];for(let X in q)g(q[X].object),delete q[X];delete N[G]}delete a[I]}}function T(I){if(a[I.id]===void 0)return;let N=a[I.id];for(let G in N){let q=N[G];for(let X in q)g(q[X].object),delete q[X];delete N[G]}delete a[I.id]}function O(I){for(let N in a){let G=a[N];if(G[I.id]===void 0)continue;let q=G[I.id];for(let X in q)g(q[X].object),delete q[X];delete G[I.id]}}function Y(){it(),h=!0,l!==c&&(l=c,p(l.object))}function it(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:Y,resetDefaultState:it,dispose:v,releaseStatesOfGeometry:T,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:b,disableUnusedAttributes:w}}function MS(e,t,n,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){e.drawArrays(r,h,u),n.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,g;if(s)p=e,g="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),n.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];n.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function SS(e,t,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&e.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),y=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=o||t.has("OES_texture_float"),R=_&&b,w=o?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function bS(e){let t=this,n=null,i=0,s=!1,r=!1,o=new pi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,f=e.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:i,_=x*4,b=f.clippingState||null;c.value=b,b=h(g,d,_,p);for(let R=0;R!==_;++R)b[R]=n[R];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,b=p;_!==y;++_,b+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function ES(e){let t=new WeakMap;function n(o,a){return a===Sd?o.mapping=so:a===bd&&(o.mapping=ro),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sd||a===bd)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ld(c.height/2);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var wl=class extends El{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Qr=4,s1=[.125,.215,.35,.446,.526,.582],Qs=20,cd=new wl,r1=new Ct,ld=null,hd=0,ud=0,Js=(1+Math.sqrt(5))/2,Yr=1/Js,o1=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Js,Yr),new C(0,Js,-Yr),new C(Yr,0,Js),new C(-Yr,0,Js),new C(Js,Yr,0),new C(-Js,Yr,0)],ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){ld=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ld,hd,ud),t.scissorTest=!1,tl(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===so||t.mapping===ro?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ld=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:_a,format:gi,colorSpace:is,depthBuffer:!1},s=a1(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=a1(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TS(r)),this._blurMaterial=wS(r,t,n)}return s}_compileMaterial(t){let n=new Gt(this._lodPlanes[0],t);this._renderer.compile(n,cd)}_sceneToCubeUV(t,n,i,s){let a=new cn(90,1,n,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(r1),h.toneMapping=Is,h.autoClear=!1;let p=new rn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),g=new Gt(new En,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(r1),y=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):x===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;tl(s,x*_,f>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===so||t.mapping===ro;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=c1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;tl(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,cd)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=o1[(s-1)%o1.length];this._blur(t,s-1,s,r,o)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qs-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Qs;m>Qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let f=[],x=0;for(let A=0;A<Qs;++A){let U=A/y,v=Math.exp(-U*U/2);f.push(v),A===0?x+=v:A<m&&(x+=2*v)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let b=this._sizeLods[s],R=3*b*(s>_-Qr?s-_+Qr:0),w=4*(this._cubeSize-b);tl(n,R,w,3*b,2*b),c.setRenderTarget(n),c.render(u,cd)}};function TS(e){let t=[],n=[],i=[],s=e,r=e-Qr+1+s1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-Qr?c=s1[o-e+Qr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,y=3,m=2,f=1,x=new Float32Array(y*g*p),_=new Float32Array(m*g*p),b=new Float32Array(f*g*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,U=w>2?0:-1,v=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];x.set(v,y*g*w),_.set(d,m*g*w);let T=[w,w,w,w,w,w];b.set(T,f*g*w)}let R=new Re;R.setAttribute("position",new je(x,y)),R.setAttribute("uv",new je(_,m)),R.setAttribute("faceIndex",new je(b,f)),t.push(R),s>Qr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function a1(e,t,n){let i=new ss(e,t,n);return i.texture.mapping=Vl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tl(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function wS(e,t,n){let i=new Float32Array(Qs),s=new C(0,1,0);return new as({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function c1(){return new as({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function l1(){return new as({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function AS(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sd||c===bd,h=c===so||c===ro;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return n===null&&(n=new ho(e)),u=l?n.fromEquirectangular(a,u):n.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){n===null&&(n=new ho(e));let d=l?n.fromEquirectangular(a):n.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function RS(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let s=n(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function CS(e,t,n,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let y=d.morphAttributes[g];for(let m=0,f=y.length;m<f;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],e.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let y=p[g];for(let m=0,f=y.length;m<f;m++)t.update(y[m],e.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let _=0,b=x.length;_<b;_+=3){let R=x[_+0],w=x[_+1],A=x[_+2];d.push(R,w,w,A,A,R)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let R=_+0,w=_+1,A=_+2;d.push(R,w,w,A,A,R)}}else return;let m=new(t_(d)?bl:Sl)(d,1);m.version=y;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function PS(e,t,n,i){let s=i.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,g){e.drawElements(r,g,a,p*c),n.update(g,r,1)}function u(p,g,y){if(y===0)return;let m,f;if(s)m=e,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,p*c,y),n.update(g,r,y)}function d(p,g,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<y;f++)this.render(p[f]/c,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,y);let f=0;for(let x=0;x<y;x++)f+=g[x];n.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function LS(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function IS(e,t){return e[0]-t[0]}function DS(e,t){return Math.abs(t[1])-Math.abs(e[1])}function US(e,t,n){let i={},s=new Float32Array(8),r=new WeakMap,o=new we,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,y=r.get(h);if(y===void 0||y.count!==g){let I=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",I)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],U=0;x===!0&&(U=1),_===!0&&(U=2),b===!0&&(U=3);let v=h.attributes.position.count*U,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let O=new Float32Array(v*T*4*g),Y=new vl(O,v,T,g);Y.type=Ps,Y.needsUpdate=!0;let it=U*4;for(let N=0;N<g;N++){let G=R[N],q=w[N],X=A[N],W=v*T*4*N;for(let Z=0;Z<G.count;Z++){let et=Z*it;x===!0&&(o.fromBufferAttribute(G,Z),O[W+et+0]=o.x,O[W+et+1]=o.y,O[W+et+2]=o.z,O[W+et+3]=0),_===!0&&(o.fromBufferAttribute(q,Z),O[W+et+4]=o.x,O[W+et+5]=o.y,O[W+et+6]=o.z,O[W+et+7]=0),b===!0&&(o.fromBufferAttribute(X,Z),O[W+et+8]=o.x,O[W+et+9]=o.y,O[W+et+10]=o.z,O[W+et+11]=X.itemSize===4?o.w:1)}}y={count:g,texture:Y,size:new lt(v,T)},r.set(h,y),h.addEventListener("dispose",I)}let m=0;for(let x=0;x<d.length;x++)m+=d[x];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(e,"morphTargetBaseInfluence",f),u.getUniforms().setValue(e,"morphTargetInfluences",d),u.getUniforms().setValue(e,"morphTargetsTexture",y.texture,n),u.getUniforms().setValue(e,"morphTargetsTextureSize",y.size)}else{let p=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==p){g=[];for(let _=0;_<p;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<p;_++){let b=g[_];b[0]=_,b[1]=d[_]}g.sort(DS);for(let _=0;_<8;_++)_<p&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(IS);let y=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let b=a[_],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(y&&h.getAttribute("morphTarget"+_)!==y[R]&&h.setAttribute("morphTarget"+_,y[R]),m&&h.getAttribute("morphNormal"+_)!==m[R]&&h.setAttribute("morphNormal"+_,m[R]),s[_]=w,f+=w):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let x=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(e,"morphTargetBaseInfluence",x),u.getUniforms().setValue(e,"morphTargetInfluences",s)}}return{update:c}}function NS(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var Al=class extends Xn{constructor(t,n,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:nr,h!==nr&&h!==ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===nr&&(i=Cs),i===void 0&&h===ao&&(i=er),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},s_=new Xn,r_=new Al(1,1);r_.compareFunction=Q1;var o_=new vl,a_=new Cd,c_=new Tl,h1=[],u1=[],d1=new Float32Array(16),f1=new Float32Array(9),p1=new Float32Array(4);function Mo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=h1[s];if(r===void 0&&(r=new Float32Array(s),h1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ke(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Je(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Xl(e,t){let n=u1[t];n===void 0&&(n=new Int32Array(t),u1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function OS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function FS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2fv(this.addr,t),Je(n,t)}}function BS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ke(n,t))return;e.uniform3fv(this.addr,t),Je(n,t)}}function kS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4fv(this.addr,t),Je(n,t)}}function zS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Je(n,t)}else{if(Ke(n,i))return;p1.set(i),e.uniformMatrix2fv(this.addr,!1,p1),Je(n,i)}}function HS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Je(n,t)}else{if(Ke(n,i))return;f1.set(i),e.uniformMatrix3fv(this.addr,!1,f1),Je(n,i)}}function VS(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ke(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Je(n,t)}else{if(Ke(n,i))return;d1.set(i),e.uniformMatrix4fv(this.addr,!1,d1),Je(n,i)}}function GS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function WS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2iv(this.addr,t),Je(n,t)}}function XS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3iv(this.addr,t),Je(n,t)}}function qS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4iv(this.addr,t),Je(n,t)}}function YS(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ZS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ke(n,t))return;e.uniform2uiv(this.addr,t),Je(n,t)}}function jS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ke(n,t))return;e.uniform3uiv(this.addr,t),Je(n,t)}}function KS(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ke(n,t))return;e.uniform4uiv(this.addr,t),Je(n,t)}}function JS(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r=this.type===e.SAMPLER_2D_SHADOW?r_:s_;n.setTexture2D(t||r,s)}function $S(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||a_,s)}function QS(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||c_,s)}function tb(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||o_,s)}function eb(e){switch(e){case 5126:return OS;case 35664:return FS;case 35665:return BS;case 35666:return kS;case 35674:return zS;case 35675:return HS;case 35676:return VS;case 5124:case 35670:return GS;case 35667:case 35671:return WS;case 35668:case 35672:return XS;case 35669:case 35673:return qS;case 5125:return YS;case 36294:return ZS;case 36295:return jS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return JS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return QS;case 36289:case 36303:case 36311:case 36292:return tb}}function nb(e,t){e.uniform1fv(this.addr,t)}function ib(e,t){let n=Mo(t,this.size,2);e.uniform2fv(this.addr,n)}function sb(e,t){let n=Mo(t,this.size,3);e.uniform3fv(this.addr,n)}function rb(e,t){let n=Mo(t,this.size,4);e.uniform4fv(this.addr,n)}function ob(e,t){let n=Mo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ab(e,t){let n=Mo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cb(e,t){let n=Mo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lb(e,t){e.uniform1iv(this.addr,t)}function hb(e,t){e.uniform2iv(this.addr,t)}function ub(e,t){e.uniform3iv(this.addr,t)}function db(e,t){e.uniform4iv(this.addr,t)}function fb(e,t){e.uniform1uiv(this.addr,t)}function pb(e,t){e.uniform2uiv(this.addr,t)}function mb(e,t){e.uniform3uiv(this.addr,t)}function gb(e,t){e.uniform4uiv(this.addr,t)}function _b(e,t,n){let i=this.cache,s=t.length,r=Xl(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||s_,r[o])}function yb(e,t,n){let i=this.cache,s=t.length,r=Xl(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||a_,r[o])}function xb(e,t,n){let i=this.cache,s=t.length,r=Xl(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||c_,r[o])}function vb(e,t,n){let i=this.cache,s=t.length,r=Xl(n,s);Ke(i,r)||(e.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||o_,r[o])}function Mb(e){switch(e){case 5126:return nb;case 35664:return ib;case 35665:return sb;case 35666:return rb;case 35674:return ob;case 35675:return ab;case 35676:return cb;case 5124:case 35670:return lb;case 35667:case 35671:return hb;case 35668:case 35672:return ub;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return gb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return vb}}var Id=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eb(n.type)}},Dd=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Mb(n.type)}},Ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},dd=/(\w+)(\])?(\[|\.)?/g;function m1(e,t){e.seq.push(t),e.map[t.id]=t}function Sb(e,t,n){let i=e.name,s=i.length;for(dd.lastIndex=0;;){let r=dd.exec(i),o=dd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){m1(n,l===void 0?new Id(a,e,t):new Dd(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new Ud(a),m1(n,u)),n=u}}}var io=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);Sb(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function g1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var bb=37297,Eb=0;function Tb(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function wb(e){let t=de.getPrimaries(de.workingColorSpace),n=de.getPrimaries(e),i;switch(t===n?i="":t===ml&&n===pl?i="LinearDisplayP3ToLinearSRGB":t===pl&&n===ml&&(i="LinearSRGBToLinearDisplayP3"),e){case is:case Gl:return[i,"LinearTransferOETF"];case Ne:case _f:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",e),[i,"LinearTransferOETF"]}}function _1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+Tb(e.getShaderSource(t),o)}else return s}function Ab(e,t){let n=wb(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Rb(e,t){let n;switch(t){case U2:n="Linear";break;case N2:n="Reinhard";break;case O2:n="OptimizedCineon";break;case mf:n="ACESFilmic";break;case B2:n="AgX";break;case F2:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Cb(e){return[e.extensionDerivatives||e.envMapCubeUVHeight||e.bumpMap||e.normalMapTangentSpace||e.clearcoatNormalMap||e.flatShading||e.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(e.extensionFragDepth||e.logarithmicDepthBuffer)&&e.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",e.extensionDrawBuffers&&e.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(e.extensionShaderTextureLOD||e.envMap||e.transmission)&&e.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(to).join(`
`)}function Pb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(to).join(`
`)}function Lb(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Ib(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function to(e){return e!==""}function y1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function x1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(e){return e.replace(Db,Nb)}var Ub=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Nb(e,t){let n=Wt[t];if(n===void 0){let i=Ub.get(t);if(i!==void 0)n=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Nd(n)}var Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(e){return e.replace(Ob,Fb)}function Fb(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M1(e){let t="precision "+e.precision+` float;
precision `+e.precision+" int;";return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===H1?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===c2?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===ts&&(t="SHADOWMAP_TYPE_VSM"),t}function kb(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case so:case ro:t="ENVMAP_TYPE_CUBE";break;case Vl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ro&&(t="ENVMAP_MODE_REFRACTION"),t}function Hb(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case V1:t="ENVMAP_BLENDING_MULTIPLY";break;case I2:t="ENVMAP_BLENDING_MIX";break;case D2:t="ENVMAP_BLENDING_ADD";break}return t}function Vb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Gb(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=Bb(n),l=kb(n),h=zb(n),u=Hb(n),d=Vb(n),p=n.isWebGL2?"":Cb(n),g=Pb(n),y=Lb(r),m=s.createProgram(),f,x,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(to).join(`
`),f.length>0&&(f+=`
`),x=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(to).join(`
`),x.length>0&&(x+=`
`)):(f=[M1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),x=[p,M1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Is?"#define TONE_MAPPING":"",n.toneMapping!==Is?Wt.tonemapping_pars_fragment:"",n.toneMapping!==Is?Rb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Ab("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(to).join(`
`)),o=Nd(o),o=y1(o,n),o=x1(o,n),a=Nd(a),a=y1(a,n),a=x1(a,n),o=v1(o),a=v1(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,x=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===zg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===zg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=_+f+o,R=_+x+a,w=g1(s,s.VERTEX_SHADER,b),A=g1(s,s.FRAGMENT_SHADER,R);s.attachShader(m,w),s.attachShader(m,A),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(Y){if(e.debug.checkShaderErrors){let it=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(w).trim(),N=s.getShaderInfoLog(A).trim(),G=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,w,A);else{let X=_1(s,w,"vertex"),W=_1(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+X+`
`+W)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(I===""||N==="")&&(q=!1);q&&(Y.diagnostics={runnable:G,programLog:it,vertexShader:{log:I,prefix:f},fragmentShader:{log:N,prefix:x}})}s.deleteShader(w),s.deleteShader(A),v=new io(s,m),T=Ib(s,m)}let v;this.getUniforms=function(){return v===void 0&&U(this),v};let T;this.getAttributes=function(){return T===void 0&&U(this),T};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,bb)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}var Wb=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Fd(t),n.set(t,i)),i}},Fd=class{constructor(t){this.id=Wb++,this.code=t,this.usedTimes=0}};function Xb(e,t,n,i,s,r,o){let a=new xa,c=new Od,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return v===0?"uv":`uv${v}`}function m(v,T,O,Y,it){let I=Y.fog,N=it.geometry,G=v.isMeshStandardMaterial?Y.environment:null,q=(v.isMeshStandardMaterial?n:t).get(v.envMap||G),X=q&&q.mapping===Vl?q.image.height:null,W=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,et=Z!==void 0?Z.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let V,K,ut,vt;if(W){let gn=Ni[W];V=gn.vertexShader,K=gn.fragmentShader}else V=v.vertexShader,K=v.fragmentShader,c.update(v),ut=c.getVertexShaderID(v),vt=c.getFragmentShaderID(v);let yt=e.getRenderTarget(),Ot=it.isInstancedMesh===!0,Ft=it.isBatchedMesh===!0,Pt=!!v.map,Jt=!!v.matcap,F=!!q,Qe=!!v.aoMap,At=!!v.lightMap,Ut=!!v.bumpMap,xt=!!v.normalMap,_e=!!v.displacementMap,Bt=!!v.emissiveMap,E=!!v.metalnessMap,M=!!v.roughnessMap,B=v.anisotropy>0,tt=v.clearcoat>0,$=v.iridescence>0,Q=v.sheen>0,Mt=v.transmission>0,ht=B&&!!v.anisotropyMap,mt=tt&&!!v.clearcoatMap,Lt=tt&&!!v.clearcoatNormalMap,Ht=tt&&!!v.clearcoatRoughnessMap,J=$&&!!v.iridescenceMap,$t=$&&!!v.iridescenceThicknessMap,P=Q&&!!v.sheenColorMap,j=Q&&!!v.sheenRoughnessMap,at=!!v.specularMap,nt=!!v.specularColorMap,bt=!!v.specularIntensityMap,Yt=Mt&&!!v.transmissionMap,Qt=Mt&&!!v.thicknessMap,Xt=!!v.gradientMap,ot=!!v.alphaMap,L=v.alphaTest>0,st=!!v.alphaHash,rt=!!v.extensions,Rt=!!N.attributes.uv1,Et=!!N.attributes.uv2,ne=!!N.attributes.uv3,se=Is;return v.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(se=e.toneMapping),{isWebGL2:h,shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:V,fragmentShader:K,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ft,instancing:Ot,instancingColor:Ot&&it.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:yt===null?e.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:is,map:Pt,matcap:Jt,envMap:F,envMapMode:F&&q.mapping,envMapCubeUVHeight:X,aoMap:Qe,lightMap:At,bumpMap:Ut,normalMap:xt,displacementMap:d&&_e,emissiveMap:Bt,normalMapObjectSpace:xt&&v.normalMapType===K2,normalMapTangentSpace:xt&&v.normalMapType===$1,metalnessMap:E,roughnessMap:M,anisotropy:B,anisotropyMap:ht,clearcoat:tt,clearcoatMap:mt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Ht,iridescence:$,iridescenceMap:J,iridescenceThicknessMap:$t,sheen:Q,sheenColorMap:P,sheenRoughnessMap:j,specularMap:at,specularColorMap:nt,specularIntensityMap:bt,transmission:Mt,transmissionMap:Yt,thicknessMap:Qt,gradientMap:Xt,opaque:v.transparent===!1&&v.blending===eo,alphaMap:ot,alphaTest:L,alphaHash:st,combine:v.combine,mapUv:Pt&&y(v.map.channel),aoMapUv:Qe&&y(v.aoMap.channel),lightMapUv:At&&y(v.lightMap.channel),bumpMapUv:Ut&&y(v.bumpMap.channel),normalMapUv:xt&&y(v.normalMap.channel),displacementMapUv:_e&&y(v.displacementMap.channel),emissiveMapUv:Bt&&y(v.emissiveMap.channel),metalnessMapUv:E&&y(v.metalnessMap.channel),roughnessMapUv:M&&y(v.roughnessMap.channel),anisotropyMapUv:ht&&y(v.anisotropyMap.channel),clearcoatMapUv:mt&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ht&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:P&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&y(v.sheenRoughnessMap.channel),specularMapUv:at&&y(v.specularMap.channel),specularColorMapUv:nt&&y(v.specularColorMap.channel),specularIntensityMapUv:bt&&y(v.specularIntensityMap.channel),transmissionMapUv:Yt&&y(v.transmissionMap.channel),thicknessMapUv:Qt&&y(v.thicknessMap.channel),alphaMapUv:ot&&y(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Rt,vertexUv2s:Et,vertexUv3s:ne,pointsUvs:it.isPoints===!0&&!!N.attributes.uv&&(Pt||ot),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:se,useLegacyLights:e._useLegacyLights,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ze,flipSided:v.side===mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:rt&&v.extensions.derivatives===!0,extensionFragDepth:rt&&v.extensions.fragDepth===!0,extensionDrawBuffers:rt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:rt&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function f(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)T.push(O),T.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(x(T,v),_(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function x(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let T=g[v.type],O;if(T){let Y=Ni[T];O=Uv.clone(Y.uniforms)}else O=v.uniforms;return O}function R(v,T){let O;for(let Y=0,it=l.length;Y<it;Y++){let I=l[Y];if(I.cacheKey===T){O=I,++O.usedTimes;break}}return O===void 0&&(O=new Gb(e,T,v,r),l.push(O)),O}function w(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),v.destroy()}}function A(v){c.remove(v)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:U}}function qb(){let e=new WeakMap;function t(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function n(r){e.delete(r)}function i(r,o,a){e.get(r)[o]=a}function s(){e=new WeakMap}return{get:t,remove:n,update:i,dispose:s}}function Yb(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function S1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function b1(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,p,g,y,m){let f=e[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},e[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=y,f.group=m),t++,f}function a(u,d,p,g,y,m){let f=o(u,d,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):n.push(f)}function c(u,d,p,g,y,m){let f=o(u,d,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):n.unshift(f)}function l(u,d){n.length>1&&n.sort(u||Yb),i.length>1&&i.sort(d||S1),s.length>1&&s.sort(d||S1)}function h(){for(let u=t,d=e.length;u<d;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zb(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new b1,e.set(i,[o])):s>=r.length?(o=new b1,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function jb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new C,color:new Ct};break;case"SpotLight":n={position:new C,direction:new C,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":n={color:new Ct,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=n,n}}}function Kb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Jb=0;function $b(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Qb(e,t){let n=new jb,i=Kb(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new C);let r=new C,o=new re,a=new re;function c(h,u){let d=0,p=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let y=0,m=0,f=0,x=0,_=0,b=0,R=0,w=0,A=0,U=0,v=0;h.sort($b);let T=u===!0?Math.PI:1;for(let Y=0,it=h.length;Y<it;Y++){let I=h[Y],N=I.color,G=I.intensity,q=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*G*T,p+=N.g*G*T,g+=N.b*G*T;else if(I.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(I.sh.coefficients[W],G);v++}else if(I.isDirectionalLight){let W=n.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){let Z=I.shadow,et=i.get(I);et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,s.directionalShadow[y]=et,s.directionalShadowMap[y]=X,s.directionalShadowMatrix[y]=I.shadow.matrix,b++}s.directional[y]=W,y++}else if(I.isSpotLight){let W=n.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(N).multiplyScalar(G*T),W.distance=q,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,s.spot[f]=W;let Z=I.shadow;if(I.map&&(s.spotLightMap[A]=I.map,A++,Z.updateMatrices(I),I.castShadow&&U++),s.spotLightMatrix[f]=Z.matrix,I.castShadow){let et=i.get(I);et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,s.spotShadow[f]=et,s.spotShadowMap[f]=X,w++}f++}else if(I.isRectAreaLight){let W=n.get(I);W.color.copy(N).multiplyScalar(G),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),s.rectArea[x]=W,x++}else if(I.isPointLight){let W=n.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity*T),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Z=I.shadow,et=i.get(I);et.shadowBias=Z.bias,et.shadowNormalBias=Z.normalBias,et.shadowRadius=Z.radius,et.shadowMapSize=Z.mapSize,et.shadowCameraNear=Z.camera.near,et.shadowCameraFar=Z.camera.far,s.pointShadow[m]=et,s.pointShadowMap[m]=X,s.pointShadowMatrix[m]=I.shadow.matrix,R++}s.point[m]=W,m++}else if(I.isHemisphereLight){let W=n.get(I);W.skyColor.copy(I.color).multiplyScalar(G*T),W.groundColor.copy(I.groundColor).multiplyScalar(G*T),s.hemi[_]=W,_++}}x>0&&(t.isWebGL2?e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):e.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_FLOAT_1,s.rectAreaLTC2=ct.LTC_FLOAT_2):e.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ct.LTC_HALF_1,s.rectAreaLTC2=ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==y||O.pointLength!==m||O.spotLength!==f||O.rectAreaLength!==x||O.hemiLength!==_||O.numDirectionalShadows!==b||O.numPointShadows!==R||O.numSpotShadows!==w||O.numSpotMaps!==A||O.numLightProbes!==v)&&(s.directional.length=y,s.spot.length=f,s.rectArea.length=x,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+A-U,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=v,O.directionalLength=y,O.pointLength=m,O.spotLength=f,O.rectAreaLength=x,O.hemiLength=_,O.numDirectionalShadows=b,O.numPointShadows=R,O.numSpotShadows=w,O.numSpotMaps=A,O.numLightProbes=v,s.version=Jb++)}function l(h,u){let d=0,p=0,g=0,y=0,m=0,f=u.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let b=h[x];if(b.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(b.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let R=s.rectArea[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(b.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let R=s.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function E1(e,t){let n=new Qb(e,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){n.setup(i,u)}function l(u){n.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:n},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function tE(e,t){let n=new WeakMap;function i(r,o=0){let a=n.get(r),c;return a===void 0?(c=new E1(e,t),n.set(r,[c])):o>=a.length?(c=new E1(e,t),a.push(c)):c=a[o],c}function s(){n=new WeakMap}return{get:i,dispose:s}}var Bd=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kd=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},eE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function iE(e,t,n){let i=new va,s=new lt,r=new lt,o=new we,a=new Bd({depthPacking:j2}),c=new kd,l={},h=n.maxTextureSize,u={[Us]:mn,[mn]:Us,[Ze]:Ze},d=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:eE,fragmentShader:nE}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=H1;let f=this.type;this.render=function(w,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=e.getRenderTarget(),T=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),Y=e.state;Y.setBlending(Ls),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let it=f!==ts&&this.type===ts,I=f===ts&&this.type!==ts;for(let N=0,G=w.length;N<G;N++){let q=w[N],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||it===!0||I===!0){let et=this.type!==ts?{minFilter:bn,magFilter:bn}:{};X.map!==null&&X.map.dispose(),X.map=new ss(s.x,s.y,et),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let Z=X.getViewportCount();for(let et=0;et<Z;et++){let dt=X.getViewport(et);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),Y.viewport(o),X.updateMatrices(q,et),i=X.getFrustum(),b(A,U,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===ts&&x(X,U),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(v,T,O)};function x(w,A){let U=t.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ss(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(A,null,U,d,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(A,null,U,p,y,null)}function _(w,A,U,v){let T=null,O=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)T=O;else if(T=U.isPointLight===!0?c:a,e.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=T.uuid,it=A.uuid,I=l[Y];I===void 0&&(I={},l[Y]=I);let N=I[it];N===void 0&&(N=T.clone(),I[it]=N,A.addEventListener("dispose",R)),T=N}if(T.visible=A.visible,T.wireframe=A.wireframe,v===ts?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,U.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=e.properties.get(T);Y.light=U}return T}function b(w,A,U,v,T){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===ts)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let it=t.update(w),I=w.material;if(Array.isArray(I)){let N=it.groups;for(let G=0,q=N.length;G<q;G++){let X=N[G],W=I[X.materialIndex];if(W&&W.visible){let Z=_(w,W,v,T);w.onBeforeShadow(e,w,A,U,it,Z,X),e.renderBufferDirect(U,null,it,Z,w,X),w.onAfterShadow(e,w,A,U,it,Z,X)}}}else if(I.visible){let N=_(w,I,v,T);w.onBeforeShadow(e,w,A,U,it,N,null),e.renderBufferDirect(U,null,it,N,w,null),w.onAfterShadow(e,w,A,U,it,N,null)}}let Y=w.children;for(let it=0,I=Y.length;it<I;it++)b(Y[it],A,U,v,T)}function R(w){w.target.removeEventListener("dispose",R);for(let U in l){let v=l[U],T=w.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function sE(e,t,n){let i=n.isWebGL2;function s(){let L=!1,st=new we,rt=null,Rt=new we(0,0,0,0);return{setMask:function(Et){rt!==Et&&!L&&(e.colorMask(Et,Et,Et,Et),rt=Et)},setLocked:function(Et){L=Et},setClear:function(Et,ne,se,tn,gn){gn===!0&&(Et*=tn,ne*=tn,se*=tn),st.set(Et,ne,se,tn),Rt.equals(st)===!1&&(e.clearColor(Et,ne,se,tn),Rt.copy(st))},reset:function(){L=!1,rt=null,Rt.set(-1,0,0,0)}}}function r(){let L=!1,st=null,rt=null,Rt=null;return{setTest:function(Et){Et?Ft(e.DEPTH_TEST):Pt(e.DEPTH_TEST)},setMask:function(Et){st!==Et&&!L&&(e.depthMask(Et),st=Et)},setFunc:function(Et){if(rt!==Et){switch(Et){case T2:e.depthFunc(e.NEVER);break;case w2:e.depthFunc(e.ALWAYS);break;case A2:e.depthFunc(e.LESS);break;case hl:e.depthFunc(e.LEQUAL);break;case R2:e.depthFunc(e.EQUAL);break;case C2:e.depthFunc(e.GEQUAL);break;case P2:e.depthFunc(e.GREATER);break;case L2:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}rt=Et}},setLocked:function(Et){L=Et},setClear:function(Et){Rt!==Et&&(e.clearDepth(Et),Rt=Et)},reset:function(){L=!1,st=null,rt=null,Rt=null}}}function o(){let L=!1,st=null,rt=null,Rt=null,Et=null,ne=null,se=null,tn=null,gn=null;return{setTest:function(pe){L||(pe?Ft(e.STENCIL_TEST):Pt(e.STENCIL_TEST))},setMask:function(pe){st!==pe&&!L&&(e.stencilMask(pe),st=pe)},setFunc:function(pe,_n,bi){(rt!==pe||Rt!==_n||Et!==bi)&&(e.stencilFunc(pe,_n,bi),rt=pe,Rt=_n,Et=bi)},setOp:function(pe,_n,bi){(ne!==pe||se!==_n||tn!==bi)&&(e.stencilOp(pe,_n,bi),ne=pe,se=_n,tn=bi)},setLocked:function(pe){L=pe},setClear:function(pe){gn!==pe&&(e.clearStencil(pe),gn=pe)},reset:function(){L=!1,st=null,rt=null,Rt=null,Et=null,ne=null,se=null,tn=null,gn=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,y=[],m=null,f=!1,x=null,_=null,b=null,R=null,w=null,A=null,U=null,v=new Ct(0,0,0),T=0,O=!1,Y=null,it=null,I=null,N=null,G=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=W>=2);let et=null,dt={},V=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),ut=new we().fromArray(V),vt=new we().fromArray(K);function yt(L,st,rt,Rt){let Et=new Uint8Array(4),ne=e.createTexture();e.bindTexture(L,ne),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let se=0;se<rt;se++)i&&(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)?e.texImage3D(st,0,e.RGBA,1,1,Rt,0,e.RGBA,e.UNSIGNED_BYTE,Et):e.texImage2D(st+se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Et);return ne}let Ot={};Ot[e.TEXTURE_2D]=yt(e.TEXTURE_2D,e.TEXTURE_2D,1),Ot[e.TEXTURE_CUBE_MAP]=yt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ot[e.TEXTURE_2D_ARRAY]=yt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ot[e.TEXTURE_3D]=yt(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ft(e.DEPTH_TEST),c.setFunc(hl),Bt(!1),E(rg),Ft(e.CULL_FACE),xt(Ls);function Ft(L){d[L]!==!0&&(e.enable(L),d[L]=!0)}function Pt(L){d[L]!==!1&&(e.disable(L),d[L]=!1)}function Jt(L,st){return p[L]!==st?(e.bindFramebuffer(L,st),p[L]=st,i&&(L===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=st),L===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=st)),!0):!1}function F(L,st){let rt=y,Rt=!1;if(L)if(rt=g.get(st),rt===void 0&&(rt=[],g.set(st,rt)),L.isWebGLMultipleRenderTargets){let Et=L.texture;if(rt.length!==Et.length||rt[0]!==e.COLOR_ATTACHMENT0){for(let ne=0,se=Et.length;ne<se;ne++)rt[ne]=e.COLOR_ATTACHMENT0+ne;rt.length=Et.length,Rt=!0}}else rt[0]!==e.COLOR_ATTACHMENT0&&(rt[0]=e.COLOR_ATTACHMENT0,Rt=!0);else rt[0]!==e.BACK&&(rt[0]=e.BACK,Rt=!0);Rt&&(n.isWebGL2?e.drawBuffers(rt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(rt))}function Qe(L){return m!==L?(e.useProgram(L),m=L,!0):!1}let At={[$s]:e.FUNC_ADD,[h2]:e.FUNC_SUBTRACT,[u2]:e.FUNC_REVERSE_SUBTRACT};if(i)At[cg]=e.MIN,At[lg]=e.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(At[cg]=L.MIN_EXT,At[lg]=L.MAX_EXT)}let Ut={[d2]:e.ZERO,[f2]:e.ONE,[p2]:e.SRC_COLOR,[vd]:e.SRC_ALPHA,[v2]:e.SRC_ALPHA_SATURATE,[y2]:e.DST_COLOR,[g2]:e.DST_ALPHA,[m2]:e.ONE_MINUS_SRC_COLOR,[Md]:e.ONE_MINUS_SRC_ALPHA,[x2]:e.ONE_MINUS_DST_COLOR,[_2]:e.ONE_MINUS_DST_ALPHA,[M2]:e.CONSTANT_COLOR,[S2]:e.ONE_MINUS_CONSTANT_COLOR,[b2]:e.CONSTANT_ALPHA,[E2]:e.ONE_MINUS_CONSTANT_ALPHA};function xt(L,st,rt,Rt,Et,ne,se,tn,gn,pe){if(L===Ls){f===!0&&(Pt(e.BLEND),f=!1);return}if(f===!1&&(Ft(e.BLEND),f=!0),L!==l2){if(L!==x||pe!==O){if((_!==$s||w!==$s)&&(e.blendEquation(e.FUNC_ADD),_=$s,w=$s),pe)switch(L){case eo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oi:e.blendFunc(e.ONE,e.ONE);break;case og:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ag:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case eo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case oi:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case og:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ag:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,R=null,A=null,U=null,v.set(0,0,0),T=0,x=L,O=pe}return}Et=Et||st,ne=ne||rt,se=se||Rt,(st!==_||Et!==w)&&(e.blendEquationSeparate(At[st],At[Et]),_=st,w=Et),(rt!==b||Rt!==R||ne!==A||se!==U)&&(e.blendFuncSeparate(Ut[rt],Ut[Rt],Ut[ne],Ut[se]),b=rt,R=Rt,A=ne,U=se),(tn.equals(v)===!1||gn!==T)&&(e.blendColor(tn.r,tn.g,tn.b,gn),v.copy(tn),T=gn),x=L,O=!1}function _e(L,st){L.side===Ze?Pt(e.CULL_FACE):Ft(e.CULL_FACE);let rt=L.side===mn;st&&(rt=!rt),Bt(rt),L.blending===eo&&L.transparent===!1?xt(Ls):xt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),a.setMask(L.colorWrite);let Rt=L.stencilWrite;l.setTest(Rt),Rt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),B(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ft(e.SAMPLE_ALPHA_TO_COVERAGE):Pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(L){Y!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),Y=L)}function E(L){L!==o2?(Ft(e.CULL_FACE),L!==it&&(L===rg?e.cullFace(e.BACK):L===a2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pt(e.CULL_FACE),it=L}function M(L){L!==I&&(X&&e.lineWidth(L),I=L)}function B(L,st,rt){L?(Ft(e.POLYGON_OFFSET_FILL),(N!==st||G!==rt)&&(e.polygonOffset(st,rt),N=st,G=rt)):Pt(e.POLYGON_OFFSET_FILL)}function tt(L){L?Ft(e.SCISSOR_TEST):Pt(e.SCISSOR_TEST)}function $(L){L===void 0&&(L=e.TEXTURE0+q-1),et!==L&&(e.activeTexture(L),et=L)}function Q(L,st,rt){rt===void 0&&(et===null?rt=e.TEXTURE0+q-1:rt=et);let Rt=dt[rt];Rt===void 0&&(Rt={type:void 0,texture:void 0},dt[rt]=Rt),(Rt.type!==L||Rt.texture!==st)&&(et!==rt&&(e.activeTexture(rt),et=rt),e.bindTexture(L,st||Ot[L]),Rt.type=L,Rt.texture=st)}function Mt(){let L=dt[et];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ht(){try{e.compressedTexImage2D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function mt(){try{e.compressedTexImage3D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{e.texSubImage2D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ht(){try{e.texSubImage3D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $t(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function P(){try{e.texStorage2D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{e.texStorage3D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{e.texImage2D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{e.texImage3D.apply(e,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function bt(L){ut.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),ut.copy(L))}function Yt(L){vt.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),vt.copy(L))}function Qt(L,st){let rt=u.get(st);rt===void 0&&(rt=new WeakMap,u.set(st,rt));let Rt=rt.get(L);Rt===void 0&&(Rt=e.getUniformBlockIndex(st,L.name),rt.set(L,Rt))}function Xt(L,st){let Rt=u.get(st).get(L);h.get(st)!==Rt&&(e.uniformBlockBinding(st,Rt,L.__bindingPointIndex),h.set(st,Rt))}function ot(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),i===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},et=null,dt={},p={},g=new WeakMap,y=[],m=null,f=!1,x=null,_=null,b=null,R=null,w=null,A=null,U=null,v=new Ct(0,0,0),T=0,O=!1,Y=null,it=null,I=null,N=null,G=null,ut.set(0,0,e.canvas.width,e.canvas.height),vt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ft,disable:Pt,bindFramebuffer:Jt,drawBuffers:F,useProgram:Qe,setBlending:xt,setMaterial:_e,setFlipSided:Bt,setCullFace:E,setLineWidth:M,setPolygonOffset:B,setScissorTest:tt,activeTexture:$,bindTexture:Q,unbindTexture:Mt,compressedTexImage2D:ht,compressedTexImage3D:mt,texImage2D:at,texImage3D:nt,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:P,texStorage3D:j,texSubImage2D:Lt,texSubImage3D:Ht,compressedTexSubImage2D:J,compressedTexSubImage3D:$t,scissor:bt,viewport:Yt,reset:ot}}function rE(e,t,n,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):ya("canvas")}function y(E,M,B,tt){let $=1;if((E.width>tt||E.height>tt)&&($=tt/Math.max(E.width,E.height)),$<1||M===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let Q=M?_l:Math.floor,Mt=Q($*E.width),ht=Q($*E.height);u===void 0&&(u=g(Mt,ht));let mt=B?g(Mt,ht):u;return mt.width=Mt,mt.height=ht,mt.getContext("2d").drawImage(E,0,0,Mt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Mt+"x"+ht+")."),mt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Ad(E.width)&&Ad(E.height)}function f(E){return a?!1:E.wrapS!==mi||E.wrapT!==mi||E.minFilter!==bn&&E.minFilter!==si}function x(E,M){return E.generateMipmaps&&M&&E.minFilter!==bn&&E.minFilter!==si}function _(E){e.generateMipmap(E)}function b(E,M,B,tt,$=!1){if(a===!1)return M;if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Q=M;if(M===e.RED&&(B===e.FLOAT&&(Q=e.R32F),B===e.HALF_FLOAT&&(Q=e.R16F),B===e.UNSIGNED_BYTE&&(Q=e.R8)),M===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(Q=e.R8UI),B===e.UNSIGNED_SHORT&&(Q=e.R16UI),B===e.UNSIGNED_INT&&(Q=e.R32UI),B===e.BYTE&&(Q=e.R8I),B===e.SHORT&&(Q=e.R16I),B===e.INT&&(Q=e.R32I)),M===e.RG&&(B===e.FLOAT&&(Q=e.RG32F),B===e.HALF_FLOAT&&(Q=e.RG16F),B===e.UNSIGNED_BYTE&&(Q=e.RG8)),M===e.RGBA){let Mt=$?fl:de.getTransfer(tt);B===e.FLOAT&&(Q=e.RGBA32F),B===e.HALF_FLOAT&&(Q=e.RGBA16F),B===e.UNSIGNED_BYTE&&(Q=Mt===Me?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function R(E,M,B){return x(E,B)===!0||E.isFramebufferTexture&&E.minFilter!==bn&&E.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function w(E){return E===bn||E===hg||E===Bu?e.NEAREST:e.LINEAR}function A(E){let M=E.target;M.removeEventListener("dispose",A),v(M),M.isVideoTexture&&h.delete(M)}function U(E){let M=E.target;M.removeEventListener("dispose",U),O(M)}function v(E){let M=i.get(E);if(M.__webglInit===void 0)return;let B=E.source,tt=d.get(B);if(tt){let $=tt[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&T(E),Object.keys(tt).length===0&&d.delete(B)}i.remove(E)}function T(E){let M=i.get(E);e.deleteTexture(M.__webglTexture);let B=E.source,tt=d.get(B);delete tt[M.__cacheKey],o.memory.textures--}function O(E){let M=E.texture,B=i.get(E),tt=i.get(M);if(tt.__webglTexture!==void 0&&(e.deleteTexture(tt.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(B.__webglFramebuffer[$]))for(let Q=0;Q<B.__webglFramebuffer[$].length;Q++)e.deleteFramebuffer(B.__webglFramebuffer[$][Q]);else e.deleteFramebuffer(B.__webglFramebuffer[$]);B.__webglDepthbuffer&&e.deleteRenderbuffer(B.__webglDepthbuffer[$])}else{if(Array.isArray(B.__webglFramebuffer))for(let $=0;$<B.__webglFramebuffer.length;$++)e.deleteFramebuffer(B.__webglFramebuffer[$]);else e.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&e.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&e.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let $=0;$<B.__webglColorRenderbuffer.length;$++)B.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(B.__webglColorRenderbuffer[$]);B.__webglDepthRenderbuffer&&e.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let $=0,Q=M.length;$<Q;$++){let Mt=i.get(M[$]);Mt.__webglTexture&&(e.deleteTexture(Mt.__webglTexture),o.memory.textures--),i.remove(M[$])}i.remove(M),i.remove(E)}let Y=0;function it(){Y=0}function I(){let E=Y;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function N(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function G(E,M){let B=i.get(E);if(E.isVideoTexture&&_e(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,E,M);return}}n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+M)}function q(E,M){let B=i.get(E);if(E.version>0&&B.__version!==E.version){ut(B,E,M);return}n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+M)}function X(E,M){let B=i.get(E);if(E.version>0&&B.__version!==E.version){ut(B,E,M);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+M)}function W(E,M){let B=i.get(E);if(E.version>0&&B.__version!==E.version){vt(B,E,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+M)}let Z={[oo]:e.REPEAT,[mi]:e.CLAMP_TO_EDGE,[Ed]:e.MIRRORED_REPEAT},et={[bn]:e.NEAREST,[hg]:e.NEAREST_MIPMAP_NEAREST,[Bu]:e.NEAREST_MIPMAP_LINEAR,[si]:e.LINEAR,[k2]:e.LINEAR_MIPMAP_NEAREST,[ga]:e.LINEAR_MIPMAP_LINEAR},dt={[J2]:e.NEVER,[iv]:e.ALWAYS,[$2]:e.LESS,[Q1]:e.LEQUAL,[Q2]:e.EQUAL,[nv]:e.GEQUAL,[tv]:e.GREATER,[ev]:e.NOTEQUAL};function V(E,M,B){if(B?(e.texParameteri(E,e.TEXTURE_WRAP_S,Z[M.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Z[M.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Z[M.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,et[M.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,et[M.minFilter])):(e.texParameteri(E,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(E,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(M.wrapS!==mi||M.wrapT!==mi)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(E,e.TEXTURE_MAG_FILTER,w(M.magFilter)),e.texParameteri(E,e.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==bn&&M.minFilter!==si&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let tt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===bn||M.minFilter!==Bu&&M.minFilter!==ga||M.type===Ps&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===_a&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(e.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function K(E,M){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));let tt=M.source,$=d.get(tt);$===void 0&&($={},d.set(tt,$));let Q=N(M);if(Q!==E.__cacheKey){$[Q]===void 0&&($[Q]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,B=!0),$[Q].usedTimes++;let Mt=$[E.__cacheKey];Mt!==void 0&&($[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&T(M)),E.__cacheKey=Q,E.__webglTexture=$[Q].texture}return B}function ut(E,M,B){let tt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(tt=e.TEXTURE_3D);let $=K(E,M),Q=M.source;n.bindTexture(tt,E.__webglTexture,e.TEXTURE0+B);let Mt=i.get(Q);if(Q.version!==Mt.__version||$===!0){n.activeTexture(e.TEXTURE0+B);let ht=de.getPrimaries(de.workingColorSpace),mt=M.colorSpace===ri?null:de.getPrimaries(M.colorSpace),Lt=M.colorSpace===ri||ht===mt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Ht=f(M)&&m(M.image)===!1,J=y(M.image,Ht,!1,s.maxTextureSize);J=Bt(M,J);let $t=m(J)||a,P=r.convert(M.format,M.colorSpace),j=r.convert(M.type),at=b(M.internalFormat,P,j,M.colorSpace,M.isVideoTexture);V(tt,M,$t);let nt,bt=M.mipmaps,Yt=a&&M.isVideoTexture!==!0&&at!==K1,Qt=Mt.__version===void 0||$===!0,Xt=R(M,J,$t);if(M.isDepthTexture)at=e.DEPTH_COMPONENT,a?M.type===Ps?at=e.DEPTH_COMPONENT32F:M.type===Cs?at=e.DEPTH_COMPONENT24:M.type===er?at=e.DEPTH24_STENCIL8:at=e.DEPTH_COMPONENT16:M.type===Ps&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===nr&&at===e.DEPTH_COMPONENT&&M.type!==gf&&M.type!==Cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Cs,j=r.convert(M.type)),M.format===ao&&at===e.DEPTH_COMPONENT&&(at=e.DEPTH_STENCIL,M.type!==er&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=er,j=r.convert(M.type))),Qt&&(Yt?n.texStorage2D(e.TEXTURE_2D,1,at,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,at,J.width,J.height,0,P,j,null));else if(M.isDataTexture)if(bt.length>0&&$t){Yt&&Qt&&n.texStorage2D(e.TEXTURE_2D,Xt,at,bt[0].width,bt[0].height);for(let ot=0,L=bt.length;ot<L;ot++)nt=bt[ot],Yt?n.texSubImage2D(e.TEXTURE_2D,ot,0,0,nt.width,nt.height,P,j,nt.data):n.texImage2D(e.TEXTURE_2D,ot,at,nt.width,nt.height,0,P,j,nt.data);M.generateMipmaps=!1}else Yt?(Qt&&n.texStorage2D(e.TEXTURE_2D,Xt,at,J.width,J.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,J.width,J.height,P,j,J.data)):n.texImage2D(e.TEXTURE_2D,0,at,J.width,J.height,0,P,j,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Yt&&Qt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xt,at,bt[0].width,bt[0].height,J.depth);for(let ot=0,L=bt.length;ot<L;ot++)nt=bt[ot],M.format!==gi?P!==null?Yt?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ot,0,0,0,nt.width,nt.height,J.depth,P,nt.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ot,at,nt.width,nt.height,J.depth,0,nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?n.texSubImage3D(e.TEXTURE_2D_ARRAY,ot,0,0,0,nt.width,nt.height,J.depth,P,j,nt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ot,at,nt.width,nt.height,J.depth,0,P,j,nt.data)}else{Yt&&Qt&&n.texStorage2D(e.TEXTURE_2D,Xt,at,bt[0].width,bt[0].height);for(let ot=0,L=bt.length;ot<L;ot++)nt=bt[ot],M.format!==gi?P!==null?Yt?n.compressedTexSubImage2D(e.TEXTURE_2D,ot,0,0,nt.width,nt.height,P,nt.data):n.compressedTexImage2D(e.TEXTURE_2D,ot,at,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?n.texSubImage2D(e.TEXTURE_2D,ot,0,0,nt.width,nt.height,P,j,nt.data):n.texImage2D(e.TEXTURE_2D,ot,at,nt.width,nt.height,0,P,j,nt.data)}else if(M.isDataArrayTexture)Yt?(Qt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Xt,at,J.width,J.height,J.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,P,j,J.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,at,J.width,J.height,J.depth,0,P,j,J.data);else if(M.isData3DTexture)Yt?(Qt&&n.texStorage3D(e.TEXTURE_3D,Xt,at,J.width,J.height,J.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,P,j,J.data)):n.texImage3D(e.TEXTURE_3D,0,at,J.width,J.height,J.depth,0,P,j,J.data);else if(M.isFramebufferTexture){if(Qt)if(Yt)n.texStorage2D(e.TEXTURE_2D,Xt,at,J.width,J.height);else{let ot=J.width,L=J.height;for(let st=0;st<Xt;st++)n.texImage2D(e.TEXTURE_2D,st,at,ot,L,0,P,j,null),ot>>=1,L>>=1}}else if(bt.length>0&&$t){Yt&&Qt&&n.texStorage2D(e.TEXTURE_2D,Xt,at,bt[0].width,bt[0].height);for(let ot=0,L=bt.length;ot<L;ot++)nt=bt[ot],Yt?n.texSubImage2D(e.TEXTURE_2D,ot,0,0,P,j,nt):n.texImage2D(e.TEXTURE_2D,ot,at,P,j,nt);M.generateMipmaps=!1}else Yt?(Qt&&n.texStorage2D(e.TEXTURE_2D,Xt,at,J.width,J.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,P,j,J)):n.texImage2D(e.TEXTURE_2D,0,at,P,j,J);x(M,$t)&&_(tt),Mt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function vt(E,M,B){if(M.image.length!==6)return;let tt=K(E,M),$=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+B);let Q=i.get($);if($.version!==Q.__version||tt===!0){n.activeTexture(e.TEXTURE0+B);let Mt=de.getPrimaries(de.workingColorSpace),ht=M.colorSpace===ri?null:de.getPrimaries(M.colorSpace),mt=M.colorSpace===ri||Mt===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Lt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ht=M.image[0]&&M.image[0].isDataTexture,J=[];for(let ot=0;ot<6;ot++)!Lt&&!Ht?J[ot]=y(M.image[ot],!1,!0,s.maxCubemapSize):J[ot]=Ht?M.image[ot].image:M.image[ot],J[ot]=Bt(M,J[ot]);let $t=J[0],P=m($t)||a,j=r.convert(M.format,M.colorSpace),at=r.convert(M.type),nt=b(M.internalFormat,j,at,M.colorSpace),bt=a&&M.isVideoTexture!==!0,Yt=Q.__version===void 0||tt===!0,Qt=R(M,$t,P);V(e.TEXTURE_CUBE_MAP,M,P);let Xt;if(Lt){bt&&Yt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Qt,nt,$t.width,$t.height);for(let ot=0;ot<6;ot++){Xt=J[ot].mipmaps;for(let L=0;L<Xt.length;L++){let st=Xt[L];M.format!==gi?j!==null?bt?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L,0,0,st.width,st.height,j,st.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L,nt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L,0,0,st.width,st.height,j,at,st.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L,nt,st.width,st.height,0,j,at,st.data)}}}else{Xt=M.mipmaps,bt&&Yt&&(Xt.length>0&&Qt++,n.texStorage2D(e.TEXTURE_CUBE_MAP,Qt,nt,J[0].width,J[0].height));for(let ot=0;ot<6;ot++)if(Ht){bt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,J[ot].width,J[ot].height,j,at,J[ot].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,nt,J[ot].width,J[ot].height,0,j,at,J[ot].data);for(let L=0;L<Xt.length;L++){let rt=Xt[L].image[ot].image;bt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L+1,0,0,rt.width,rt.height,j,at,rt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L+1,nt,rt.width,rt.height,0,j,at,rt.data)}}else{bt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,j,at,J[ot]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,nt,j,at,J[ot]);for(let L=0;L<Xt.length;L++){let st=Xt[L];bt?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L+1,0,0,j,at,st.image[ot]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ot,L+1,nt,j,at,st.image[ot])}}}x(M,P)&&_(e.TEXTURE_CUBE_MAP),Q.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function yt(E,M,B,tt,$,Q){let Mt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),mt=b(B.internalFormat,Mt,ht,B.colorSpace);if(!i.get(M).__hasExternalTextures){let Ht=Math.max(1,M.width>>Q),J=Math.max(1,M.height>>Q);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,Q,mt,Ht,J,M.depth,0,Mt,ht,null):n.texImage2D($,Q,mt,Ht,J,0,Mt,ht,null)}n.bindFramebuffer(e.FRAMEBUFFER,E),xt(M)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,$,i.get(B).__webglTexture,0,Ut(M)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,$,i.get(B).__webglTexture,Q),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ot(E,M,B){if(e.bindRenderbuffer(e.RENDERBUFFER,E),M.depthBuffer&&!M.stencilBuffer){let tt=a===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(B||xt(M)){let $=M.depthTexture;$&&$.isDepthTexture&&($.type===Ps?tt=e.DEPTH_COMPONENT32F:$.type===Cs&&(tt=e.DEPTH_COMPONENT24));let Q=Ut(M);xt(M)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Q,tt,M.width,M.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,tt,M.width,M.height)}else e.renderbufferStorage(e.RENDERBUFFER,tt,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,E)}else if(M.depthBuffer&&M.stencilBuffer){let tt=Ut(M);B&&xt(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,M.width,M.height):xt(M)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt,e.DEPTH24_STENCIL8,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,E)}else{let tt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let $=0;$<tt.length;$++){let Q=tt[$],Mt=r.convert(Q.format,Q.colorSpace),ht=r.convert(Q.type),mt=b(Q.internalFormat,Mt,ht,Q.colorSpace),Lt=Ut(M);B&&xt(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,mt,M.width,M.height):xt(M)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Lt,mt,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,mt,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ft(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let tt=i.get(M.depthTexture).__webglTexture,$=Ut(M);if(M.depthTexture.format===nr)xt(M)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,tt,0);else if(M.depthTexture.format===ao)xt(M)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Pt(E){let M=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ft(M.__webglFramebuffer,E)}else if(B){M.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[tt]),M.__webglDepthbuffer[tt]=e.createRenderbuffer(),Ot(M.__webglDepthbuffer[tt],E,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=e.createRenderbuffer(),Ot(M.__webglDepthbuffer,E,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Jt(E,M,B){let tt=i.get(E);M!==void 0&&yt(tt.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&Pt(E)}function F(E){let M=E.texture,B=i.get(E),tt=i.get(M);E.addEventListener("dispose",U),E.isWebGLMultipleRenderTargets!==!0&&(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=M.version,o.memory.textures++);let $=E.isWebGLCubeRenderTarget===!0,Q=E.isWebGLMultipleRenderTargets===!0,Mt=m(E)||a;if($){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let mt=0;mt<M.mipmaps.length;mt++)B.__webglFramebuffer[ht][mt]=e.createFramebuffer()}else B.__webglFramebuffer[ht]=e.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)B.__webglFramebuffer[ht]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(Q)if(s.drawBuffers){let ht=E.texture;for(let mt=0,Lt=ht.length;mt<Lt;mt++){let Ht=i.get(ht[mt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&xt(E)===!1){let ht=Q?M:[M];B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<ht.length;mt++){let Lt=ht[mt];B.__webglColorRenderbuffer[mt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);let Ht=r.convert(Lt.format,Lt.colorSpace),J=r.convert(Lt.type),$t=b(Lt.internalFormat,Ht,J,Lt.colorSpace,E.isXRRenderTarget===!0),P=Ut(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,P,$t,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if($){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),V(e.TEXTURE_CUBE_MAP,M,Mt);for(let ht=0;ht<6;ht++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)yt(B.__webglFramebuffer[ht][mt],E,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else yt(B.__webglFramebuffer[ht],E,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(M,Mt)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Q){let ht=E.texture;for(let mt=0,Lt=ht.length;mt<Lt;mt++){let Ht=ht[mt],J=i.get(Ht);n.bindTexture(e.TEXTURE_2D,J.__webglTexture),V(e.TEXTURE_2D,Ht,Mt),yt(B.__webglFramebuffer,E,Ht,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,0),x(Ht,Mt)&&_(e.TEXTURE_2D)}n.unbindTexture()}else{let ht=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?ht=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(ht,tt.__webglTexture),V(ht,M,Mt),a&&M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)yt(B.__webglFramebuffer[mt],E,M,e.COLOR_ATTACHMENT0,ht,mt);else yt(B.__webglFramebuffer,E,M,e.COLOR_ATTACHMENT0,ht,0);x(M,Mt)&&_(ht),n.unbindTexture()}E.depthBuffer&&Pt(E)}function Qe(E){let M=m(E)||a,B=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let tt=0,$=B.length;tt<$;tt++){let Q=B[tt];if(x(Q,M)){let Mt=E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,ht=i.get(Q).__webglTexture;n.bindTexture(Mt,ht),_(Mt),n.unbindTexture()}}}function At(E){if(a&&E.samples>0&&xt(E)===!1){let M=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],B=E.width,tt=E.height,$=e.COLOR_BUFFER_BIT,Q=[],Mt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ht=i.get(E),mt=E.isWebGLMultipleRenderTargets===!0;if(mt)for(let Lt=0;Lt<M.length;Lt++)n.bindFramebuffer(e.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ht.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){Q.push(e.COLOR_ATTACHMENT0+Lt),E.depthBuffer&&Q.push(Mt);let Ht=ht.__ignoreDepthValues!==void 0?ht.__ignoreDepthValues:!1;if(Ht===!1&&(E.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),mt&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ht.__webglColorRenderbuffer[Lt]),Ht===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[Mt]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[Mt])),mt){let J=i.get(M[Lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0)}e.blitFramebuffer(0,0,B,tt,0,0,B,tt,$,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Q)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),mt)for(let Lt=0;Lt<M.length;Lt++){n.bindFramebuffer(e.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.RENDERBUFFER,ht.__webglColorRenderbuffer[Lt]);let Ht=i.get(M[Lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ht.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Lt,e.TEXTURE_2D,Ht,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}}function Ut(E){return Math.min(s.maxSamples,E.samples)}function xt(E){let M=i.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _e(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Bt(E,M){let B=E.colorSpace,tt=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===wd||B!==is&&B!==ri&&(de.getTransfer(B)===Me?a===!1?t.has("EXT_sRGB")===!0&&tt===gi?(E.format=wd,E.minFilter=si,E.generateMipmaps=!1):M=yl.sRGBToLinear(M):(tt!==gi||$!==Ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}this.allocateTextureUnit=I,this.resetTextureUnits=it,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=Jt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=xt}function oE(e,t,n){let i=n.isWebGL2;function s(r,o=ri){let a,c=de.getTransfer(o);if(r===Ds)return e.UNSIGNED_BYTE;if(r===X1)return e.UNSIGNED_SHORT_4_4_4_4;if(r===q1)return e.UNSIGNED_SHORT_5_5_5_1;if(r===z2)return e.BYTE;if(r===H2)return e.SHORT;if(r===gf)return e.UNSIGNED_SHORT;if(r===W1)return e.INT;if(r===Cs)return e.UNSIGNED_INT;if(r===Ps)return e.FLOAT;if(r===_a)return i?e.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===V2)return e.ALPHA;if(r===gi)return e.RGBA;if(r===G2)return e.LUMINANCE;if(r===W2)return e.LUMINANCE_ALPHA;if(r===nr)return e.DEPTH_COMPONENT;if(r===ao)return e.DEPTH_STENCIL;if(r===wd)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===X2)return e.RED;if(r===Y1)return e.RED_INTEGER;if(r===q2)return e.RG;if(r===Z1)return e.RG_INTEGER;if(r===j1)return e.RGBA_INTEGER;if(r===ku||r===zu||r===Hu||r===Vu)if(c===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ku)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===zu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ku)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===zu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vu)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ug||r===dg||r===fg||r===pg)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ug)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dg)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===fg)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pg)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===K1)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===mg||r===gg)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===mg)return c===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===gg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_g||r===yg||r===xg||r===vg||r===Mg||r===Sg||r===bg||r===Eg||r===Tg||r===wg||r===Ag||r===Rg||r===Cg||r===Pg)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===_g)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===yg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Eg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ag)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pg)return c===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Gu||r===Lg||r===Ig)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Gu)return c===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lg)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ig)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Y2||r===Dg||r===Ug||r===Ng)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Gu)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Dg)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ug)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ng)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===er?i?e.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):e[r]!==void 0?e[r]:null}return{convert:s}}var zd=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wn=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},aE={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=n.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aE)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Hd=class extends Fi{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,y=n.getContextAttributes(),m=null,f=null,x=[],_=[],b=new lt,R=null,w=new cn;w.layers.enable(1),w.viewport=new we;let A=new cn;A.layers.enable(2),A.viewport=new we;let U=[w,A],v=new zd;v.layers.enable(1),v.layers.enable(2);let T=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=x[V];return K===void 0&&(K=new fa,x[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=x[V];return K===void 0&&(K=new fa,x[V]=K),K.getGripSpace()},this.getHand=function(V){let K=x[V];return K===void 0&&(K=new fa,x[V]=K),K.getHandSpace()};function Y(V){let K=_.indexOf(V.inputSource);if(K===-1)return;let ut=x[K];ut!==void 0&&(ut.update(V.inputSource,V.frame,l||o),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function it(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",I);for(let V=0;V<x.length;V++){let K=_[V];K!==null&&(_[V]=null,x[V].disconnect(K))}T=null,O=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,dt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",it),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await n.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,K),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new ss(p.framebufferWidth,p.framebufferHeight,{format:gi,type:Ds,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let K=null,ut=null,vt=null;y.depth&&(vt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=y.stencil?ao:nr,ut=y.stencil?er:Cs);let yt={colorFormat:n.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new ss(d.textureWidth,d.textureHeight,{format:gi,type:Ds,depthTexture:new Al(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Ot=t.properties.get(f);Ot.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(V){for(let K=0;K<V.removed.length;K++){let ut=V.removed[K],vt=_.indexOf(ut);vt>=0&&(_[vt]=null,x[vt].disconnect(ut))}for(let K=0;K<V.added.length;K++){let ut=V.added[K],vt=_.indexOf(ut);if(vt===-1){for(let Ot=0;Ot<x.length;Ot++)if(Ot>=_.length){_.push(ut),vt=Ot;break}else if(_[Ot]===null){_[Ot]=ut,vt=Ot;break}if(vt===-1)break}let yt=x[vt];yt&&yt.connect(ut)}}let N=new C,G=new C;function q(V,K,ut){N.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(ut.matrixWorld);let vt=N.distanceTo(G),yt=K.projectionMatrix.elements,Ot=ut.projectionMatrix.elements,Ft=yt[14]/(yt[10]-1),Pt=yt[14]/(yt[10]+1),Jt=(yt[9]+1)/yt[5],F=(yt[9]-1)/yt[5],Qe=(yt[8]-1)/yt[0],At=(Ot[8]+1)/Ot[0],Ut=Ft*Qe,xt=Ft*At,_e=vt/(-Qe+At),Bt=_e*-Qe;K.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Bt),V.translateZ(_e),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let E=Ft+_e,M=Pt+_e,B=Ut-Bt,tt=xt+(vt-Bt),$=Jt*Pt/M*E,Q=F*Pt/M*E;V.projectionMatrix.makePerspective(B,tt,$,Q,E,M),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function X(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;v.near=A.near=w.near=V.near,v.far=A.far=w.far=V.far,(T!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,O=v.far);let K=V.parent,ut=v.cameras;X(v,K);for(let vt=0;vt<ut.length;vt++)X(ut[vt],K);ut.length===2?q(v,w,A):v.projectionMatrix.copy(w.projectionMatrix),W(V,v,K)};function W(V,K,ut){ut===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=co*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)};let Z=null;function et(V,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let vt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,vt=!0);for(let yt=0;yt<ut.length;yt++){let Ot=ut[yt],Ft=null;if(p!==null)Ft=p.getViewport(Ot);else{let Jt=u.getViewSubImage(d,Ot);Ft=Jt.viewport,yt===0&&(t.setRenderTargetTextures(f,Jt.colorTexture,d.ignoreDepthValues?void 0:Jt.depthStencilTexture),t.setRenderTarget(f))}let Pt=U[yt];Pt===void 0&&(Pt=new cn,Pt.layers.enable(yt),Pt.viewport=new we,U[yt]=Pt),Pt.matrix.fromArray(Ot.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ot.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),yt===0&&(v.matrix.copy(Pt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),vt===!0&&v.cameras.push(Pt)}}for(let ut=0;ut<x.length;ut++){let vt=_[ut],yt=x[ut];vt!==null&&yt!==void 0&&yt.update(vt,K,l||o)}Z&&Z(V,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let dt=new i_;dt.setAnimationLoop(et),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}};function cE(e,t){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,n_(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,x,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===mn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===mn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f).envMap;if(x&&(m.envMap.value=x,m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=e._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,n(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,x,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=_*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lE(e,t,n,i){let s={},r={},o=[],a=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(x,_){let b=_.program;i.uniformBlockBinding(x,b)}function l(x,_){let b=s[x.id];b===void 0&&(g(x),b=h(x),s[x.id]=b,x.addEventListener("dispose",m));let R=_.program;i.updateUBOMapping(x,R);let w=t.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function h(x){let _=u();x.__bindingPointIndex=_;let b=e.createBuffer(),R=x.__size,w=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,R,w),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],b=x.uniforms,R=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let w=0,A=b.length;w<A;w++){let U=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,T=U.length;v<T;v++){let O=U[v];if(p(O,w,v,R)===!0){let Y=O.__offset,it=Array.isArray(O.value)?O.value:[O.value],I=0;for(let N=0;N<it.length;N++){let G=it[N],q=y(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,e.bufferSubData(e.UNIFORM_BUFFER,Y+I,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,Y,O.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(x,_,b,R){let w=x.value,A=_+"_"+b;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{let U=R[A];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return R[A]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(x){let _=x.uniforms,b=0,R=16;for(let A=0,U=_.length;A<U;A++){let v=Array.isArray(_[A])?_[A]:[_[A]];for(let T=0,O=v.length;T<O;T++){let Y=v[T],it=Array.isArray(Y.value)?Y.value:[Y.value];for(let I=0,N=it.length;I<N;I++){let G=it[I],q=y(G),X=b%R;X!==0&&R-X<q.boundary&&(b+=R-X),Y.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=q.storage}}}let w=b%R;return w>0&&(b+=R-w),x.__size=b,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),e.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)e.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ma=class{constructor(t={}){let{canvas:n=yv(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,f=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this._useLegacyLights=!1,this.toneMapping=Is,this.toneMappingExposure=1;let _=this,b=!1,R=0,w=0,A=null,U=-1,v=null,T=new we,O=new we,Y=null,it=new Ct(0),I=0,N=n.width,G=n.height,q=1,X=null,W=null,Z=new we(0,0,N,G),et=new we(0,0,N,G),dt=!1,V=new va,K=!1,ut=!1,vt=null,yt=new re,Ot=new lt,Ft=new C,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Jt(){return A===null?q:1}let F=i;function Qe(S,D){for(let z=0;z<S.length;z++){let H=S[z],k=n.getContext(H,D);if(k!==null)return k}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",ot,!1),n.addEventListener("webglcontextrestored",L,!1),n.addEventListener("webglcontextcreationerror",st,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&D.shift(),F=Qe(D,S),F===null)throw Qe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let At,Ut,xt,_e,Bt,E,M,B,tt,$,Q,Mt,ht,mt,Lt,Ht,J,$t,P,j,at,nt,bt,Yt;function Qt(){At=new RS(F),Ut=new SS(F,At,t),At.init(Ut),nt=new oE(F,At,Ut),xt=new sE(F,At,Ut),_e=new LS(F),Bt=new qb,E=new rE(F,At,xt,Bt,Ut,nt,_e),M=new ES(_),B=new AS(_),tt=new kv(F,Ut),bt=new vS(F,At,tt,Ut),$=new CS(F,tt,_e,bt),Q=new NS(F,$,tt,_e),P=new US(F,Ut,E),Ht=new bS(Bt),Mt=new Xb(_,M,B,At,Ut,bt,Ht),ht=new cE(_,Bt),mt=new Zb,Lt=new tE(At,Ut),$t=new xS(_,M,B,xt,Q,d,c),J=new iE(_,Q,Ut),Yt=new lE(F,_e,Ut,xt),j=new MS(F,At,_e,Ut),at=new PS(F,At,_e,Ut),_e.programs=Mt.programs,_.capabilities=Ut,_.extensions=At,_.properties=Bt,_.renderLists=mt,_.shadowMap=J,_.state=xt,_.info=_e}Qt();let Xt=new Hd(_,F);this.xr=Xt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=At.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=At.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(N,G,!1))},this.getSize=function(S){return S.set(N,G)},this.setSize=function(S,D,z=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=S,G=D,n.width=Math.floor(S*q),n.height=Math.floor(D*q),z===!0&&(n.style.width=S+"px",n.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(N*q,G*q).floor()},this.setDrawingBufferSize=function(S,D,z){N=S,G=D,q=z,n.width=Math.floor(S*z),n.height=Math.floor(D*z),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,D,z,H){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,D,z,H),xt.viewport(T.copy(Z).multiplyScalar(q).floor())},this.getScissor=function(S){return S.copy(et)},this.setScissor=function(S,D,z,H){S.isVector4?et.set(S.x,S.y,S.z,S.w):et.set(S,D,z,H),xt.scissor(O.copy(et).multiplyScalar(q).floor())},this.getScissorTest=function(){return dt},this.setScissorTest=function(S){xt.setScissorTest(dt=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){W=S},this.getClearColor=function(S){return S.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(S=!0,D=!0,z=!0){let H=0;if(S){let k=!1;if(A!==null){let ft=A.texture.format;k=ft===j1||ft===Z1||ft===Y1}if(k){let ft=A.texture.type,Tt=ft===Ds||ft===Cs||ft===gf||ft===er||ft===X1||ft===q1,It=$t.getClearColor(),Nt=$t.getClearAlpha(),qt=It.r,kt=It.g,Vt=It.b;Tt?(p[0]=qt,p[1]=kt,p[2]=Vt,p[3]=Nt,F.clearBufferuiv(F.COLOR,0,p)):(g[0]=qt,g[1]=kt,g[2]=Vt,g[3]=Nt,F.clearBufferiv(F.COLOR,0,g))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT),z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ot,!1),n.removeEventListener("webglcontextrestored",L,!1),n.removeEventListener("webglcontextcreationerror",st,!1),mt.dispose(),Lt.dispose(),Bt.dispose(),M.dispose(),B.dispose(),Q.dispose(),bt.dispose(),Yt.dispose(),Mt.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",gn),Xt.removeEventListener("sessionend",pe),vt&&(vt.dispose(),vt=null),_n.stop()};function ot(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=_e.autoReset,D=J.enabled,z=J.autoUpdate,H=J.needsUpdate,k=J.type;Qt(),_e.autoReset=S,J.enabled=D,J.autoUpdate=z,J.needsUpdate=H,J.type=k}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function rt(S){let D=S.target;D.removeEventListener("dispose",rt),Rt(D)}function Rt(S){Et(S),Bt.remove(S)}function Et(S){let D=Bt.get(S).programs;D!==void 0&&(D.forEach(function(z){Mt.releaseProgram(z)}),S.isShaderMaterial&&Mt.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,z,H,k,ft){D===null&&(D=Pt);let Tt=k.isMesh&&k.matrixWorld.determinant()<0,It=sy(S,D,z,H,k);xt.setMaterial(H,Tt);let Nt=z.index,qt=1;if(H.wireframe===!0){if(Nt=$.getWireframeAttribute(z),Nt===void 0)return;qt=2}let kt=z.drawRange,Vt=z.attributes.position,Oe=kt.start*qt,Un=(kt.start+kt.count)*qt;ft!==null&&(Oe=Math.max(Oe,ft.start*qt),Un=Math.min(Un,(ft.start+ft.count)*qt)),Nt!==null?(Oe=Math.max(Oe,0),Un=Math.min(Un,Nt.count)):Vt!=null&&(Oe=Math.max(Oe,0),Un=Math.min(Un,Vt.count));let en=Un-Oe;if(en<0||en===1/0)return;bt.setup(k,H,It,z,Nt);let Gi,Ce=j;if(Nt!==null&&(Gi=tt.get(Nt),Ce=at,Ce.setIndex(Gi)),k.isMesh)H.wireframe===!0?(xt.setLineWidth(H.wireframeLinewidth*Jt()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(k.isLine){let Zt=H.linewidth;Zt===void 0&&(Zt=1),xt.setLineWidth(Zt*Jt()),k.isLineSegments?Ce.setMode(F.LINES):k.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else k.isPoints?Ce.setMode(F.POINTS):k.isSprite&&Ce.setMode(F.TRIANGLES);if(k.isBatchedMesh)Ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Ce.renderInstances(Oe,en,k.count);else if(z.isInstancedBufferGeometry){let Zt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,sh=Math.min(z.instanceCount,Zt);Ce.renderInstances(Oe,en,sh)}else Ce.render(Oe,en)};function ne(S,D,z){S.transparent===!0&&S.side===Ze&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,ka(S,D,z),S.side=Us,S.needsUpdate=!0,ka(S,D,z),S.side=Ze):ka(S,D,z)}this.compile=function(S,D,z=null){z===null&&(z=S),m=Lt.get(z),m.init(),x.push(m),z.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),S!==z&&S.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(_._useLegacyLights);let H=new Set;return S.traverse(function(k){let ft=k.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let It=ft[Tt];ne(It,z,k),H.add(It)}else ne(ft,z,k),H.add(ft)}),x.pop(),m=null,H},this.compileAsync=function(S,D,z=null){let H=this.compile(S,D,z);return new Promise(k=>{function ft(){if(H.forEach(function(Tt){Bt.get(Tt).currentProgram.isReady()&&H.delete(Tt)}),H.size===0){k(S);return}setTimeout(ft,10)}At.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let se=null;function tn(S){se&&se(S)}function gn(){_n.stop()}function pe(){_n.start()}let _n=new i_;_n.setAnimationLoop(tn),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(S){se=S,Xt.setAnimationLoop(S),S===null?_n.stop():_n.start()},Xt.addEventListener("sessionstart",gn),Xt.addEventListener("sessionend",pe),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(D),D=Xt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,D,A),m=Lt.get(S,x.length),m.init(),x.push(m),yt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),V.setFromProjectionMatrix(yt),ut=this.localClippingEnabled,K=Ht.init(this.clippingPlanes,ut),y=mt.get(S,f.length),y.init(),f.push(y),bi(S,D,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(X,W),this.info.render.frame++,K===!0&&Ht.beginShadows();let z=m.state.shadowsArray;if(J.render(z,S,D),K===!0&&Ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),$t.render(y,S),m.setupLights(_._useLegacyLights),D.isArrayCamera){let H=D.cameras;for(let k=0,ft=H.length;k<ft;k++){let Tt=H[k];qf(y,S,Tt,Tt.viewport)}}else qf(y,S,D);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,D),bt.resetDefaultState(),U=-1,v=null,x.pop(),x.length>0?m=x[x.length-1]:m=null,f.pop(),f.length>0?y=f[f.length-1]:y=null};function bi(S,D,z,H){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){H&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let Tt=Q.update(S),It=S.material;It.visible&&y.push(S,Tt,It,z,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){let Tt=Q.update(S),It=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ft.copy(Tt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(It)){let Nt=Tt.groups;for(let qt=0,kt=Nt.length;qt<kt;qt++){let Vt=Nt[qt],Oe=It[Vt.materialIndex];Oe&&Oe.visible&&y.push(S,Tt,Oe,z,Ft.z,Vt)}}else It.visible&&y.push(S,Tt,It,z,Ft.z,null)}}let ft=S.children;for(let Tt=0,It=ft.length;Tt<It;Tt++)bi(ft[Tt],D,z,H)}function qf(S,D,z,H){let k=S.opaque,ft=S.transmissive,Tt=S.transparent;m.setupLightsView(z),K===!0&&Ht.setGlobalState(_.clippingPlanes,z),ft.length>0&&iy(k,ft,D,z),H&&xt.viewport(T.copy(H)),k.length>0&&Ba(k,D,z),ft.length>0&&Ba(ft,D,z),Tt.length>0&&Ba(Tt,D,z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function iy(S,D,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let ft=Ut.isWebGL2;vt===null&&(vt=new ss(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")?_a:Ds,minFilter:ga,samples:ft?4:0})),_.getDrawingBufferSize(Ot),ft?vt.setSize(Ot.x,Ot.y):vt.setSize(_l(Ot.x),_l(Ot.y));let Tt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(it),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let It=_.toneMapping;_.toneMapping=Is,Ba(S,z,H),E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt);let Nt=!1;for(let qt=0,kt=D.length;qt<kt;qt++){let Vt=D[qt],Oe=Vt.object,Un=Vt.geometry,en=Vt.material,Gi=Vt.group;if(en.side===Ze&&Oe.layers.test(H.layers)){let Ce=en.side;en.side=mn,en.needsUpdate=!0,Yf(Oe,z,H,Un,en,Gi),en.side=Ce,en.needsUpdate=!0,Nt=!0}}Nt===!0&&(E.updateMultisampleRenderTarget(vt),E.updateRenderTargetMipmap(vt)),_.setRenderTarget(Tt),_.setClearColor(it,I),_.toneMapping=It}function Ba(S,D,z){let H=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ft=S.length;k<ft;k++){let Tt=S[k],It=Tt.object,Nt=Tt.geometry,qt=H===null?Tt.material:H,kt=Tt.group;It.layers.test(z.layers)&&Yf(It,D,z,Nt,qt,kt)}}function Yf(S,D,z,H,k,ft){S.onBeforeRender(_,D,z,H,k,ft),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,D,z,H,S,ft),k.transparent===!0&&k.side===Ze&&k.forceSinglePass===!1?(k.side=mn,k.needsUpdate=!0,_.renderBufferDirect(z,D,H,k,S,ft),k.side=Us,k.needsUpdate=!0,_.renderBufferDirect(z,D,H,k,S,ft),k.side=Ze):_.renderBufferDirect(z,D,H,k,S,ft),S.onAfterRender(_,D,z,H,k,ft)}function ka(S,D,z){D.isScene!==!0&&(D=Pt);let H=Bt.get(S),k=m.state.lights,ft=m.state.shadowsArray,Tt=k.state.version,It=Mt.getParameters(S,k.state,ft,D,z),Nt=Mt.getProgramCacheKey(It),qt=H.programs;H.environment=S.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(S.isMeshStandardMaterial?B:M).get(S.envMap||H.environment),qt===void 0&&(S.addEventListener("dispose",rt),qt=new Map,H.programs=qt);let kt=qt.get(Nt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===Tt)return jf(S,It),kt}else It.uniforms=Mt.getUniforms(S),S.onBuild(z,It,_),S.onBeforeCompile(It,_),kt=Mt.acquireProgram(It,Nt),qt.set(Nt,kt),H.uniforms=It.uniforms;let Vt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Vt.clippingPlanes=Ht.uniform),jf(S,It),H.needsLights=oy(S),H.lightsStateVersion=Tt,H.needsLights&&(Vt.ambientLightColor.value=k.state.ambient,Vt.lightProbe.value=k.state.probe,Vt.directionalLights.value=k.state.directional,Vt.directionalLightShadows.value=k.state.directionalShadow,Vt.spotLights.value=k.state.spot,Vt.spotLightShadows.value=k.state.spotShadow,Vt.rectAreaLights.value=k.state.rectArea,Vt.ltc_1.value=k.state.rectAreaLTC1,Vt.ltc_2.value=k.state.rectAreaLTC2,Vt.pointLights.value=k.state.point,Vt.pointLightShadows.value=k.state.pointShadow,Vt.hemisphereLights.value=k.state.hemi,Vt.directionalShadowMap.value=k.state.directionalShadowMap,Vt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Vt.spotShadowMap.value=k.state.spotShadowMap,Vt.spotLightMatrix.value=k.state.spotLightMatrix,Vt.spotLightMap.value=k.state.spotLightMap,Vt.pointShadowMap.value=k.state.pointShadowMap,Vt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=kt,H.uniformsList=null,kt}function Zf(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=io.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function jf(S,D){let z=Bt.get(S);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function sy(S,D,z,H,k){D.isScene!==!0&&(D=Pt),E.resetTextureUnits();let ft=D.fog,Tt=H.isMeshStandardMaterial?D.environment:null,It=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:is,Nt=(H.isMeshStandardMaterial?B:M).get(H.envMap||Tt),qt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,kt=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Vt=!!z.morphAttributes.position,Oe=!!z.morphAttributes.normal,Un=!!z.morphAttributes.color,en=Is;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(en=_.toneMapping);let Gi=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Ce=Gi!==void 0?Gi.length:0,Zt=Bt.get(H),sh=m.state.lights;if(K===!0&&(ut===!0||S!==v)){let Yn=S===v&&H.id===U;Ht.setState(H,S,Yn)}let Pe=!1;H.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==sh.state.version||Zt.outputColorSpace!==It||k.isBatchedMesh&&Zt.batching===!1||!k.isBatchedMesh&&Zt.batching===!0||k.isInstancedMesh&&Zt.instancing===!1||!k.isInstancedMesh&&Zt.instancing===!0||k.isSkinnedMesh&&Zt.skinning===!1||!k.isSkinnedMesh&&Zt.skinning===!0||k.isInstancedMesh&&Zt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Zt.instancingColor===!1&&k.instanceColor!==null||Zt.envMap!==Nt||H.fog===!0&&Zt.fog!==ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Ht.numPlanes||Zt.numIntersection!==Ht.numIntersection)||Zt.vertexAlphas!==qt||Zt.vertexTangents!==kt||Zt.morphTargets!==Vt||Zt.morphNormals!==Oe||Zt.morphColors!==Un||Zt.toneMapping!==en||Ut.isWebGL2===!0&&Zt.morphTargetsCount!==Ce)&&(Pe=!0):(Pe=!0,Zt.__version=H.version);let Bs=Zt.currentProgram;Pe===!0&&(Bs=ka(H,D,k));let Kf=!1,Ro=!1,rh=!1,ln=Bs.getUniforms(),ks=Zt.uniforms;if(xt.useProgram(Bs.program)&&(Kf=!0,Ro=!0,rh=!0),H.id!==U&&(U=H.id,Ro=!0),Kf||v!==S){ln.setValue(F,"projectionMatrix",S.projectionMatrix),ln.setValue(F,"viewMatrix",S.matrixWorldInverse);let Yn=ln.map.cameraPosition;Yn!==void 0&&Yn.setValue(F,Ft.setFromMatrixPosition(S.matrixWorld)),Ut.logarithmicDepthBuffer&&ln.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ln.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Ro=!0,rh=!0)}if(k.isSkinnedMesh){ln.setOptional(F,k,"bindMatrix"),ln.setOptional(F,k,"bindMatrixInverse");let Yn=k.skeleton;Yn&&(Ut.floatVertexTextures?(Yn.boneTexture===null&&Yn.computeBoneTexture(),ln.setValue(F,"boneTexture",Yn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(ln.setOptional(F,k,"batchingTexture"),ln.setValue(F,"batchingTexture",k._matricesTexture,E));let oh=z.morphAttributes;if((oh.position!==void 0||oh.normal!==void 0||oh.color!==void 0&&Ut.isWebGL2===!0)&&P.update(k,z,Bs),(Ro||Zt.receiveShadow!==k.receiveShadow)&&(Zt.receiveShadow=k.receiveShadow,ln.setValue(F,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ks.envMap.value=Nt,ks.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ro&&(ln.setValue(F,"toneMappingExposure",_.toneMappingExposure),Zt.needsLights&&ry(ks,rh),ft&&H.fog===!0&&ht.refreshFogUniforms(ks,ft),ht.refreshMaterialUniforms(ks,H,q,G,vt),io.upload(F,Zf(Zt),ks,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(io.upload(F,Zf(Zt),ks,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ln.setValue(F,"center",k.center),ln.setValue(F,"modelViewMatrix",k.modelViewMatrix),ln.setValue(F,"normalMatrix",k.normalMatrix),ln.setValue(F,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Yn=H.uniformsGroups;for(let ah=0,ay=Yn.length;ah<ay;ah++)if(Ut.isWebGL2){let Jf=Yn[ah];Yt.update(Jf,Bs),Yt.bind(Jf,Bs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bs}function ry(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function oy(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,D,z){Bt.get(S.texture).__webglTexture=D,Bt.get(S.depthTexture).__webglTexture=z;let H=Bt.get(S);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||At.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,D){let z=Bt.get(S);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,z=0){A=S,R=D,w=z;let H=!0,k=null,ft=!1,Tt=!1;if(S){let Nt=Bt.get(S);Nt.__useDefaultFramebuffer!==void 0?(xt.bindFramebuffer(F.FRAMEBUFFER,null),H=!1):Nt.__webglFramebuffer===void 0?E.setupRenderTarget(S):Nt.__hasExternalTextures&&E.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);let qt=S.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);let kt=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[D])?k=kt[D][z]:k=kt[D],ft=!0):Ut.isWebGL2&&S.samples>0&&E.useMultisampledRTT(S)===!1?k=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[z]:k=kt,T.copy(S.viewport),O.copy(S.scissor),Y=S.scissorTest}else T.copy(Z).multiplyScalar(q).floor(),O.copy(et).multiplyScalar(q).floor(),Y=dt;if(xt.bindFramebuffer(F.FRAMEBUFFER,k)&&Ut.drawBuffers&&H&&xt.drawBuffers(S,k),xt.viewport(T),xt.scissor(O),xt.setScissorTest(Y),ft){let Nt=Bt.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Nt.__webglTexture,z)}else if(Tt){let Nt=Bt.get(S.texture),qt=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.__webglTexture,z||0,qt)}U=-1},this.readRenderTargetPixels=function(S,D,z,H,k,ft,Tt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){xt.bindFramebuffer(F.FRAMEBUFFER,It);try{let Nt=S.texture,qt=Nt.format,kt=Nt.type;if(qt!==gi&&nt.convert(qt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Vt=kt===_a&&(At.has("EXT_color_buffer_half_float")||Ut.isWebGL2&&At.has("EXT_color_buffer_float"));if(kt!==Ds&&nt.convert(kt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(kt===Ps&&(Ut.isWebGL2||At.has("OES_texture_float")||At.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-H&&z>=0&&z<=S.height-k&&F.readPixels(D,z,H,k,nt.convert(qt),nt.convert(kt),ft)}finally{let Nt=A!==null?Bt.get(A).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(S,D,z=0){let H=Math.pow(2,-z),k=Math.floor(D.image.width*H),ft=Math.floor(D.image.height*H);E.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,S.x,S.y,k,ft),xt.unbindTexture()},this.copyTextureToTexture=function(S,D,z,H=0){let k=D.image.width,ft=D.image.height,Tt=nt.convert(z.format),It=nt.convert(z.type);E.setTexture2D(z,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,S.x,S.y,k,ft,Tt,It,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,S.x,S.y,D.mipmaps[0].width,D.mipmaps[0].height,Tt,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,H,S.x,S.y,Tt,It,D.image),H===0&&z.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),xt.unbindTexture()},this.copyTextureToTexture3D=function(S,D,z,H,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=S.max.x-S.min.x+1,Tt=S.max.y-S.min.y+1,It=S.max.z-S.min.z+1,Nt=nt.convert(H.format),qt=nt.convert(H.type),kt;if(H.isData3DTexture)E.setTexture3D(H,0),kt=F.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)E.setTexture2DArray(H,0),kt=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let Vt=F.getParameter(F.UNPACK_ROW_LENGTH),Oe=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Un=F.getParameter(F.UNPACK_SKIP_PIXELS),en=F.getParameter(F.UNPACK_SKIP_ROWS),Gi=F.getParameter(F.UNPACK_SKIP_IMAGES),Ce=z.isCompressedTexture?z.mipmaps[k]:z.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,S.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,S.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,S.min.z),z.isDataTexture||z.isData3DTexture?F.texSubImage3D(kt,k,D.x,D.y,D.z,ft,Tt,It,Nt,qt,Ce.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),F.compressedTexSubImage3D(kt,k,D.x,D.y,D.z,ft,Tt,It,Nt,Ce.data)):F.texSubImage3D(kt,k,D.x,D.y,D.z,ft,Tt,It,Nt,qt,Ce),F.pixelStorei(F.UNPACK_ROW_LENGTH,Vt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Un),F.pixelStorei(F.UNPACK_SKIP_ROWS,en),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gi),k===0&&H.generateMipmaps&&F.generateMipmap(kt),xt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),xt.unbindTexture()},this.resetState=function(){R=0,w=0,A=null,xt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=t===_f?"display-p3":"srgb",n.unpackColorSpace=de.workingColorSpace===Gl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ne?ir:J1}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ir?Ne:is}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Vd=class extends Ma{};Vd.prototype.isWebGL1Renderer=!0;var Rl=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ct(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var uo=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},Gd=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Td,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new C,Cl=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}setX(t,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Oi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Oi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Oi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Oi(n,this.array)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=ue(n,this.array),i=ue(i,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new je(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ki=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zr,sa=new C,jr=new C,Kr=new C,Jr=new lt,ra=new lt,l_=new re,el=new C,oa=new C,nl=new C,T1=new lt,fd=new lt,w1=new lt,ls=class extends Ae{constructor(t=new ki){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new Re;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gd(n,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new Cl(i,3,0,!1)),Zr.setAttribute("uv",new Cl(i,2,3,!1))}this.geometry=Zr,this.material=t,this.center=new lt(.5,.5)}raycast(t,n){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),l_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-Kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;il(el.set(-.5,-.5,0),Kr,o,jr,s,r),il(oa.set(.5,-.5,0),Kr,o,jr,s,r),il(nl.set(.5,.5,0),Kr,o,jr,s,r),T1.set(0,0),fd.set(1,0),w1.set(1,1);let a=t.ray.intersectTriangle(el,oa,nl,!1,sa);if(a===null&&(il(oa.set(-.5,.5,0),Kr,o,jr,s,r),fd.set(0,1),a=t.ray.intersectTriangle(el,nl,oa,!1,sa),a===null))return;let c=t.ray.origin.distanceTo(sa);c<t.near||c>t.far||n.push({distance:c,point:sa.clone(),uv:tr.getInterpolation(sa,el,oa,nl,T1,fd,w1,new lt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function il(e,t,n,i,s,r){Jr.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(ra.x=r*Jr.x-s*Jr.y,ra.y=s*Jr.x+r*Jr.y):ra.copy(Jr),e.copy(t),e.x+=ra.x,e.y+=ra.y,e.applyMatrix4(l_)}var Pl=class extends je{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new re,A1=new re,sl=[],R1=new rs,hE=new re,aa=new Gt,ca=new os,fo=class extends Gt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hE)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new rs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$r),R1.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(R1)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,$r),ca.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(ca)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}raycast(t,n){let i=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),A1.multiplyMatrices(i,$r),aa.matrixWorld=A1,aa.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){let c=sl[o];c.instanceId=r,c.object=this,n.push(c)}sl.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Sa=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},C1=new C,P1=new C,L1=new re,pd=new Ns,rl=new os,Wd=class extends Ae{constructor(t=new Re,n=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let n=t.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)C1.fromBufferAttribute(n,s-1),P1.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=C1.distanceTo(P1);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;L1.copy(s).invert(),pd.copy(t.ray).applyMatrix4(L1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new C,h=new C,u=new C,d=new C,p=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let f=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let _=f,b=x-1;_<b;_+=p){let R=g.getX(_),w=g.getX(_+1);if(l.fromBufferAttribute(m,R),h.fromBufferAttribute(m,w),pd.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let U=t.ray.origin.distanceTo(d);U<t.near||U>t.far||n.push({distance:U,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let _=f,b=x-1;_<b;_+=p){if(l.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),pd.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let w=t.ray.origin.distanceTo(d);w<t.near||w>t.far||n.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Ll=class extends Wd{constructor(t,n){super(t,n),this.isLineLoop=!0,this.type="LineLoop"}},sr=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},I1=new re,Xd=new Ns,ol=new os,al=new C,po=class extends Ae{constructor(t=new Re,n=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;I1.copy(s).invert(),Xd.copy(t.ray).applyMatrix4(I1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let m=l.getX(g);al.fromBufferAttribute(u,m),D1(al,m,c,s,t,n,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,y=p;g<y;g++)al.fromBufferAttribute(u,g),D1(al,g,c,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function D1(e,t,n,i,s,r,o){let a=Xd.distanceSqToPoint(e);if(a<n){let c=new C;Xd.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Ln=class extends Xn{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=n||(o.isVector2?new lt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n){let i=new C,s=[],r=[],o=[],a=new C,c=new re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(Ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Il=class extends yi{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,n){let i=n||new lt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qd=class extends Il{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let e=0,t=0,n=0,i=0;function s(r,o,a,c){e=r,t=a,n=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var cl=new C,md=new vf,gd=new vf,_d=new vf,rr=class extends yi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new C){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(cl.subVectors(s[0],s[1]).add(s[0]),l=cl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),md.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,y,m),gd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,y,m),_d.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(md.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),gd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),_d.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(md.calc(c),gd.calc(c),_d.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function U1(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,c=e*a;return(2*n-2*i+r+o)*c+(-3*n+3*i-2*r-o)*a+r*e+n}function uE(e,t){let n=1-e;return n*n*t}function dE(e,t){return 2*(1-e)*e*t}function fE(e,t){return e*e*t}function pa(e,t,n,i){return uE(e,t)+dE(e,n)+fE(e,i)}function pE(e,t){let n=1-e;return n*n*n*t}function mE(e,t){let n=1-e;return 3*n*n*e*t}function gE(e,t){return 3*(1-e)*e*e*t}function _E(e,t){return e*e*e*t}function ma(e,t,n,i,s){return pE(e,t)+mE(e,n)+gE(e,i)+_E(e,s)}var Yd=class extends yi{constructor(t=new lt,n=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new lt){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zd=class extends yi{constructor(t=new C,n=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new C){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ma(t,s.x,r.x,o.x,a.x),ma(t,s.y,r.y,o.y,a.y),ma(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jd=class extends yi{constructor(t=new lt,n=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new lt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new lt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kd=class extends yi{constructor(t=new C,n=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new C){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new C){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jd=class extends yi{constructor(t=new lt,n=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new lt){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends yi{constructor(t=new C,n=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new C){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(pa(t,s.x,r.x,o.x),pa(t,s.y,r.y,o.y),pa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$d=class extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new lt){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(U1(a,c.x,l.x,h.x,u.x),U1(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new lt().fromArray(s))}return this}},yE=Object.freeze({__proto__:null,ArcCurve:qd,CatmullRomCurve3:rr,CubicBezierCurve:Yd,CubicBezierCurve3:Zd,EllipseCurve:Il,LineCurve:jd,LineCurve3:Kd,QuadraticBezierCurve:Jd,QuadraticBezierCurve3:Dl,SplineCurve:$d});var Qd=class e extends Re{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new C,b=new C,R=new C;for(let w=0;w<n.length;w+=3)p(n[w+0],_),p(n[w+1],b),p(n[w+2],R),c(_,b,R,x)}function c(x,_,b,R){let w=R+1,A=[];for(let U=0;U<=w;U++){A[U]=[];let v=x.clone().lerp(b,U/w),T=_.clone().lerp(b,U/w),O=w-U;for(let Y=0;Y<=O;Y++)Y===0&&U===w?A[U][Y]=v:A[U][Y]=v.clone().lerp(T,Y/O)}for(let U=0;U<w;U++)for(let v=0;v<2*(w-U)-1;v++){let T=Math.floor(v/2);v%2===0?(d(A[U][T+1]),d(A[U+1][T]),d(A[U][T])):(d(A[U][T+1]),d(A[U+1][T+1]),d(A[U+1][T]))}}function l(x){let _=new C;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let x=new C;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=m(x)/2/Math.PI+.5,R=f(x)/Math.PI+.5;o.push(b,1-R)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let _=o[x+0],b=o[x+2],R=o[x+4],w=Math.max(_,b,R),A=Math.min(_,b,R);w>.9&&A<.1&&(_<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,_){let b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function g(){let x=new C,_=new C,b=new C,R=new C,w=new lt,A=new lt,U=new lt;for(let v=0,T=0;v<r.length;v+=9,T+=6){x.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),w.set(o[T+0],o[T+1]),A.set(o[T+2],o[T+3]),U.set(o[T+4],o[T+5]),R.copy(x).add(_).add(b).divideScalar(3);let O=m(R);y(w,T+0,x,O),y(A,T+2,_,O),y(U,T+4,b,O)}}function y(x,_,b,R){R<0&&x.x===1&&(o[_]=x.x-1),b.x===0&&b.z===0&&(o[_]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}};var Ul=class e extends Re{constructor(t=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(n-t)/s,p=new C,g=new lt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}u+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let f=0;f<i;f++){let x=f+m,_=x,b=x+i+1,R=x+i+2,w=x+1;a.push(_,b,w),a.push(b,R,w)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nl=class e extends Re{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){let x=[],_=f/i,b=0;f===0&&o===0?b=.5/n:f===i&&c===Math.PI&&(b=-.5/n);for(let R=0;R<=n;R++){let w=R/n;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(w+b,1-_),x.push(l++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<n;x++){let _=h[f][x+1],b=h[f][x],R=h[f+1][x],w=h[f+1][x+1];(f!==0||o>0)&&p.push(_,b,w),(f!==i-1||c<Math.PI)&&p.push(b,R,w)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ol=class e extends Qd{constructor(t=1,n=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,n),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},mo=class e extends Re{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let y=g/s*r,m=p/i*Math.PI*2;u.x=(t+n*Math.cos(m))*Math.cos(y),u.y=(t+n*Math.cos(m))*Math.sin(y),u.z=n*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let y=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;o.push(y,m,x),o.push(m,f,x)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var go=class e extends Re{constructor(t=new Dl(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(n,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new lt,h=new C,u=[],d=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function y(){for(let _=0;_<n;_++)m(_);m(r===!1?n:0),x(),f()}function m(_){h=t.getPointAt(_/n,h);let b=o.normals[_],R=o.binormals[_];for(let w=0;w<=s;w++){let A=w/s*Math.PI*2,U=Math.sin(A),v=-Math.cos(A);c.x=v*b.x+U*R.x,c.y=v*b.y+U*R.y,c.z=v*b.z+U*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=n;_++)for(let b=1;b<=s;b++){let R=(s+1)*(_-1)+(b-1),w=(s+1)*_+(b-1),A=(s+1)*_+b,U=(s+1)*(_-1)+b;g.push(R,w,U),g.push(w,A,U)}}function x(){for(let _=0;_<=n;_++)for(let b=0;b<=s;b++)l.x=_/n,l.y=b/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new yE[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $e=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$1,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fl=class extends $e{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ct(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ct(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ct(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ll(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function xE(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var _o=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break e}o=n.length;break n}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tf=class extends _o{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Og,endingEnd:Og}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fg:r=t,a=2*n-i;break;case Bg:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fg:o=t,c=2*i-n;break;case Bg:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,x=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*y+.5*g,b=p*m-p*y;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+x*o[l+R]+_*o[c+R]+b*o[u+R];return r}},ef=class extends _o{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},nf=class extends _o{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ll(n,this.TimeBufferType),this.values=ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ll(t.times,Array),values:ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ef(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case ul:n=this.InterpolantFactoryMethodDiscrete;break;case dl:n=this.InterpolantFactoryMethodLinear;break;case Wu:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ul;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&xE(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wu,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let y=n[u+g];if(y!==n[d+g]||y!==n[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)n[d+p]=n[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=dl;var or=class extends xi{};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=ul;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends xi{};sf.prototype.ValueTypeName="color";var rf=class extends xi{};rf.prototype.ValueTypeName="number";var of=class extends _o{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let h=l+a;l!==h;l+=4)_i.slerpFlat(r,0,o,l-a,o,l,c);return r}},ba=class extends xi{InterpolantFactoryMethodLinear(t){return new of(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.DefaultInterpolation=dl;ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends xi{};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=ul;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends xi{};af.prototype.ValueTypeName="vector";var N1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},cf=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},vE=new cf,Ea=class{constructor(t){this.manager=t!==void 0?t:vE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var lf=class extends Ea{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=N1.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){n&&n(o),r.manager.itemEnd(t)},0),o;let a=ya("img");function c(){h(),N1.add(t,this),n&&n(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var yo=class extends Ea{constructor(t){super(t)}load(t,n,i,s){let r=new Xn,o=new lf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}},xo=class extends Ae{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}};var yd=new re,O1=new C,F1=new C,Ta=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;O1.setFromMatrixPosition(t.matrixWorld),n.position.copy(O1),F1.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(F1),n.updateMatrixWorld(),yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(yd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},hf=class extends Ta{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let n=this.camera,i=co*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||n.far;(i!==n.fov||s!==n.aspect||r!==n.far)&&(n.fov=i,n.aspect=s,n.far=r,n.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},wa=class extends xo{constructor(t,n,i=0,s=Math.PI/3,r=0,o=2){super(t,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},B1=new re,la=new C,xd=new C,uf=class extends Ta{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),la.setFromMatrixPosition(t.matrixWorld),i.position.copy(la),xd.copy(i.position),xd.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(xd),i.updateMatrixWorld(),s.makeTranslation(-la.x,-la.y,-la.z),B1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(B1)}},vo=class extends xo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},df=class extends Ta{constructor(){super(new wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bl=class extends xo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},kl=class extends xo{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var zl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=k1(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=k1();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}};function k1(){return(typeof performance>"u"?Date:performance).now()}var Mf="\\[\\]\\.:\\/",ME=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",SE="[^"+Mf.replace("\\.","")+"]",bE=/((?:WC+[\/:])*)/.source.replace("WC",Sf),EE=/(WCOD+)?/.source.replace("WCOD",SE),TE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),wE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),AE=new RegExp("^"+bE+EE+TE+wE+"$"),RE=["material","materials","bones","map"],ff=class{constructor(t,n,i){let s=i||Te.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Te=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ME,"")}static parseTrackName(t){let n=AE.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);RE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=ff;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zw=new Float32Array(1);var Hl=class{constructor(t,n,i=0,s=1/0){this.ray=new Ns(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(t,n=!0,i=[]){return pf(t,this,i,n),i.sort(z1),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pf(t[s],this,i,n);return i.sort(z1),i}};function z1(e,t){return e.distance-t.distance}function pf(e,t,n,i){if(e.layers.test(t.layers)&&e.raycast(t,n),i===!0){let s=e.children;for(let r=0,o=s.length;r<o;r++)pf(s[r],t,n,!0)}}var Aa=class{constructor(t=1,n=0,i=0){return this.radius=t,this.phi=n,this.theta=i,this}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ye(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function bf(e,t,n,i,s=!1){let r=e<=680&&t>520,o=s?18:r?74:22,a=s?18:r?136:t<=520?70:120,c=Math.max(170,t-o-a),l=t/(2*Math.tan(21*Math.PI/180)),h=Math.max(32*t/e,43),u,d;for(;u=l*14.2/(h-1.02),d=l*15.1/(h-10.6),!(u+d<=c);)h+=.25;let p=(a-o+d-u)/2,g=Math.min(i==="ultra"?4:i==="eco"?1.5:3,Math.max(1,n)*(i==="ultra"?1.25:1),Math.sqrt((i==="ultra"?48e5:i==="eco"?13e5:31e5)/(e*t)));return{distance:h,ratio:g,offset:p}}var h_={type:"change"},Ef={type:"start"},u_={type:"end"},ql=new Ns,d_=new pi,CE=Math.cos(70*vi.DEG2RAD),Yl=class extends Fi{constructor(t,n){super(),this.object=t,this.domElement=n,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:lr.ROTATE,TWO:lr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",Q),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(h_),i.update(),r=s.NONE},this.update=(function(){let P=new C,j=new _i().setFromUnitVectors(t.up,new C(0,1,0)),at=j.clone().invert(),nt=new C,bt=new _i,Yt=new C,Qt=2*Math.PI;return function(ot=null){let L=i.object.position;P.copy(L).sub(i.target),P.applyQuaternion(j),a.setFromVector3(P),i.autoRotate&&r===s.NONE&&O(v(ot)),i.enableDamping?(a.theta+=c.theta*i.dampingFactor,a.phi+=c.phi*i.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let st=i.minAzimuthAngle,rt=i.maxAzimuthAngle;isFinite(st)&&isFinite(rt)&&(st<-Math.PI?st+=Qt:st>Math.PI&&(st-=Qt),rt<-Math.PI?rt+=Qt:rt>Math.PI&&(rt-=Qt),st<=rt?a.theta=Math.max(st,Math.min(rt,a.theta)):a.theta=a.theta>(st+rt)/2?Math.max(st,a.theta):Math.min(rt,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(h,i.dampingFactor):i.target.add(h),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor),i.zoomToCursor&&w||i.object.isOrthographicCamera?a.radius=W(a.radius):a.radius=W(a.radius*l),P.setFromSpherical(a),P.applyQuaternion(at),L.copy(i.target).add(P),i.object.lookAt(i.target),i.enableDamping===!0?(c.theta*=1-i.dampingFactor,c.phi*=1-i.dampingFactor,h.multiplyScalar(1-i.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Rt=!1;if(i.zoomToCursor&&w){let Et=null;if(i.object.isPerspectiveCamera){let ne=P.length();Et=W(ne*l);let se=ne-Et;i.object.position.addScaledVector(b,se),i.object.updateMatrixWorld()}else if(i.object.isOrthographicCamera){let ne=new C(R.x,R.y,0);ne.unproject(i.object),i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Rt=!0;let se=new C(R.x,R.y,0);se.unproject(i.object),i.object.position.sub(se).add(ne),i.object.updateMatrixWorld(),Et=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;Et!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(Et).add(i.object.position):(ql.origin.copy(i.object.position),ql.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(ql.direction))<CE?t.lookAt(i.target):(d_.setFromNormalAndCoplanarPoint(i.object.up,i.target),ql.intersectPlane(d_,i.target))))}else i.object.isOrthographicCamera&&(i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/l)),i.object.updateProjectionMatrix(),Rt=!0);return l=1,w=!1,Rt||nt.distanceToSquared(i.object.position)>o||8*(1-bt.dot(i.object.quaternion))>o||Yt.distanceToSquared(i.target)>0?(i.dispatchEvent(h_),nt.copy(i.object.position),bt.copy(i.object.quaternion),Yt.copy(i.target),!0):!1}})(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",mt),i.domElement.removeEventListener("pointerdown",Bt),i.domElement.removeEventListener("pointercancel",M),i.domElement.removeEventListener("wheel",$),i.domElement.removeEventListener("pointermove",E),i.domElement.removeEventListener("pointerup",M),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",Q),i._domElementKeyEvents=null)};let i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Aa,c=new Aa,l=1,h=new C,u=new lt,d=new lt,p=new lt,g=new lt,y=new lt,m=new lt,f=new lt,x=new lt,_=new lt,b=new C,R=new lt,w=!1,A=[],U={};function v(P){return P!==null?2*Math.PI/60*i.autoRotateSpeed*P:2*Math.PI/60/60*i.autoRotateSpeed}function T(P){let j=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,i.zoomSpeed*j)}function O(P){c.theta-=P}function Y(P){c.phi-=P}let it=(function(){let P=new C;return function(at,nt){P.setFromMatrixColumn(nt,0),P.multiplyScalar(-at),h.add(P)}})(),I=(function(){let P=new C;return function(at,nt){i.screenSpacePanning===!0?P.setFromMatrixColumn(nt,1):(P.setFromMatrixColumn(nt,0),P.crossVectors(i.object.up,P)),P.multiplyScalar(at),h.add(P)}})(),N=(function(){let P=new C;return function(at,nt){let bt=i.domElement;if(i.object.isPerspectiveCamera){let Yt=i.object.position;P.copy(Yt).sub(i.target);let Qt=P.length();Qt*=Math.tan(i.object.fov/2*Math.PI/180),it(2*at*Qt/bt.clientHeight,i.object.matrix),I(2*nt*Qt/bt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(it(at*(i.object.right-i.object.left)/i.object.zoom/bt.clientWidth,i.object.matrix),I(nt*(i.object.top-i.object.bottom)/i.object.zoom/bt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}})();function G(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function q(P){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?l*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function X(P,j){if(!i.zoomToCursor)return;w=!0;let at=i.domElement.getBoundingClientRect(),nt=P-at.left,bt=j-at.top,Yt=at.width,Qt=at.height;R.x=nt/Yt*2-1,R.y=-(bt/Qt)*2+1,b.set(R.x,R.y,1).unproject(i.object).sub(i.object.position).normalize()}function W(P){return Math.max(i.minDistance,Math.min(i.maxDistance,P))}function Z(P){u.set(P.clientX,P.clientY)}function et(P){X(P.clientX,P.clientX),f.set(P.clientX,P.clientY)}function dt(P){g.set(P.clientX,P.clientY)}function V(P){d.set(P.clientX,P.clientY),p.subVectors(d,u).multiplyScalar(i.rotateSpeed);let j=i.domElement;O(2*Math.PI*p.x/j.clientHeight),Y(2*Math.PI*p.y/j.clientHeight),u.copy(d),i.update()}function K(P){x.set(P.clientX,P.clientY),_.subVectors(x,f),_.y>0?G(T(_.y)):_.y<0&&q(T(_.y)),f.copy(x),i.update()}function ut(P){y.set(P.clientX,P.clientY),m.subVectors(y,g).multiplyScalar(i.panSpeed),N(m.x,m.y),g.copy(y),i.update()}function vt(P){X(P.clientX,P.clientY),P.deltaY<0?q(T(P.deltaY)):P.deltaY>0&&G(T(P.deltaY)),i.update()}function yt(P){let j=!1;switch(P.code){case i.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?Y(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(0,i.keyPanSpeed),j=!0;break;case i.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?Y(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(0,-i.keyPanSpeed),j=!0;break;case i.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?O(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(i.keyPanSpeed,0),j=!0;break;case i.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?O(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):N(-i.keyPanSpeed,0),j=!0;break}j&&(P.preventDefault(),i.update())}function Ot(P){if(A.length===1)u.set(P.pageX,P.pageY);else{let j=$t(P),at=.5*(P.pageX+j.x),nt=.5*(P.pageY+j.y);u.set(at,nt)}}function Ft(P){if(A.length===1)g.set(P.pageX,P.pageY);else{let j=$t(P),at=.5*(P.pageX+j.x),nt=.5*(P.pageY+j.y);g.set(at,nt)}}function Pt(P){let j=$t(P),at=P.pageX-j.x,nt=P.pageY-j.y,bt=Math.sqrt(at*at+nt*nt);f.set(0,bt)}function Jt(P){i.enableZoom&&Pt(P),i.enablePan&&Ft(P)}function F(P){i.enableZoom&&Pt(P),i.enableRotate&&Ot(P)}function Qe(P){if(A.length==1)d.set(P.pageX,P.pageY);else{let at=$t(P),nt=.5*(P.pageX+at.x),bt=.5*(P.pageY+at.y);d.set(nt,bt)}p.subVectors(d,u).multiplyScalar(i.rotateSpeed);let j=i.domElement;O(2*Math.PI*p.x/j.clientHeight),Y(2*Math.PI*p.y/j.clientHeight),u.copy(d)}function At(P){if(A.length===1)y.set(P.pageX,P.pageY);else{let j=$t(P),at=.5*(P.pageX+j.x),nt=.5*(P.pageY+j.y);y.set(at,nt)}m.subVectors(y,g).multiplyScalar(i.panSpeed),N(m.x,m.y),g.copy(y)}function Ut(P){let j=$t(P),at=P.pageX-j.x,nt=P.pageY-j.y,bt=Math.sqrt(at*at+nt*nt);x.set(0,bt),_.set(0,Math.pow(x.y/f.y,i.zoomSpeed)),G(_.y),f.copy(x);let Yt=(P.pageX+j.x)*.5,Qt=(P.pageY+j.y)*.5;X(Yt,Qt)}function xt(P){i.enableZoom&&Ut(P),i.enablePan&&At(P)}function _e(P){i.enableZoom&&Ut(P),i.enableRotate&&Qe(P)}function Bt(P){i.enabled!==!1&&(A.length===0&&(i.domElement.setPointerCapture(P.pointerId),i.domElement.addEventListener("pointermove",E),i.domElement.addEventListener("pointerup",M)),Lt(P),P.pointerType==="touch"?Mt(P):B(P))}function E(P){i.enabled!==!1&&(P.pointerType==="touch"?ht(P):tt(P))}function M(P){Ht(P),A.length===0&&(i.domElement.releasePointerCapture(P.pointerId),i.domElement.removeEventListener("pointermove",E),i.domElement.removeEventListener("pointerup",M)),i.dispatchEvent(u_),r=s.NONE}function B(P){let j;switch(P.button){case 0:j=i.mouseButtons.LEFT;break;case 1:j=i.mouseButtons.MIDDLE;break;case 2:j=i.mouseButtons.RIGHT;break;default:j=-1}switch(j){case cr.DOLLY:if(i.enableZoom===!1)return;et(P),r=s.DOLLY;break;case cr.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enablePan===!1)return;dt(P),r=s.PAN}else{if(i.enableRotate===!1)return;Z(P),r=s.ROTATE}break;case cr.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(i.enableRotate===!1)return;Z(P),r=s.ROTATE}else{if(i.enablePan===!1)return;dt(P),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ef)}function tt(P){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;V(P);break;case s.DOLLY:if(i.enableZoom===!1)return;K(P);break;case s.PAN:if(i.enablePan===!1)return;ut(P);break}}function $(P){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(P.preventDefault(),i.dispatchEvent(Ef),vt(P),i.dispatchEvent(u_))}function Q(P){i.enabled===!1||i.enablePan===!1||yt(P)}function Mt(P){switch(J(P),A.length){case 1:switch(i.touches.ONE){case lr.ROTATE:if(i.enableRotate===!1)return;Ot(P),r=s.TOUCH_ROTATE;break;case lr.PAN:if(i.enablePan===!1)return;Ft(P),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case lr.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Jt(P),r=s.TOUCH_DOLLY_PAN;break;case lr.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;F(P),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(Ef)}function ht(P){switch(J(P),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;Qe(P),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;At(P),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;xt(P),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;_e(P),i.update();break;default:r=s.NONE}}function mt(P){i.enabled!==!1&&P.preventDefault()}function Lt(P){A.push(P.pointerId)}function Ht(P){delete U[P.pointerId];for(let j=0;j<A.length;j++)if(A[j]==P.pointerId){A.splice(j,1);return}}function J(P){let j=U[P.pointerId];j===void 0&&(j=new lt,U[P.pointerId]=j),j.set(P.pageX,P.pageY)}function $t(P){let j=P.pointerId===A[0]?A[1]:A[0];return U[j]}i.domElement.addEventListener("contextmenu",mt),i.domElement.addEventListener("pointerdown",Bt),i.domElement.addEventListener("pointercancel",M),i.domElement.addEventListener("wheel",$,{passive:!1}),this.update()}};var Zl=class extends uo{constructor(t=null){super();let n=new En;n.deleteAttribute("uv");let i=new $e({side:mn}),s=new $e,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new vo(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Gt(n,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new Gt(n,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new Gt(n,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new Gt(n,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Gt(n,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Gt(n,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let p=new Gt(n,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let g=new Gt(n,So(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let y=new Gt(n,So(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let m=new Gt(n,So(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let f=new Gt(n,So(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let x=new Gt(n,So(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let _=new Gt(n,So(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function So(e){let t=new rn;return t.color.setScalar(e),t}var an,ae,on,In,ze,Dn=new zl;function f_(){let e=document.getElementById("canvas-container");an=new uo,an.background=new Ct(le.colors.bg),an.fog=new Rl(le.colors.fog,.003),ae=new cn(42,window.innerWidth/window.innerHeight,.1,1e3),ae.position.set(0,5,56),on=new Ma({antialias:!0,alpha:!0,powerPreference:"high-performance"}),on.setSize(window.innerWidth,window.innerHeight),on.toneMapping=mf,on.toneMappingExposure=1.19,e.appendChild(on.domElement),ze=new Wn,an.add(ze),PE(),LE(),IE(),Ra(),window.addEventListener("resize",Ra)}function PE(){let e=new ho(on);an.environment=e.fromScene(new Zl,.04).texture,e.dispose()}function LE(){an.add(new kl(16777215,.6));let e=new vo(16755200,2,20);e.position.set(0,5,0),ze.add(e);let t=new wa(16764006,1200);t.position.set(30,40,40),t.angle=.5,t.penumbra=.5,an.add(t);let n=new wa(6719743,800);n.position.set(-30,20,-30),an.add(n);let i=new Bl(16772795,.8);i.position.set(0,0,50),an.add(i)}function IE(){In=new Yl(ae,on.domElement),In.enableDamping=!0,In.dampingFactor=.06,In.enablePan=!1,In.minDistance=le.camera.minDistance,In.maxDistance=le.camera.maxDistance,In.target.set(0,1,0),In.addEventListener("start",()=>{zt.userControllingCamera=!0}),In.addEventListener("end",()=>{zt.userControllingCamera=!1}),In.update()}var jl="hd";function Tf(e){jl=e;let{ratio:t}=bf(innerWidth,innerHeight,devicePixelRatio,jl);on.setPixelRatio(t),document.getElementById("resolution").textContent="\u5B9E\u9645\u6E32\u67D3 "+on.domElement.width+" \xD7 "+on.domElement.height}function Ra(){let e=innerWidth,t=innerHeight,{distance:n,offset:i}=bf(e,t,devicePixelRatio,jl,document.body.classList.contains("clean"));ae.position.sub(In.target).setLength(n).add(In.target),ae.setViewOffset(e,t,0,i,e,t),on.setSize(e,t),Tf(jl)}function Ca(e,t){return 1-Math.exp(-e*t)}function p_(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,128,128),t.fillStyle="#880000",t.beginPath();for(let i=-128;i<256;i+=32)t.moveTo(i,0),t.lineTo(i+32,128),t.lineTo(i+16,128),t.lineTo(i-16,0);t.fill();let n=new Ln(e);return n.wrapS=oo,n.wrapT=oo,n.repeat.set(3,3),n}function m_(){let e=document.createElement("canvas");e.width=32,e.height=32;let t=e.getContext("2d"),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.5,"rgba(255,255,255,0.6)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),new Ln(e)}var DE=new C,UE=new C,wf=new re,Af=new C(0,2,35),Mi=[],g_=[];function __(e){return g_.push(e),e}var hr=class{constructor(t,n,i=!1,s=null){this.mesh=t,this.type=n,this.isDust=i,this.instanced=s,this.posTree=new C,this.posScatter=new C,this.baseScale=t.scale.x;let r=n==="PHOTO"?.3:2;this.spinSpeed=new C((Math.random()-.5)*r,(Math.random()-.5)*r,(Math.random()-.5)*r),this.calculatePositions()}calculatePositions(){if(this.randomizeScatterPosition(this.isDust?12:8,this.isDust?20:12),this.type==="PHOTO"){this.posTree.set(0,0,0);return}let t=le.particles.treeHeight,n=Math.pow(Math.random(),.8),i=n*t-t/2,s=Math.max(le.particles.treeRadius*(1-n),.5),r=n*50*Math.PI+Math.random()*Math.PI,o=s*(.94+Math.random()*.18);this.posTree.set(Math.cos(r)*o,i,Math.sin(r)*o)}randomizeScatterPosition(t,n){let i=t+Math.random()*n,s=Math.random()*Math.PI*2,r=Math.acos(2*Math.random()-1);this.posScatter.set(i*Math.sin(r)*Math.cos(s),i*Math.sin(r)*Math.sin(s),i*Math.cos(r))}update(t,n,i){let s=n==="FOCUS"&&this.mesh===i,r;if(s?(wf.copy(ze.matrixWorld).invert(),ae.getWorldDirection(Af).multiplyScalar(10).add(ae.position),r=UE.copy(Af).applyMatrix4(wf)):n==="SCATTER"||n==="FOCUS"?r=this.posScatter:r=this.posTree,s?(this.focusWorld||(this.focusWorld=this.mesh.position.clone().applyMatrix4(ze.matrixWorld)),this.focusWorld.lerp(Af,Ca(5,t)),this.mesh.position.copy(this.focusWorld).applyMatrix4(wf)):(this.focusWorld=null,this.mesh.position.lerp(r,Ca(2,t))),n==="SCATTER")this.mesh.rotation.x+=this.spinSpeed.x*t,this.mesh.rotation.y+=this.spinSpeed.y*t,this.mesh.rotation.z+=this.spinSpeed.z*t;else if(n==="TREE")if(this.type==="PHOTO")this.mesh.lookAt(0,this.mesh.position.y,0),this.mesh.rotateY(Math.PI);else{let o=Ca(1,t);this.mesh.rotation.x=vi.lerp(this.mesh.rotation.x,0,o),this.mesh.rotation.z=vi.lerp(this.mesh.rotation.z,0,o),this.mesh.rotation.y+=.5*t}this.type==="PHOTO"&&this.mesh.lookAt(ae.position),this.mesh.scale.lerp(DE.setScalar(this.targetScale(n,s)),Ca(4,t)),this.instanced&&(this.mesh.updateMatrix(),this.instanced.mesh.setMatrixAt(this.instanced.index,this.mesh.matrix))}targetScale(t,n){return this.isDust?t==="TREE"?0:this.baseScale*(.8+.4*Math.sin(Dn.elapsedTime*4+this.mesh.id)):t==="SCATTER"&&this.type==="PHOTO"?this.baseScale*2.5:t==="FOCUS"?n?Math.min(3.4,ae.aspect*4.2):this.baseScale*.8:this.baseScale}};function y_(e,t,n){for(let i of Mi)i.update(e,t,n);for(let i of g_)i.instanceMatrix.needsUpdate=!0}var Si=Object.freeze({NONE:"none",OPEN:"open",FIST:"fist",OK:"ok",PEACE:"peace"}),Os=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,(e.z-t.z)*.5),x_=[[8,6,5],[12,10,9],[16,14,13],[20,18,17]];function NE(e){let t=e[0],n=Os(t,e[9])||1e-6,i=x_.map(([h,u,d])=>{let p=Os(e[h],t),g=Os(e[u],t);return p>g*1.12&&Os(e[h],e[d])>n*.45}),s=x_.reduce((h,[u])=>h+Os(e[u],t),0)/(4*n),r=Os(e[4],e[8])/n,o=Os(e[4],e[5])/n,a=Os(e[8],e[12])/n,c=[0,5,9,13,17],l={x:c.reduce((h,u)=>h+e[u].x,0)/c.length,y:c.reduce((h,u)=>h+e[u].y,0)/c.length};return{extended:i,curl:s,pinch:r,thumbOut:o,peaceSpread:a,palm:l,size:n}}function v_(e){if(!e||e.length<21)return Si.NONE;let{extended:t,curl:n,pinch:i,thumbOut:s,peaceSpread:r}=NE(e),[o,a,c,l]=t,h=[a,c,l].filter(Boolean).length,u=t.filter(Boolean).length;return i<.38&&h>=2?Si.OK:o&&a&&!c&&!l&&i>.45&&r>.16?Si.PEACE:u>=4&&i>.5&&s>.45?Si.OPEN:u<=1&&n<1.35?Si.FIST:u===4&&i>.45?Si.OPEN:Si.NONE}var Kl=class{constructor(t=4){this.frames=t,this.candidate=Si.NONE,this.count=0,this.stable=Si.NONE}push(t){return t===this.candidate?this.count++:(this.candidate=t,this.count=1),this.count>=this.frames&&this.stable!==t&&(this.stable=t),this.stable}reset(){this.candidate=Si.NONE,this.count=0,this.stable=Si.NONE}};var Pf=new Kl(3),ur=e=>document.querySelector("#status").textContent=e,OE=()=>{},Pa="",Rf=0,M_=0,Cf=0,bo=0,E_=0,S_=0,Jl;function T_(){bo++,cancelAnimationFrame(E_),Tn&&(Tn.srcObject?.getTracks().forEach(e=>e.stop()),Tn.srcObject=null,Tn.hidden=!0),zt.hand.detected=!1,Pf.reset(),Pa="",If=-1,Df=0}function FE(){return Jl||(Jl=(async()=>{let e=await ds.forVisionTasks(new URL(".",document.baseURI).href.slice(0,-1));return yn.createFromOptions(e,{baseOptions:{modelAssetPath:new URL("hand.task",document.baseURI).href,delegate:"CPU"},minHandDetectionConfidence:.42,minTrackingConfidence:.45,runningMode:"VIDEO",numHands:1})})().catch(e=>{throw Jl=null,e})),Jl}var Lf=null,Tn=null,If=-1,Df=0,b_=10;async function w_(){let e=++bo;Tn=document.getElementById("webcam");let t=document.permissionsPolicy||document.featurePolicy;if(!navigator.mediaDevices?.getUserMedia||!window.isSecureContext)throw Error("\u5F53\u524D\u9875\u9762\u65E0\u6CD5\u8C03\u7528\u76F8\u673A\u3002\u8BF7\u7528 Chrome \u76F4\u63A5\u6253\u5F00\u539F\u94FE\u63A5\u3002");if(t?.allowsFeature?.("camera")===!1)throw Error("\u5F53\u524D\u9875\u9762\u9650\u5236\u4E86\u76F8\u673A\u8BBF\u95EE\u3002\u8BF7\u7528 Chrome \u5355\u72EC\u6253\u5F00\u94FE\u63A5\u3002\u5982\u679C\u4ECD\u53D7\u9650\uFF0C\u8BF7\u4F7F\u7528\u89E6\u63A7\u3002");let n=0,i;ur("\u7B49\u5F85\u76F8\u673A\u6743\u9650\u2026");try{let r=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"user"},width:{ideal:480},height:{ideal:360},frameRate:{ideal:20}}});if(e!==bo)return r.getTracks().forEach(a=>a.stop()),!1;if(Tn.hidden=!1,Tn.muted=!0,Tn.playsInline=!0,Tn.srcObject=r,n=1,ur("\u6B63\u5728\u5F00\u542F\u76F8\u673A\u2026"),await Tn.play(),e!==bo)return!1;n=2,ur("\u76F8\u673A\u5DF2\u5F00\u542F\uFF0C\u6B63\u5728\u52A0\u8F7D\u624B\u52BF\u8BC6\u522B\u2026");let o=await Promise.race([FE(),new Promise((a,c)=>{i=setTimeout(()=>c(Error("timeout")),6e4)})]);return e!==bo?!1:(Lf=o,ur("\u8BF7\u5C06\u624B\u638C\u653E\u5165\u753B\u9762"),A_(),!0)}catch(s){if(e!==bo)return!1;throw Error(n===2?"\u624B\u52BF\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u76F8\u673A\u5DF2\u5173\u95ED\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002":n===1?"\u9884\u89C8\u542F\u52A8\u5931\u8D25\u3002\u8BF7\u5728 Chrome \u4E2D\u91CD\u65B0\u6253\u5F00\u3002":{NotAllowedError:"\u76F8\u673A\u6743\u9650\u88AB\u62D2\u7EDD\u3002\u8BF7\u68C0\u67E5\u624B\u673A\u8BBE\u7F6E\u4E2D Chrome \u7684\u76F8\u673A\u6743\u9650\uFF0C\u4EE5\u53CA\u7F51\u7AD9\u7684\u76F8\u673A\u6743\u9650\u3002",NotFoundError:"\u627E\u4E0D\u5230\u6444\u50CF\u5934\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u76F8\u673A\u5F00\u5173\u3002",NotReadableError:"\u76F8\u673A\u88AB\u5360\u7528\u6216\u7CFB\u7EDF\u5DF2\u5173\u95ED\u76F8\u673A\u8BBF\u95EE\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5\u3002"}[s.name]||"\u65E0\u6CD5\u6253\u5F00\u76F8\u673A\uFF0C\u8BF7\u7528 Chrome \u76F4\u63A5\u6253\u5F00\u7F51\u9875\u3002")}finally{clearTimeout(i)}}function A_(){if(Tn.srcObject&&(E_=requestAnimationFrame(A_),!(Tn.readyState<2||performance.now()-S_<70)&&(S_=performance.now(),!(!Lf||Tn.currentTime===If)))){If=Tn.currentTime;try{BE(Lf.detectForVideo(Tn,performance.now()))}catch(e){++Df===b_&&(console.warn(`[tree] \u624B\u52BF\u8BC6\u522B\u8FDE\u7EED ${b_} \u5E27\u51FA\u9519\uFF0C\u5DF2\u964D\u7EA7\u4E3A\u89E6\u63A7\u64CD\u4F5C`,e),window.cameraError("\u8BC6\u522B\u5F02\u5E38\uFF0C\u76F8\u673A\u5DF2\u5173\u95ED\u3002\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u3002"));return}Df=0}}function BE(e){if(!e.landmarks?.length){zt.hand.detected=!1,Pf.reset(),Pa="",ur("\u8BF7\u5C06\u624B\u638C\u653E\u5165\u753B\u9762"),OE("\u2014");return}let t=e.landmarks[0],n=t[0],i=t[9];if(Math.hypot(i.x-n.x,i.y-n.y)<le.gestures.minHandSize){ur("\u8BF7\u628A\u624B\u9760\u8FD1\u4E00\u4E9B"),zt.hand.detected=!1;return}zt.hand.detected=!0,zt.hand.x=-(i.x-.5)*2,zt.hand.y=(i.y-.5)*2;let r=performance.now(),o=Pf.push(v_(t));if(r-M_>260&&(M_=r,Rf=i.x),zt.mode==="FOCUS"&&Math.abs(i.x-Rf)>.22&&r-Cf>700){window.act(i.x>Rf?"prev":"photo"),Cf=r,Pa=o;return}if(o==="open"&&(t[5].x-t[17].x)*(e.handedness?.[0]?.[0]?.categoryName==="Right"?1:-1)>0&&(window.snowBoost=r+550),o!==Pa){Pa=o;let a={ok:"photo",peace:"wish",open:"scatter",fist:"tree"}[o];a&&r-Cf>500&&window.act(a)}ur({ok:"\u7167\u7247",peace:"\u795D\u798F",open:"\u661F\u4E91",fist:"\u5723\u8BDE\u6811"}[o]||"\u5DF2\u8BC6\u522B\u624B\u638C")}var La=null;function R_(){let e=new rr([new C(0,-.5,0),new C(0,.3,0),new C(.1,.5,0),new C(.3,.4,0)]),t={sphere:new Nl(.5,24,18),box:new En(.55,.55,.55),cane:new go(e,16,.08,8,!1)},n={gold:new $e({color:le.colors.champagneGold,metalness:1,roughness:.1,envMapIntensity:2,emissive:4469504,emissiveIntensity:.3}),green:new $e({color:le.colors.deepGreen,metalness:.2,roughness:.8,emissive:8704,emissiveIntensity:.2}),red:new Fl({color:le.colors.accentRed,metalness:.3,roughness:.2,clearcoat:1,emissive:3342336}),cane:new $e({map:p_(),roughness:.4})},i=[{type:"BOX",geo:t.sphere,mat:n.gold,weight:.53},{type:"GOLD_BOX",geo:t.box,mat:n.gold,weight:.01},{type:"GOLD_SPHERE",geo:t.sphere,mat:n.gold,weight:.22},{type:"RED",geo:t.sphere,mat:n.red,weight:.17},{type:"CANE",geo:t.cane,mat:n.cane,weight:.07}],s=kE(i,le.particles.count);i.forEach((r,o)=>{let a=s[o];if(!a)return;let c=C_(r.geo,r.mat,a);for(let l=0;l<a;l++){let h=new Ae;h.scale.setScalar(r.type==="BOX"?.065+Math.random()*.13:.27+Math.random()**2*.68),h.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),Mi.push(new hr(h,r.type,!1,{mesh:c,index:l}))}}),La=zE(),ze.add(La)}function kE(e,t){let n=new Array(e.length).fill(0);for(let i=0;i<t;i++){let s=Math.random(),r=0;for(;r<e.length-1&&(s-=e[r].weight)>=0;)r++;n[r]++}return n}function C_(e,t,n){let i=new fo(e,t,n);return i.instanceMatrix.setUsage(Wl),i.frustumCulled=!1,ze.add(i),__(i)}function P_(){La&&(La.lookAt(ae.position),La.children[0].material.opacity=.73+.14*Math.sin(Dn.elapsedTime*1.8))}function zE(){let e=[],t=[],n=[];for(let h=0;h<10;h++){let u=Math.PI*.5+h*Math.PI/5,d=h%2?.71:1.63;e.push([d*Math.cos(u),d*Math.sin(u),0])}for(let h=0;h<10;h++){let u=e[h],d=e[(h+1)%10];t.push(0,0,.68,...u,...d);for(let p of[16776417,h%2?16770209:14058534,h%2?16775638:16761943])n.push(...new Ct(p).toArray())}let i=new Re;i.setAttribute("position",new oe(t,3)),i.setAttribute("color",new oe(n,3));let s=new Gt(i,new rn({vertexColors:!0,toneMapped:!1,side:Ze})),r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d"),a=o.createRadialGradient(128,128,0,128,128,128);for(let[h,u]of[[0,1],[.18,.68],[.36,.26],[.7,.055],[1,0]])a.addColorStop(h,"rgba(255,190,81,"+u+")");o.fillStyle=a,o.fillRect(0,0,256,256);let c=new ls(new ki({map:new Ln(r),blending:oi,transparent:!0,depthWrite:!1,toneMapped:!1}));c.scale.set(9,9,1),c.position.z=-.13,s.add(c);let l=new Ll(new Re().setFromPoints(e.map(h=>new C(...h))),new Sa({color:16775123,toneMapped:!1}));return s.add(l),s.position.y=13.48,s}function L_(){let e=le.particles.dustCount;if(!e)return;let t=new Ol(.08,0),n=new rn({color:16772795,transparent:!0,opacity:.8}),i=C_(t,n,e);for(let s=0;s<e;s++){let r=new Ae;r.scale.setScalar(.5+Math.random()),Mi.push(new hr(r,"DUST",!0,{mesh:i,index:s}))}}var Ia={x:100,y:60,z:60},HE=-30,VE=30,Eo=null,Uf=null,Nf=null;function I_(){let e=le.particles.snowCount,t=new Float32Array(e*3);Uf=new Float32Array(e),Nf=new Float32Array(e);for(let s=0;s<e;s++)t[s*3]=vi.randFloatSpread(Ia.x),t[s*3+1]=vi.randFloatSpread(Ia.y),t[s*3+2]=vi.randFloatSpread(Ia.z),Uf[s]=6+Math.random()*12,Nf[s]=.1+Math.random()*.5;let n=new Re;n.setAttribute("position",new je(t,3));let i=new sr({color:16777215,size:.32,map:m_(),transparent:!0,opacity:.8,blending:oi,depthWrite:!1});Eo=new po(n,i),Eo.frustumCulled=!1,an.add(Eo)}function D_(e){if(!Eo)return;let t=Eo.geometry.attributes.position.array;e*=window.snowBoost>performance.now()?2.6:.28;let n=Dn.elapsedTime;for(let i=0;i<le.particles.snowCount;i++)t[i*3+1]-=Uf[i]*e,t[i*3]+=Math.sin(n*2+i)*Nf[i]*e,t[i*3+1]<HE&&(t[i*3]=vi.randFloatSpread(Ia.x),t[i*3+1]=VE,t[i*3+2]=vi.randFloatSpread(Ia.z));Eo.geometry.attributes.position.needsUpdate=!0}var GE=Math.PI*(3-Math.sqrt(5)),Ff=new Wn,LA=new yo,WE=new En(1.4,1.4,.05),XE=new $e({color:le.colors.champagneGold,emissive:9993033,metalness:.56,roughness:.1}),Of=!1;function U_(){ze.add(Ff)}function qE(){return Ff.children.length}function N_(e){if(qE()>=le.photos.maxCount)return e.dispose(),!1;let t=1.2,n=1.2;if(e.image){let o=e.image.width/e.image.height;o>1?n=t/o:t=n*o}let i=new Gt(WE,XE);i.scale.set(t/1.2,n/1.2,1);let s=new Gt(new cs(t,n),new rn({map:e,toneMapped:!1,fog:!1,side:Ze}));s.position.z=.04;let r=new Wn;return r.add(i,s),r.scale.setScalar(1.52),Ff.add(r),Mi.push(new hr(r,"PHOTO")),YE(),!0}function YE(){Of||(Of=!0,queueMicrotask(()=>{Of=!1,ZE()}))}function ZE(){let e=Mi.filter(s=>s.type==="PHOTO");if(!e.length)return;let t=le.particles.treeHeight,n=t*.9,i=n/e.length;e.forEach((s,r)=>{let o=-n/2+i*r+i/2,a=(o+t/2)/t,c=Math.max(le.particles.treeRadius*(1-a),1)+2.15,l=a*Math.PI*2*le.photos.loops+r*GE;s.posTree.set(Math.cos(l)*c,o,Math.sin(l)*c)})}function To(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Bf=Math.PI*2;function jE(e,t){let n=document.createElement("canvas");n.width=2048,n.height=256;let i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,256);for(let[d,p]of[[0,0],[.16,.06],[.48,.21],[.69,.48],[.78,.96],[.82,.7],[.88,.22],[1,0]])s.addColorStop(d,"rgba(255,255,255,"+p+")");i.fillStyle=s;for(let d=0;d<n.width;d++)i.globalAlpha=.55+.18*Math.sin(d*.031)+.09*Math.sin(d*.175)+t()*.18,i.fillRect(d,0,1,256);let r=new Ln(n),o=300,a=new cs(2,1,o,1),c=a.attributes.position,l=new je(new Float32Array(c.count*3),3);a.setAttribute("color",l);let h=[4718525,58879,6126591];for(let d=0;d<2;d++)for(let p=0;p<=o;p++){let g=p/o,y=new Ct(h[e]).lerp(new Ct(d?11403245:9000191),.14+.12*Math.sin(g*16+e));l.setXYZ(d*(o+1)+p,y.r,y.g,y.b)}let u=new Gt(a,new rn({map:r,vertexColors:!0,transparent:!0,blending:oi,side:Ze,depthWrite:!1,forceSinglePass:!0,toneMapped:!1,fog:!1}));return ae.add(u),u.frustumCulled=!1,u.renderOrder=-9+e,(d,p,g)=>{let y=145-e*4,m=y*.76773;u.position.z=-y,u.scale.set(m*ae.aspect,m,1),u.material.opacity=[.92,.6,.44][e]*(.74+p*.25+g*.12);for(let f=0;f<=o;f++){let x=f/o,_=(x-.5)*1.14,b=x*6.3+e*1.75+d*.19,R=.116+e*.055+.14*Math.sin(b)+.046*Math.cos(2.1*b-d*.34)+.034*Math.sin(12*x+d*.43),w=.19+.083*Math.cos(b*1.73)+.02*Math.sin(55*x+d);c.setXYZ(f,_-.065+.02*Math.sin(3*b),R+w,0),c.setXYZ(o+1+f,_,R-w*.23,0)}c.needsUpdate=!0}}function O_(){let e=To(2812),t=[0,1,2].map(b=>jE(b,e)),n=innerWidth<700?76:145,i=Array.from({length:n},(b,R)=>({x:(R%2?1:-1)*(.09+.39*e()),y:e()*.89-.445,angle:e()*Bf,speed:.17+e()*.26,z:13+e()*62,size:.009+.033*e()**2,phase:e()*Bf})),s=[14295100,162143,16373915,10360368,3915693,3693970].map(b=>new Ct(b)),r=new Ae,o=new re,a=new re,c=[];function l(b,R,w,A,U){let v=new fo(b,new $e({color:U||16777215,roughness:.31,metalness:U?.48:.14,emissive:U?8540960:1050375}),n);v.frustumCulled=!1,v.instanceMatrix.setUsage(Wl),U||i.forEach((T,O)=>v.setColorAt(O,s[O%s.length])),ae.add(v),r.position.set(...R),r.rotation.set(...A),r.scale.set(...w),r.updateMatrix(),c.push([v,r.matrix.clone()])}let h=new En,u=[0,0,0],d=16769700;l(h,u,[1,.91,1],u),l(h,[0,.37,0],[1.066,.21,1.066],u),l(h,u,[.155,.99,1.08],u,d),l(h,u,[1.08,.99,.155],u,d);for(let b of[-1,1])l(new mo(.155,.036,5,15),[b*.145,.58,0],[1.16,.6,1],[0,0,b*.57],d);let p=document.createElement("canvas");p.width=p.height=64;let g=p.getContext("2d"),y=g.createRadialGradient(32,32,0,32,32,32);for(let[b,R]of[[0,1],[.14,1],[.28,.58],[.5,.13],[1,0]])y.addColorStop(b,"rgba(255,255,255,"+R+")");g.fillStyle=y,g.fillRect(0,0,64,64);let m=new Ln(p),f=[0,1,2].map(b=>{let R=[2300,930,240][b],w=new je(new Float32Array(R*3),3),A=new Re,U=Array.from({length:R},()=>[e()-.5,e(),e()*Bf,14+e()*80]);A.setAttribute("position",w);let v=new po(A,new sr({size:[.27,.58,1.35][b],map:m,color:[15268863,16771772,16768935][b],blending:oi,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));return v.frustumCulled=!1,ae.add(v),(T,O,Y)=>{v.material.opacity=(.18+.79*O)*Y;for(let it=0;it<R;it++){let[I,N,G,q]=U[it],X=.76773*q;w.setXYZ(it,(I*1.12+.04*Math.cos(G+T*.34))*X*ae.aspect,((N+T*.011*(b+1)+G*.08)%1-.5)*1.24*X,-q)}w.needsUpdate=!0}}),x=new ls(new ki({color:16750383,transparent:!0,blending:oi,map:m,depthWrite:!1,toneMapped:!1}));ae.add(x),x.position.set(0,-9.5,-39),x.scale.set(24,6,1);let _=1;return(b,R,w,A)=>{let U=Dn.elapsedTime;_+=((A||zt.mode==="FOCUS"?.17:1)-_)*(1-Math.exp(-5*b)),t.forEach(v=>v(U,R,w)),f.forEach(v=>v(U,R,_)),x.material.opacity=(.31+.42*R+.09*Math.sin(U*2))*_,i.forEach(({x:v,y:T,angle:O,speed:Y,z:it,size:I,phase:N},G)=>{let q=O+U*Y,X=it*.76773,W=ae.aspect,Z=G<14?1:R,et=v+Math.sin(q)*.038+Math.sign(v)*(1-_)*.21,dt=T+Math.cos(q)*.042,V=.23*Math.cos(N)/W,K=-.28+.16*Math.sin(N),ut=(G<14?.005+.79*I:I)*X*Math.min(1,W*1.32)*(.01+.99*Z)*_;r.position.set(X*W*(V*(1-Z)+et*Z),X*(K*(1-Z)+dt*Z-(ae.view?.offsetY||0)/innerHeight),-it),r.scale.setScalar(ut),r.rotation.set(.22+.35*Math.sin(q),q*.85,.48*Math.cos(q+N)),r.updateMatrix(),o.copy(r.matrix);for(let[vt,yt]of c)vt.setMatrixAt(G,a.multiplyMatrices(o,yt))});for(let[v]of c)v.instanceMatrix.needsUpdate=!0}}var We=To(2512),Da=Math.PI*2;function B_(){let e=[],t=[];for(let s=0;s<21;s++){let r=(s+1)/21,o=12+Math.floor(37*r);for(let a=0;a<o;a++){let c=Da*a/o+s*2.4,l=Math.cos(c),h=Math.sin(c),u=(.48+r*7.85)*(.84+.19*We()),d=12.5-24.35*r+We()*.58,p=.36+.62*We(),g=We()>.89;for(let y=0;y<100;y++){let m=.18+.82*We(),f=(We()-.5)*(.22+1.25*r)*(1.2-m*.7),x=(We()-.5)*.52,_=l*u*m-h*f,b=h*u*m+l*f,R=d+(1-m)*2.1+.31*m**10+x,w=.14+We()*.51,A=(We()-.33)*.72,U=(We()-.5)*.7,v=new Ct(g&&x>.1?12705742:We()>.6?3382128:553045).multiplyScalar(p*(.26+.8*m)*(.8+x*1.7)),T=.024+We()*.05;e.push(_-T*h,R-T,b+T*l,_+T*h,R+T,b-T*l,_+l*w-h*U,R+A,b+h*w+l*U);for(let O of[.36,.65,1.45])t.push(v.r*O,v.g*O,v.b*O)}}}let n=new Re;n.setAttribute("position",new oe(e,3)),n.setAttribute("color",new oe(t,3));let i=new Gt(n,new rn({vertexColors:!0,side:Ze,transparent:!0,forceSinglePass:!0}));return ze.add(i),i}function F_(e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");if(n.translate(64,64),e){n.strokeStyle="#fff",n.lineWidth=4,n.lineCap="round";for(let i=0;i<6;i++){n.rotate(Da/6),n.beginPath(),n.moveTo(0,0),n.lineTo(0,57);for(let s of[19,35])n.moveTo(-13,s+11),n.lineTo(0,s),n.lineTo(13,s+11);n.stroke()}}else{let i=n.createRadialGradient(0,0,0,0,0,64);for(let[s,r]of[[0,1],[.09,1],[.15,.7],[.24,.25],[.45,.08],[1,0]])i.addColorStop(s,"rgba(255,255,255,"+r+")");n.fillStyle=i,n.fillRect(-64,-64,128,128),n.beginPath();for(let s=0;s<8;s++){let r=s%2?4:48;n.lineTo(Math.cos(s*Da/8)*r,Math.sin(s*Da/8)*r)}n.fillStyle="#ffffff99",n.fill()}return new Ln(t)}function k_(){let e=[],t=[],n=F_(!1),i=F_(!0);for(let s=0;s<105;s++){let r=(s+.3)/105,o=.6+r*8.1,a=r*Da*6.6+.22*We(),c=new ls(new ki({map:n,depthWrite:!1,transparent:!0,toneMapped:!1,blending:oi,color:s%4?16766857:16775915}));c.position.set(o*Math.cos(a),11.75-23.5*r+We()*.7,o*Math.sin(a)),c.scale.setScalar(s%5?.78+We()*.9:2.6),e.push(c),ze.add(c)}for(let s=0;s<28;s++){let r=new ls(new ki({map:i,depthWrite:!1,opacity:.14+.45*We(),transparent:!0,toneMapped:!1}));ae.add(r),t.push([r,We(),We(),.014+We()*.04]),r.scale.setScalar(.13+We()**2*.56)}return(s,r,o)=>{let a=Dn.elapsedTime;e.forEach((c,l)=>{c.material.opacity=(.65+.34*Math.sin(l*17+a*(1.2+l%4))+.32*o)*(1-.58*r)});for(let c of t){let[l,h,u,d]=c;c[2]=(u+s*d*(performance.now()<window.snowBoost?5:1))%1,l.position.set(((h-.5)*ae.aspect+.045*Math.sin(a*.46+h*54))*15.4,(.5-u)*15.4,-20),l.material.rotation=a*.16+h*8}}}function z_(){let e=[],t=new En(1,1,1),n=new $e({color:16768925,roughness:.26,metalness:.6});for(let[i,s]of[-7.8,-5.9,-2.2,1.2,4.9,7.4].entries()){let l=function(h,u,d,p,g){let y=new Gt(t,g);y.scale.set(h,u,d),y.position.y=p,r.add(y)},r=new Wn,o=[1.6,2,1.45,2.35,1.65,1.95][i],a=o*(i%2?.94:1.14),c=new $e({color:[6667698,14068862,10036021,1275237,12199477,16178090][i],roughness:.4});l(o,a,o,0,c),l(o+.1,a*.18,o+.1,a*.41,c),l(.24,a+.05,o+.14,0,n),l(o+.14,a+.05,.24,0,n);for(let h of[-1,1]){let u=new Gt(new mo(.25,.047,6,24),n);u.position.set(h*.24,a/2+.19,0),u.scale.set(1.22,.62,1),u.rotation.z=h*.55,r.add(u)}r.position.set(s,-13.1+a/2,Math.sqrt(92-s*s)),r.rotation.y=s*.1,ze.add(r),e.push([r,r.position.clone()])}return i=>e.forEach(([s,r],o)=>{s.position.copy(r).multiplyScalar(1+i*.65),s.position.y=r.y+i*(3+o%3*6),s.rotation.z=i*(o-2.5)*.36})}function H_(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n.getContext("2d")}function V_(e){let t=new Ln(e.canvas);return t.colorSpace=Ne,t}function G_(){let e=H_(1800,1200),t=Math.random,n=Math.PI,i=e.createRadialGradient(900,540,0,900,540,990);["#165650","#0a3739","#05252d","#031721","#020910"].forEach((f,x)=>i.addColorStop(x/4,f)),e.fillStyle=i,e.fillRect(0,0,1800,1200);for(let f=0;f<2100;f++){let x=t()*1800,_=t()*1200,b=t()**6*1.23+.34;if(e.fillStyle="rgba(255,244,204,"+(.16+t()*.8)+")",e.beginPath(),e.arc(x,_,b,0,n*2),e.fill(),f%68===0){e.beginPath();for(let R=0;R<8;R++){let w=R*n/4,A=R%2?1:t()*7+3;e.lineTo(x+A*Math.cos(w),_+A*Math.sin(w)*1.6)}e.fill()}}an.background=V_(e);let s=an.background;function r(){let f=innerWidth/innerHeight/1.5;s.repeat.set(Math.min(f,1),Math.min(1/f,1)),s.offset.set((1-s.repeat.x)/2,(1-s.repeat.y)/2)}r(),window.addEventListener("resize",r);let o=B_(),a=k_(),c=z_(),l=[];for(let f=0;f<3;f++){let x=[];for(let R=0;R<=300;R++){let w=R/300,A=w*7.4*n+f*.095,U=1.05+8.16*w;x.push(new C(Math.cos(A)*U,11.2-22.7*w+f*.048,Math.sin(A)*U))}let _=new go(new rr(x),350,[.2,.062,.04][f],8,!1),b=new Gt(_,new $e({color:f?16764263:11537953,metalness:.66,roughness:.28,emissive:f?6897699:2162690}));ze.add(b),l.push(b)}for(let f=0;f<3;f++){let x=new Gt(new Ul(10.25+f*.64,10.28+f*.64,150),new rn({color:16767624,transparent:!0,opacity:.55-f*.12,side:Ze}));x.position.y=-13.17,x.rotation.x=n/2,an.add(x)}an.add(ae);let h=O_(),u=H_(1200,640),d=V_(u),p=new Gt(new cs(1,1),new rn({map:d,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1}));p.renderOrder=999,ae.add(p),p.position.z=-2;let g,y=0,m=0;return(f,x,_)=>{if(x&&g!==x){g=x,u.clearRect(0,0,1200,640),u.fillStyle="#06252bf7",u.fillRect(0,0,1200,640),u.strokeStyle="#fada9e",u.lineWidth=3,u.strokeRect(15,15,1170,610),u.strokeRect(28,28,1144,584),u.textAlign="center",u.fillStyle="#ffdfa0",u.font="italic 86px Georgia",u.fillText("Merry Christmas",600,168),u.fillStyle="#fff6e2",u.font="48px serif";let R=x.indexOf("\uFF01")+1,w=R>0&&R<=18&&x.length-R<=18?R:18,A=x.length>18?[x.slice(0,w),x.slice(w)]:[x];A.forEach((U,v)=>u.fillText(U,600,A.length>1?314+v*83:356,1050)),u.font="32px Georgia",u.fillText("\u2726    N O \xCB L    \u2726",600,545),d.needsUpdate=!0}y+=((x?1:0)-y)*(1-Math.exp(-6*f)),p.visible=y>.005,p.material.opacity=y;let b=Math.min(1.85,1.32*ae.aspect)*(.8+.2*y);p.scale.set(b,b*640/1200,1),m+=((zt.mode==="TREE"?0:1)-m)*(1-Math.exp(-2.2*f)),h(f,m,_,x),a(f,m,_),c(m),o.material.opacity=(.98+.02*_)*(1-.73*m),o.scale.setScalar(1+.009*_),l.forEach((R,w)=>{R.scale.set(1+m*1.16,1-.48*m,1+m*1.16),R.rotation.z=m*(w-1)*.51,R.rotation.y=m*(w+1)*.9+Dn.elapsedTime*.045,R.material.emissiveIntensity=1+_*2})}}var KE="christmas-tree",$l="gallery";function Ql(e,t){return new Promise((n,i)=>{let s=indexedDB.open(KE,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains($l)||s.result.createObjectStore($l,{keyPath:"id"})},s.onerror=()=>i(s.error),s.onsuccess=()=>{let r=s.result,o=r.transaction($l,e==="getAll"?"readonly":"readwrite"),a=o.objectStore($l),c=e==="getAll"?a.getAll():a[e](t);o.oncomplete=()=>{r.close(),n(c.result)},o.onabort=o.onerror=()=>{r.close(),i(o.error??c.error)}}})}var W_=[["#162c36","#37666b","#badcd3","#f5d7a1"],["#301b39","#77425a","#d99894","#f1c393"],["#102746","#305b7a","#a4c9d5","#dfdafa"],["#15302f","#406553","#96b7a2","#e9ce93"]];function X_(){return W_.concat(W_).map(([e,t,n,i],s)=>{let r=document.createElement("canvas"),o=360;r.width=r.height=o;let a=r.getContext("2d"),c=To(s+891),l=a.createLinearGradient(0,0,0,o);l.addColorStop(0,e),l.addColorStop(.76,t),l.addColorStop(1,n),a.fillStyle=l,a.fillRect(0,0,o,o),a.fillStyle=i;for(let h=0;h<85;h++)a.globalAlpha=.12+c()*.64,a.fillRect(c()*o,c()*210,.6+c()*1.7,.6+c()*1.7);a.globalAlpha=1,a.beginPath(),a.arc(81+c()*200,83+c()*61,21+c()*22,0,Math.PI*2),a.fill();for(let h=0;h<3;h++){a.fillStyle=h===2?e:h===1?t:n,a.globalAlpha=.78+h*.08,a.beginPath(),a.moveTo(-40,243+h*24);for(let u=-35;u<410;u+=28+c()*43)a.lineTo(u,215+h*26-c()*(85-h*20)),a.lineTo(u+30,245+h*20-c()*31);a.lineTo(390,360),a.lineTo(0,360),a.fill()}return a.globalAlpha=1,a.strokeStyle=i,a.lineWidth=1,a.strokeRect(15,15,330,330),a.fillStyle="#fff2d3",a.font="11px Georgia",a.textAlign="center",a.letterSpacing="3px",a.fillText("CHRISTMAS "+String(s+1).padStart(2,"0"),180,322),{id:"default-"+(s+1),name:"\u51AC\u591C "+(s+1),url:r.toDataURL("image/webp",.84),default:!0}})}function kf(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}}function zf(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var Hf=e=>document.getElementById(e),th=e=>window.notice(e);function JE(e,t){let n=document.createElement("a");n.href=URL.createObjectURL(t),n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}var Hi=null,q_=0;function Y_(e){let t=Hf("btnRec");t&&(t.textContent=e)}function Z_(){if(Hi){try{Hi.stop()}catch{}return}if(!window.MediaRecorder){th("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5F55\u5236\uFF0C\u7528\u7CFB\u7EDF\u5F55\u5C4F\u5427",2600);return}try{let e=on.domElement.captureStream(30);window.audioTrack&&e.addTrack(window.audioTrack.clone());let t=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(i=>window.MediaRecorder.isTypeSupported(i));if(!t)throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebM\uFF0C\u8BF7\u4F7F\u7528\u7CFB\u7EDF\u5F55\u5C4F");Hi=new window.MediaRecorder(e,{mimeType:t,videoBitsPerSecond:8e6});let n=[];Hi.ondataavailable=i=>{i.data&&i.data.size&&n.push(i.data)},Hi.onstop=()=>{let i=new Blob(n,{type:"video/webm"});JE("aurora-tree-"+Date.now()+".webm",i),th("\u5DF2\u5BFC\u51FA webm \xB7 "+(i.size/1048576).toFixed(1)+" MB",2400),e.getTracks().forEach(s=>s.stop()),Hi=null,clearTimeout(q_),Y_("\u5F55\u5236 20 \u79D2"),Hf("btnRec").classList.add("rec")},Hi.start(),Y_("\u25CF \u5F55\u5236\u4E2D \xB7 \u70B9\u6B64\u505C\u6B62"),Hf("btnRec").classList.remove("rec"),q_=setTimeout(()=>{Hi&&Hi.stop()},2e4),th("\u6B63\u5728\u5F55\u5236\u753B\u9762 \xB7 20 \u79D2\u540E\u81EA\u52A8\u4FDD\u5B58",2600)}catch(e){Hi=null,th("\u5F55\u5236\u5931\u8D25\uFF1A"+(e&&e.message),2600)}}var Dt=e=>document.getElementById(e),$E={hand:"M7 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-7a1.5 1.5 0 0 1 3 0v8-5a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-13 4l-4-6q0-4 5 1Z",settings:"M3 7H8M12 7H21M3 17H13M17 17H21M8 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0",play:"M6 3L21 12 6 21Z",music:"M9 18V5L20 3V16M9 18a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0M20 16a3.5 3 0 1 1-7 0a3.5 3 0 1 1 7 0",rec:"M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0",screen:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",star:"M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z",photo:"M3 4H21V20H3ZM3 17L9 11L14 16L17 13L21 17M15 8h1",mail:"M2 5H22V19H2ZM2 5L12 13L22 5",plus:"M4 12H20M12 4V20",close:"M5 5L19 19M19 5L5 19"};for(let e of document.querySelectorAll("[data-i]"))e.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24"><path d="'+$E[e.dataset.i]+'"/></svg>'),e.title=e.ariaLabel||e.innerText;var j_;window.notice=e=>{clearTimeout(j_),Dt("msg").textContent=e,j_=setTimeout(()=>Dt("msg").textContent="",2700)};window.addEventListener("error",e=>{Dt("msg").textContent="\u52A0\u8F7D\u5F02\u5E38\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5 \xB7 "+e.message});sg();f_();R_();L_();I_();U_();function J_(e){Tf(e),document.querySelectorAll("[data-quality]").forEach(t=>t.classList.toggle("on",t.dataset.quality===e)),zf("resolution-v3",e)}document.querySelectorAll("[data-quality]").forEach(e=>e.onclick=()=>J_(e.dataset.quality));J_(kf("resolution-v3","hd"));var QE=G_(),Xf=()=>Mi.filter(e=>e.type==="PHOTO"),Na=-1,Oa="",ih=null,Ao=0,Vf=!1,Gf=!1,dr=Array.from(new URLSearchParams(location.hash.slice(1)).get("to")||"").slice(0,10).join(""),$_=dr?"note:"+dr:"note";dr&&(document.querySelector("header small").textContent="\u5199\u7ED9"+dr,document.title="\u5199\u7ED9"+dr+" \xB7 No\xEBl");Dt("words").value=kf($_,dr?dr+"\uFF0C\u5723\u8BDE\u5FEB\u4E50\uFF01\u613F\u4F60\u7684\u6BCF\u4E2A\u51AC\u5929\uFF0C\u90FD\u6709\u6696\u5149\u76F8\u4F34\u3002":"\u613F\u4F60\u7684\u6BCF\u4E2A\u51AC\u5929\uFF0C\u90FD\u6709\u6696\u5149\u76F8\u4F34\u3002");function Q_(){clearInterval(ih),ih=null,Dt("play").classList.remove("on")}function qn(e,t=!1){t||Q_();let n=Xf();Oa=e==="wish"?Dt("words").value.trim()||"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u5E73\u5B89\u559C\u4E50\u3002":"",zt.focusTarget=null,(e==="photo"||e==="prev")&&(n.length?(Na=(Na+(e==="photo"?1:-1)+n.length)%n.length,zt.focusTarget=n[Na].mesh):(notice("\u7167\u7247\u6B63\u5728\u52A0\u8F7D"),e="tree")),zt.mode=e==="tree"?"TREE":zt.focusTarget?"FOCUS":"SCATTER",Dt("hint").textContent=Oa?"\u8F7B\u70B9\u753B\u9762\u6536\u8D77\u795D\u798F":zt.focusTarget?"\u5DE6\u53F3\u6ED1\u52A8\u6362\u7167\u7247 \xB7 \u8F7B\u70B9\u8FD4\u56DE":e==="tree"?"\u62D6\u52A8\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E":"\u8F7B\u70B9\u76F8\u6846\u67E5\u770B\u7167\u7247",Dt("expand").querySelector("span").textContent=e==="tree"?"\u5C55\u5F00\u661F\u4E91":"\u805A\u62E2\u6210\u6811"}window.act=qn;qn("scatter");Dt("expand").onclick=()=>qn(zt.mode==="TREE"?"scatter":"tree");Dt("wish").onclick=()=>qn(Oa?"tree":"wish");Dt("photo").onclick=()=>qn("photo");Dt("play").onclick=()=>{if(ih){Q_(),notice("\u6F14\u793A\u5DF2\u6682\u505C");return}let e=0;qn("tree"),Dt("play").classList.add("on"),notice("\u81EA\u52A8\u6F14\u793A \xB7 \u518D\u70B9\u4E00\u6B21\u6682\u505C"),ih=setInterval(()=>qn(["scatter","photo","photo","wish","tree"][e++%5],!0),4e3)};Dt("hide").onclick=()=>{document.body.classList.add("clean"),Ra(),notice("\u8F7B\u70B9\u753B\u9762\u6062\u590D\u64CD\u4F5C\u680F")};Dt("settings").onclick=()=>{Dt("album").textContent=Ao?"\u672C\u673A\u5DF2\u4FDD\u5B58 "+Ao+" \u5F20\u7167\u7247\uFF0C\u4EC5\u6B64\u6D4F\u89C8\u5668\u53EF\u89C1\u3002":"\u5F53\u524D\u5C55\u793A\u793A\u4F8B\u753B\u7247\u3002\u6DFB\u52A0\u7167\u7247\u540E\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002",Dt("panel").showModal()};Dt("close").onclick=()=>Dt("panel").close();Dt("save").onclick=()=>{zf($_,Dt("words").value),Dt("panel").close(),qn("wish")};var eh=0;function Fa(e=""){eh++,T_(),Gf=!1,Dt("camera").hidden=!e,Dt("cam").classList.remove("on"),Dt("cam").lastChild.textContent="\u624B\u52BF",Dt("status").textContent=e}window.cameraError=Fa;Dt("dismiss").onclick=()=>Fa();window.addEventListener("pagehide",()=>Fa());Dt("cam").onclick=async()=>{if(Gf)return Fa();let e=++eh;Gf=!0,Dt("camera").hidden=!1,Dt("webcam").hidden=!0,Dt("cam").classList.add("on"),Dt("cam").lastChild.textContent="\u5173\u95ED";try{await w_()&&eh===e&&notice("\u5F20\u638C\u5C55\u5F00 \xB7 \u63E1\u62F3\u805A\u62E2 \xB7 \u634F\u5408\u770B\u7167\u7247 \xB7 \u6BD4\u8036\u795D\u798F")}catch(t){eh===e&&Fa(t.message)}};Dt("rec").onclick=Dt("btnRec").onclick=()=>{Z_(),Dt("btnRec").hidden=!Dt("btnRec").textContent.includes("\u505C\u6B62")};new MutationObserver(()=>Dt("btnRec").hidden=!Dt("btnRec").textContent.includes("\u505C\u6B62")).observe(Dt("btnRec"),{childList:!0});var Ua,Wf;on.domElement.addEventListener("pointerdown",e=>{Ua=e.clientX,Wf=e.clientY});on.domElement.addEventListener("pointerup",e=>{if(document.body.classList.contains("clean")){document.body.classList.remove("clean"),Ra();return}if(zt.focusTarget&&Math.abs(Ua-e.clientX)>45){qn(Ua>e.clientX?"photo":"prev");return}if(Math.hypot(Ua-e.clientX,Wf-e.clientY)>9)return;if(Oa||zt.focusTarget)return qn("tree");let t=new Hl,n=on.domElement.getBoundingClientRect();t.setFromCamera({x:(Ua-n.left)/n.width*2-1,y:1-2*(Wf-n.top)/n.height},ae);let i=Xf(),s=t.intersectObjects(i.map(r=>r.mesh),!0)[0];s&&(Na=i.findIndex(r=>r.mesh===s.object.parent)-1,qn("photo"))});async function ty(){let e=await Ql("getAll").catch(()=>[]);Ao=e.length,Ao||(e=X_());for(let t of e){let n=await new yo().loadAsync(t.url);n.colorSpace=Ne,N_(n)}}ty();Dt("clear").onclick=async()=>{confirm("\u786E\u5B9A\u5220\u9664\u6B64\u6D4F\u89C8\u5668\u91CC\u4FDD\u5B58\u7684\u5168\u90E8\u7167\u7247\uFF1F")&&(await Ql("clear"),location.reload())};Dt("files").onchange=async e=>{if(!Vf){Vf=!0;try{let t=0;for(let n of e.target.files){if(Ao+t>=40){notice("\u6700\u591A\u53EF\u6DFB\u52A0 40 \u5F20\u7167\u7247");break}let i=await createImageBitmap(n),s=Math.min(1,1280/Math.max(i.width,i.height)),r=document.createElement("canvas");r.width=i.width*s,r.height=i.height*s,r.getContext("2d").drawImage(i,0,0,r.width,r.height),i.close(),await Ql("put",{id:Date.now()+"-"+t,url:r.toDataURL("image/jpeg",.88)}),t++,notice("\u6B63\u5728\u4FDD\u5B58\u7B2C "+t+" \u5F20")}if(t){qn("tree");for(let n of Xf())n.mesh.removeFromParent(),n.mesh.children[1].material.map.dispose(),n.mesh.children[1].material.dispose(),Mi.splice(Mi.indexOf(n),1);Na=Ao-1,await ty(),qn("photo"),notice("\u5DF2\u6DFB\u52A0 "+t+" \u5F20\u7167\u7247")}}catch{notice("\u8BF7\u68C0\u67E5\u56FE\u7247\u683C\u5F0F\u548C\u6D4F\u89C8\u5668\u5B58\u50A8\u7A7A\u95F4")}finally{e.target.value="",Vf=!1}}};var Vi,Fs,nh,hs,wo,tT=0;function ey(){if(Vi)return;Vi=new AudioContext,Fs=Vi.createAnalyser(),Fs.fftSize=128,nh=new Uint8Array(64),Fs.connect(Vi.destination);let e=Vi.createMediaStreamDestination();Fs.connect(e),window.audioTrack=e.stream.getAudioTracks()[0],hs=new Audio,hs.loop=!0,Vi.createMediaElementSource(hs).connect(Fs)}function K_(){let e=[659,659,659,0,659,659,659,0,659,784,523,587,659,0,0,0,698,698,698,698,698,659,659,659,659,587,587,659,587,0,784,0][tT++%32];if(!e)return;let t=Vi.createOscillator(),n=Vi.createGain(),i=Vi.currentTime;t.frequency.value=e,n.gain.setValueAtTime(.001,i),n.gain.exponentialRampToValueAtTime(.12,i+.015),n.gain.exponentialRampToValueAtTime(1e-4,i+1.45),t.connect(n).connect(Fs),t.start(),t.stop(i+1.5)}Dt("sound").onclick=async()=>{if(ey(),await Vi.resume(),wo||!hs.paused){clearInterval(wo),wo=null,hs.pause(),Dt("sound").classList.remove("on");return}if(hs.src)try{await hs.play()}catch{return notice("\u65E0\u6CD5\u64AD\u653E\u8BE5\u97F3\u9891")}else K_(),wo=setInterval(K_,350);Dt("sound").classList.add("on")};Dt("song").onchange=e=>{e.target.files.length&&(ey(),clearInterval(wo),wo=null,hs.pause(),hs.src=URL.createObjectURL(e.target.files[0]),Dt("panel").close(),Dt("sound").click())};function eT(e){if(zt.mode==="SCATTER"&&zt.hand.detected){let t=zt.hand.x*Math.PI*.9,n=zt.hand.y*Math.PI*.25;zt.rotation.y+=(t-zt.rotation.y)*3*e,zt.rotation.x+=(n-zt.rotation.x)*3*e}else if(!zt.userControllingCamera){let t=zt.mode==="TREE"?.165:.1;zt.rotation.y+=t*e,zt.mode==="TREE"&&(zt.rotation.x+=(0-zt.rotation.x)*2*e)}ze.rotation.y=zt.rotation.y,ze.rotation.x=zt.rotation.x}function ny(){let e=Math.min(.1,Dn.getDelta());In.update(),eT(e),ze.updateMatrixWorld(!0),y_(e,zt.mode,zt.focusTarget),D_(e),P_(),Fs&&Fs.getByteFrequencyData(nh),QE(e,Oa,nh?Math.max(...nh)/255:0),on.render(an,ae),requestAnimationFrame(ny)}Dt("msg").textContent="";ny();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
