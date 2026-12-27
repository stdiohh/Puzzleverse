// Small localStorage wrapper. No account or server is required for this starter.
const Store = {
  key: "puzzleverse-v1",
  read() {
    try { return JSON.parse(localStorage.getItem(this.key)) || {}; }
    catch { return {}; }
  },
  write(data) { localStorage.setItem(this.key, JSON.stringify(data)); },
  getStats() {
    const data = this.read();
    return data.stats || {};
  },
  recordPlay(gameId, mode) {
    const data = this.read();
    data.stats ||= {};
    data.stats[gameId] ||= {played:0,daily:0,practice:0};
    data.stats[gameId].played += 1;
    data.stats[gameId][mode] += 1;
    this.write(data);
  },
  getTheme() { return this.read().theme || "light"; },
  setTheme(theme) { const data=this.read(); data.theme=theme; this.write(data); },
  reset() { const data=this.read(); delete data.stats; this.write(data); }
};