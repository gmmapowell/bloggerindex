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

com__gmmapowell__blogs.Entry = function(_cxt) {
  this.state = _cxt.fields();
  this.state.set('_type', 'com.gmmapowell.blogs.Entry');
  return ;
}


com__gmmapowell__blogs.Entry._typename = 'com.gmmapowell.blogs.Entry'

com__gmmapowell__blogs.Entry.prototype._areYouA = function(_cxt, ty) {
  if (_cxt.isTruthy(ty == 'com.gmmapowell.blogs.Entry')) {
    return true;
  } else 
    return false;
}

com__gmmapowell__blogs.Entry.prototype._areYouA.nfargs = function() { return 1; }

com__gmmapowell__blogs.Entry.eval = function(_cxt, name) {
  const _v1 = new com__gmmapowell__blogs.Entry(_cxt);
  _v1.state.set('name', name);
  return _v1;
}

com__gmmapowell__blogs.Entry.eval.nfargs = function() { return 1; }

com__gmmapowell__blogs.Home = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/home');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/home';
  this.state = _cxt.fields();
  this._contracts.record(_cxt, 'Lifecycle', new com__gmmapowell__blogs.Home._C0(_cxt, this));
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
  this._updatePunnet(_cxt, _renderTree, 'idx', this.state.get('index'), this._updatePunnet1);
  this._updateStyle(_cxt, _renderTree, 'cards/home', null, null, null, null, 'flas-screensize');
  return ;
}

com__gmmapowell__blogs.Home.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Home.prototype._updatePunnet1 = function(_cxt, _renderTree, parent, currNode, e) {
  return ;
}

com__gmmapowell__blogs.Home.prototype._updatePunnet1.nfargs = function() { return 4; }

com__gmmapowell__blogs.Home.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Home.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Home._C0 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Index = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/index');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/index';
  this.state = _cxt.fields();
  this._contracts.record(_cxt, 'Lifecycle', new com__gmmapowell__blogs.Index._C0(_cxt, this));
  return ;
}
com__gmmapowell__blogs.Index.prototype = new FLCard();
com__gmmapowell__blogs.Index.prototype.constructor = com__gmmapowell__blogs.Index;

com__gmmapowell__blogs.Index.prototype.name = function(_cxt) {
  return 'com.gmmapowell.blogs.Index';
}

com__gmmapowell__blogs.Index.prototype.name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Index._contract = function(_cxt, _ctr) {
}

com__gmmapowell__blogs.Index._contract.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype._updateDisplay = function(_cxt, _renderTree) {
  this._updateContainer(_cxt, _renderTree, 'entries', this.state.get('indexen'), this._updateContainer1);
  this._updateStyle(_cxt, _renderTree, 'cards/index', null, null, null, null, 'flas-screensize');
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype._updateContainer1 = function(_cxt, _renderTree, parent, currNode, e) {
  const _v1 = _cxt.array();
  this._addItem(_cxt, _renderTree, parent, currNode, document.getElementById('items/entry'), this._updateTemplate1, e, _v1);
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateContainer1.nfargs = function() { return 4; }

com__gmmapowell__blogs.Index.prototype._updateTemplate1 = function(_cxt, _renderTree, e, _tc) {
  const _v1 = _cxt.mkacor(com__gmmapowell__blogs.Entry.prototype._field_name,e,0);
  this._updateContent(_cxt, _renderTree, 'items/entry', 'title', 1, e, _v1, null);
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateTemplate1.nfargs = function() { return 3; }

com__gmmapowell__blogs.Index.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Index.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Index._C0 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Entry.prototype._field_name = function(_cxt) {
  return this.state.get('name');
}

com__gmmapowell__blogs.Entry.prototype._field_name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Home._C0.prototype.nest = function(_cxt, _0, _1) {
  const c = _0;
  const _v1 = Assign.eval(_cxt, this._card, 'index', c);
  const _v2 = _cxt.array(_v1);
  return _v2;
}

com__gmmapowell__blogs.Home._C0.prototype.nest.nfargs = function() { return 2; }

com__gmmapowell__blogs.Index._C0.prototype.ready = function(_cxt, _0) {
  const _v1 = com__gmmapowell__blogs.Entry.eval(_cxt, 'hi');
  const _v2 = _cxt.array(_v1);
  const _v3 = Assign.eval(_cxt, this._card, 'indexen', _v2);
  const _v4 = _cxt.array(_v3);
  return _v4;
}

com__gmmapowell__blogs.Index._C0.prototype.ready.nfargs = function() { return 1; }

com__gmmapowell__blogs._init = function(_cxt) {
  const _v1 = _cxt.registerStruct('com.gmmapowell.blogs.Entry', com__gmmapowell__blogs.Entry);
  if (_cxt.isTruthy(com__gmmapowell__blogs._builtin_init)) {
    com__gmmapowell__blogs._builtin_init(_cxt);
  }
}

com__gmmapowell__blogs._init.nfargs = function() { return 0; }
com__gmmapowell__blogs.Home.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Home._C0.prototype._methods = function() {
  return {
    "nest": com__gmmapowell__blogs.Home._C0.prototype.nest
  };
};
com__gmmapowell__blogs.Index.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Index._C0.prototype._methods = function() {
  return {
    "ready": com__gmmapowell__blogs.Index._C0.prototype.ready
  };
};
com__gmmapowell__blogs.Home.prototype._eventHandlers = function() {
  return {};
};
com__gmmapowell__blogs.Index.prototype._eventHandlers = function() {
  return {};
};
com__gmmapowell__blogs._Application.prototype._routing = function() {
  return {
    title: 'Ignorance Can Be Strength',
    secure: false,
    cards: [
      { name: 'main', card: com__gmmapowell__blogs.Home },
      { name: 'index', card: com__gmmapowell__blogs.Index }
    ],
    enter: [
      { card: 'main', contract: 'Lifecycle', action: 'nest', args: [{ ref: 'index' }] }
    ],
    at: [
    ],
    exit: [
    ],
    routes: [
    ]
  };
};

export { com__gmmapowell__blogs };
