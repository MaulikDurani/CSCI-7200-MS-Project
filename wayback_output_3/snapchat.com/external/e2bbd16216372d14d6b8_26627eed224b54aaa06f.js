export function hasCookie (name) {
  function escape (s) { return s.replace(/([.*+?\^${}()|\[\]\/\\])/g, '\\$1') }
  const match = document.cookie.match(RegExp('(?:^|;\\s*)' + escape(name) + '=([^;]*)'));
  return match ? JSON.parse(match[1]) : undefined;
}
