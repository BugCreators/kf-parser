import { Parser, ParserInterface } from './parser.js';
import Assembly from './assembly.js';
import './impl/latex/latex.js';

if (typeof window !== 'undefined') {
  window.kf ??= {};
  Object.assign(window.kf, { Parser, Assembly });
}

export { Parser, ParserInterface, Assembly };
