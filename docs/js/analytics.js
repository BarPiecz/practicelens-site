// GoatCounter: privacy-friendly analytics, no cookies.
// Set GC_CODE to your GoatCounter site code (the "xxx" in xxx.goatcounter.com).
var GC_CODE = '';
if (GC_CODE) {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GC_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
}
