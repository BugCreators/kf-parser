import scriptHandler from '../handler/script.js';
import TYPE from './type.js';
import fractionHandler from '../handler/fraction.js';
import sqrtHandler from '../handler/sqrt.js';
import summationHandler from '../handler/summation.js';
import integrationHandler from '../handler/integration.js';
import bracketsHandler from '../handler/brackets.js';
import mathcalHandler from '../handler/mathcal.js';
import mathfrakHandler from '../handler/mathfrak.js';
import mathbbHandler from '../handler/mathbb.js';
import mathrmHandler from '../handler/mathrm.js';
/**
 * 操作符列表
 */

export default {
  '^': {
    name: 'superscript',
    type: TYPE.OP,
    handler: scriptHandler,
  },
  _: {
    name: 'subscript',
    type: TYPE.OP,
    handler: scriptHandler,
  },
  frac: {
    name: 'fraction',
    type: TYPE.FN,
    sign: false,
    handler: fractionHandler,
  },
  sqrt: {
    name: 'radical',
    type: TYPE.FN,
    sign: false,
    handler: sqrtHandler,
  },
  sum: {
    name: 'summation',
    type: TYPE.FN,
    traversal: 'rtl',
    handler: summationHandler,
  },
  int: {
    name: 'integration',
    type: TYPE.FN,
    traversal: 'rtl',
    handler: integrationHandler,
  },

  brackets: {
    name: 'brackets',
    type: TYPE.FN,
    handler: bracketsHandler,
  },

  mathcal: {
    name: 'mathcal',
    type: TYPE.FN,
    sign: false,
    handler: mathcalHandler,
  },

  mathfrak: {
    name: 'mathfrak',
    type: TYPE.FN,
    sign: false,
    handler: mathfrakHandler,
  },

  mathbb: {
    name: 'mathbb',
    type: TYPE.FN,
    sign: false,
    handler: mathbbHandler,
  },

  mathrm: {
    name: 'mathrm',
    type: TYPE.FN,
    sign: false,
    handler: mathrmHandler,
  },
};
