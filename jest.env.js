// Entorno de Jest: agrega a jsdom lo que MSW 2 necesita y jsdom no trae
const JSDOMEnvironment = require('jest-environment-jsdom');
const { TextEncoder, TextDecoder } = require('util');
const { BroadcastChannel } = require('worker_threads');

class EntornoConMsw extends JSDOMEnvironment {
  constructor(...args) {
    super(...args);
    this.global.TextEncoder = TextEncoder;
    this.global.TextDecoder = TextDecoder;
    this.global.BroadcastChannel = BroadcastChannel;
    this.global.TransformStream = TransformStream;
  }
}

module.exports = EntornoConMsw;
