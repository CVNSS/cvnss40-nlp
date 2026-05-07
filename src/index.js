const common = require('./common');
function tokenizeForNLP(text) {
  return common.toIR(text, 'nlp').tokens.map(t => ({
    surface: t.cqn,
    cvnss: t.cvnss,
    stem: t.stem,
    khd: t.khd,
    features: {
      hasKHD: !!t.khd,
      isCode: t.type === 'raw_or_code'
    }
  }));
}
module.exports = { ...common, tokenizeForNLP };
