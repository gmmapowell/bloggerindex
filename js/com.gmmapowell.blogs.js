var com__gmmapowell__blogs = {};

import { IdempotentHandler } from "/js/ziwsh.js";
import { Application, Assign, AssignCons, AssignItem, Debug, ResponseWithMessages, Send, UpdateDisplay, ClickEvent, ScrollTo, ContractStore, Entity, Image, Link, FLBuiltin, False, True, MakeHash, HashPair, Tuple, TypeOf, FLCard, FLObject, FLError, Nil, Cons, Crobag, CroEntry, SlideWindow, CrobagWindow, CrobagChangeEvent, CrobagWindowEvent, Random, Interval, Instant, Calendar } from "/js/flasjs.js";
import { root__package, Ajax, AjaxHandler, AjaxHeader, AjaxMessage, AjaxOptions, CallMe, ContentAccess, ContentDelivery, Lifecycle, Navigation, Repeater, cross, cross1, fillRect, fillTargetCenter, head, last, map, minAspect, promoteBox, recurse, safeHead, safeTail, sing, sizeText, tail, transpose, trim2, trimEnd } from "/js/root.package.js";

com__gmmapowell__blogs._Application = function(_cxt, div, baseUri) {
  Application.call(this, _cxt, div, baseUri);
  this.title = null;
  return ;
}
com__gmmapowell__blogs._Application.prototype = new Application();
com__gmmapowell__blogs._Application.prototype.constructor = com__gmmapowell__blogs._Application;

com__gmmapowell__blogs.Home = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/home');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/home';
  this.state = _cxt.fields();
  return ;
}
com__gmmapowell__blogs.Home.prototype = new FLCard();
com__gmmapowell__blogs.Home.prototype.constructor = com__gmmapowell__blogs.Home;

com__gmmapowell__blogs.Home.prototype.name = function(_cxt) {
  return 'com.gmmapowell.blogs.Home';
}

com__gmmapowell__blogs.Home.prototype.name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Home._contract = function(_cxt, _ctr) {
}

com__gmmapowell__blogs.Home._contract.nfargs = function() { return 1; }

com__gmmapowell__blogs.Home.prototype._updateDisplay = function(_cxt, _renderTree) {
  this._updateStyle(_cxt, _renderTree, 'cards/home', null, null, null, null, 'flas-screensize');
  return ;
}

com__gmmapowell__blogs.Home.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Home.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Home.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Root = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/root');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/root';
  this.state = _cxt.fields();
  this._contracts.record(_cxt, 'Lifecycle', new com__gmmapowell__blogs.Root._C0(_cxt, this));
  return ;
}
com__gmmapowell__blogs.Root.prototype = new FLCard();
com__gmmapowell__blogs.Root.prototype.constructor = com__gmmapowell__blogs.Root;

com__gmmapowell__blogs.Root.prototype.name = function(_cxt) {
  return 'com.gmmapowell.blogs.Root';
}

com__gmmapowell__blogs.Root.prototype.name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Root._contract = function(_cxt, _ctr) {
}

com__gmmapowell__blogs.Root._contract.nfargs = function() { return 1; }

com__gmmapowell__blogs.Root.prototype._updateDisplay = function(_cxt, _renderTree) {
  this._updatePunnet(_cxt, _renderTree, 'contains', this.state.get('child'), this._updatePunnet1);
  return ;
}

com__gmmapowell__blogs.Root.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Root.prototype._updatePunnet1 = function(_cxt, _renderTree, parent, currNode, e) {
  return ;
}

com__gmmapowell__blogs.Root.prototype._updatePunnet1.nfargs = function() { return 4; }

com__gmmapowell__blogs.Root.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Root.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Root._C0 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Root._C0.prototype.nest = function(_cxt, _0, _1) {
  const c = _0;
  const _v1 = Assign.eval(_cxt, this._card, 'child', c);
  const _v2 = _cxt.array(_v1);
  return _v2;
}

com__gmmapowell__blogs.Root._C0.prototype.nest.nfargs = function() { return 2; }

com__gmmapowell__blogs._init = function(_cxt) {
  if (_cxt.isTruthy(com__gmmapowell__blogs._builtin_init)) {
    com__gmmapowell__blogs._builtin_init(_cxt);
  }
}

com__gmmapowell__blogs._init.nfargs = function() { return 0; }
com__gmmapowell__blogs.Home.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Root.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Root._C0.prototype._methods = function() {
  return {
    "nest": com__gmmapowell__blogs.Root._C0.prototype.nest
  };
};
com__gmmapowell__blogs.Home.prototype._eventHandlers = function() {
  return {};
};
com__gmmapowell__blogs.Root.prototype._eventHandlers = function() {
  return {};
};
com__gmmapowell__blogs._Application.prototype._routing = function() {
  return {
    title: 'Ignorance Can Be Strength',
    secure: false,
    cards: [
      { name: 'main', card: com__gmmapowell__blogs.Root },
      { name: 'home', card: com__gmmapowell__blogs.Home }
    ],
    enter: [
    ],
    at: [
      { card: 'main', contract: 'Lifecycle', action: 'nest', args: [{ ref: 'home' }] }
    ],
    exit: [
    ],
    routes: [
    ]
  };
};

export { com__gmmapowell__blogs };
