import combinationReverse from '../reverse/combination.js';
import fractionReverse from '../reverse/fraction.js';
import funcReverse from '../reverse/func.js';
import integrationReverse from '../reverse/integration.js';
import subscriptReverse from '../reverse/subscript.js';
import superscriptReverse from '../reverse/superscript.js';
import scriptReverse from '../reverse/script.js';
import sqrtReverse from '../reverse/sqrt.js';
import summationReverse from '../reverse/summation.js';
import bracketsReverse from '../reverse/brackets.js';
import mathcalReverse from '../reverse/mathcal.js';
import mathfrakReverse from '../reverse/mathfrak.js';
import mathbbReverse from '../reverse/mathbb.js';
import mathrmReverse from '../reverse/mathrm.js';
/*!
 * 逆解析对照表
 */

export default {
  combination: combinationReverse,
  fraction: fractionReverse,
  function: funcReverse,
  integration: integrationReverse,
  subscript: subscriptReverse,
  superscript: superscriptReverse,
  script: scriptReverse,
  radical: sqrtReverse,
  summation: summationReverse,
  brackets: bracketsReverse,
  mathcal: mathcalReverse,
  mathfrak: mathfrakReverse,
  mathbb: mathbbReverse,
  mathrm: mathrmReverse,
};
