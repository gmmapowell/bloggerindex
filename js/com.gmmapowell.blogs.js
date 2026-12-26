var com__gmmapowell__blogs = {};

import { IdempotentHandler } from "/js/ziwsh.js";
import { Application, Assign, AssignCons, AssignItem, Debug, ResponseWithMessages, Send, UpdateDisplay, ClickEvent, ScrollTo, ContractStore, Entity, Image, Link, FLBuiltin, False, True, MakeHash, HashPair, Tuple, TypeOf, FLCard, FLObject, FLError, Nil, Cons, Crobag, CroEntry, SlideWindow, CrobagWindow, CrobagChangeEvent, CrobagWindowEvent, Random, Interval, Instant, Calendar } from "/js/flasjs.js";
import { root__package, Ajax, AjaxHandler, AjaxHeader, AjaxMessage, AjaxOptions, CallMe, ContentAccess, ContentDelivery, Lifecycle, Navigation, Repeater, cross, cross1, fillRect, fillTargetCenter, head, last, map, minAspect, promoteBox, recurse, safeHead, safeTail, sing, sizeText, tail, transpose, trim2, trimEnd } from "/js/root.package.js";

com__gmmapowell__blogs.PostDisplayer = function(_cxt) {
  return ;
}
com__gmmapowell__blogs.PostDisplayer._nf_showPost = 1;

com__gmmapowell__blogs.PostDisplayer.prototype.name = function() {
  return 'com.gmmapowell.blogs.PostDisplayer';
}

com__gmmapowell__blogs.PostDisplayer.prototype.name.nfargs = function() { return -1; }

com__gmmapowell__blogs.PostDisplayer.prototype._methods = function() {
  const _v1 = ['showPost'];
  return _v1;
}

com__gmmapowell__blogs.PostDisplayer.prototype._methods.nfargs = function() { return -1; }

com__gmmapowell__blogs.PostDisplayer.prototype.showPost = function(_cxt, _0, _ih) {
  return null;
}

com__gmmapowell__blogs.PostDisplayer.prototype.showPost.nfargs = function() { return 1; }

com__gmmapowell__blogs.RequestHandler = function(_cxt) {
  return ;
}
com__gmmapowell__blogs.RequestHandler._nf_requestPost = 1;
com__gmmapowell__blogs.RequestHandler._nf_showCard = 1;

com__gmmapowell__blogs.RequestHandler.prototype.name = function() {
  return 'com.gmmapowell.blogs.RequestHandler';
}

com__gmmapowell__blogs.RequestHandler.prototype.name.nfargs = function() { return -1; }

com__gmmapowell__blogs.RequestHandler.prototype._methods = function() {
  const _v1 = ['requestPost','showCard'];
  return _v1;
}

com__gmmapowell__blogs.RequestHandler.prototype._methods.nfargs = function() { return -1; }

com__gmmapowell__blogs.RequestHandler.prototype.requestPost = function(_cxt, _0, _ih) {
  return null;
}

com__gmmapowell__blogs.RequestHandler.prototype.requestPost.nfargs = function() { return 1; }

com__gmmapowell__blogs.RequestHandler.prototype.showCard = function(_cxt, _0, _ih) {
  return null;
}

com__gmmapowell__blogs.RequestHandler.prototype.showCard.nfargs = function() { return 1; }

com__gmmapowell__blogs.Post = function(_cxt) {
  this.state = _cxt.fields();
  this.state.set('_type', 'com.gmmapowell.blogs.Post');
  return ;
}


com__gmmapowell__blogs.Post._typename = 'com.gmmapowell.blogs.Post'

com__gmmapowell__blogs.Post.prototype._areYouA = function(_cxt, ty) {
  if (_cxt.isTruthy(ty == 'com.gmmapowell.blogs.Post')) {
    return true;
  } else 
    return false;
}

com__gmmapowell__blogs.Post.prototype._areYouA.nfargs = function() { return 1; }

com__gmmapowell__blogs.Post.eval = function(_cxt, title, path) {
  const _v1 = new com__gmmapowell__blogs.Post(_cxt);
  _v1.state.set('title', title);
  _v1.state.set('path', path);
  return _v1;
}

com__gmmapowell__blogs.Post.eval.nfargs = function() { return 2; }

com__gmmapowell__blogs.Project = function(_cxt) {
  this.state = _cxt.fields();
  this.state.set('_type', 'com.gmmapowell.blogs.Project');
  return ;
}


com__gmmapowell__blogs.Project._typename = 'com.gmmapowell.blogs.Project'

com__gmmapowell__blogs.Project.prototype._areYouA = function(_cxt, ty) {
  if (_cxt.isTruthy(ty == 'com.gmmapowell.blogs.Project')) {
    return true;
  } else 
    return false;
}

com__gmmapowell__blogs.Project.prototype._areYouA.nfargs = function() { return 1; }

com__gmmapowell__blogs.Project.eval = function(_cxt, name, posts) {
  const _v1 = new com__gmmapowell__blogs.Project(_cxt);
  _v1.state.set('name', name);
  _v1.state.set('posts', posts);
  const _v2 = False.eval(_cxt);
  _v1.state.set('expanded', _v2);
  return _v1;
}

com__gmmapowell__blogs.Project.eval.nfargs = function() { return 2; }

com__gmmapowell__blogs.Home = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/home', 'com.gmmapowell.blogs.Home');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/home';
  this.state = _cxt.fields();
  this.state.set('showCard', 'index');
  this._contracts.record(_cxt, 'com.gmmapowell.blogs.RequestHandler', new com__gmmapowell__blogs.Home._S0(_cxt, this));
  this._contracts.require(_cxt, '_RequestHandler', 'com.gmmapowell.blogs.RequestHandler');
  this._contracts.record(_cxt, 'Lifecycle', new com__gmmapowell__blogs.Home._C1(_cxt, this));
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
  const _v1 = _cxt.makeStatic('FLBuiltin','concatMany');
  const _v2 = _cxt.array('index-pane', this.state.get('showCard'));
  const _v3 = _cxt.closure(_v1, _v2);
  this._updateStyle(_cxt, _renderTree, 'cards/home', 'punnet', 'idx', 1, null, _v3);
  this._updatePunnet(_cxt, _renderTree, 'pane-area', this.state.get('pane'), this._updatePunnet2);
  const _v4 = _cxt.makeStatic('FLBuiltin','concatMany');
  const _v5 = _cxt.array('rh-column', this.state.get('showCard'));
  const _v6 = _cxt.closure(_v4, _v5);
  this._updateStyle(_cxt, _renderTree, 'cards/home', 'style', 'column', 0, null, _v6);
  this._updateStyle(_cxt, _renderTree, 'cards/home', 'style', 'menu-2', 0, null, 'menu-button');
  this._updateStyle(_cxt, _renderTree, 'cards/home', null, null, null, null, 'flas-screensize home-panel');
  return ;
}

com__gmmapowell__blogs.Home.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Home.prototype._updatePunnet1 = function(_cxt, _renderTree, parent, currNode, e) {
  return ;
}

com__gmmapowell__blogs.Home.prototype._updatePunnet1.nfargs = function() { return 4; }

com__gmmapowell__blogs.Home.prototype._updatePunnet2 = function(_cxt, _renderTree, parent, currNode, e) {
  return ;
}

com__gmmapowell__blogs.Home.prototype._updatePunnet2.nfargs = function() { return 4; }

com__gmmapowell__blogs.Home.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Home.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Home._S0 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Home._C1 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Index = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/index', 'com.gmmapowell.blogs.Index');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/index';
  this.state = _cxt.fields();
  const _v1 = True.eval(_cxt);
  this.state.set('needData', _v1);
  this._contracts.require(_cxt, 'ajax', 'Ajax');
  this._contracts.require(_cxt, 'rh', 'com.gmmapowell.blogs.RequestHandler');
  this._contracts.record(_cxt, 'Lifecycle', new com__gmmapowell__blogs.Index._C2(_cxt, this));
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
  this._updateStyle(_cxt, _renderTree, 'cards/index', 'style', 'menu-1', 0, null, 'menu-button');
  this._updateStyle(_cxt, _renderTree, 'cards/index', null, null, null, null, 'flas-screensize');
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype._updateContainer1 = function(_cxt, _renderTree, parent, currNode, e) {
  const _v1 = _cxt.array();
  this._addItem(_cxt, _renderTree, parent, currNode, document.getElementById('items/project'), this._updateTemplate1, e, _v1);
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateContainer1.nfargs = function() { return 4; }

com__gmmapowell__blogs.Index.prototype._updateTemplate1 = function(_cxt, _renderTree, e, _tc) {
  const _v1 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_name,e,0);
  this._updateContent(_cxt, _renderTree, 'items/project', 'title', 1, e, _v1, null);
  this._updateStyle(_cxt, _renderTree, 'items/project', 'content', 'title', 1, e, 'title');
  const _v2 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_posts,e,0);
  this._updateContainer(_cxt, _renderTree, 'posts', _v2, this._updateContainer2);
  const _v3 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_expanded,e,0);
  const _v4 = FLBuiltin.not;
  const _v5 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_expanded,e,0);
  const _v6 = _cxt.closure(_v4, _v5);
  this._updateStyle(_cxt, _renderTree, 'items/project', null, null, null, e, 'entry', _v3, 'open', _v6, 'closed');
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateTemplate1.nfargs = function() { return 3; }

com__gmmapowell__blogs.Index.prototype._updateContainer2 = function(_cxt, _renderTree, parent, currNode, e) {
  const _v1 = _cxt.array();
  this._addItem(_cxt, _renderTree, parent, currNode, document.getElementById('items/post'), this._updateTemplate2, e, _v1);
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateContainer2.nfargs = function() { return 4; }

com__gmmapowell__blogs.Index.prototype._updateTemplate2 = function(_cxt, _renderTree, p, _tc) {
  this._updateContent(_cxt, _renderTree, 'items/post', 'title', 1, p, p.state.get('title'), "title");
  this._updateStyle(_cxt, _renderTree, 'items/post', 'content', 'title', 1, p, null);
  this._updateStyle(_cxt, _renderTree, 'items/post', null, null, null, p, 'post');
  return ;
}

com__gmmapowell__blogs.Index.prototype._updateTemplate2.nfargs = function() { return 3; }

com__gmmapowell__blogs.Index.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Index.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Index._C2 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Pane = function(_cxt) {
  FLCard.call(this, _cxt, 'cards/pane', 'com.gmmapowell.blogs.Pane');
  this._contracts = new ContractStore(_cxt);
  this._template = 'cards/pane';
  this.state = _cxt.fields();
  this._contracts.require(_cxt, 'ajax', 'Ajax');
  this._contracts.record(_cxt, 'com.gmmapowell.blogs.PostDisplayer', new com__gmmapowell__blogs.Pane._C1(_cxt, this));
  return ;
}
com__gmmapowell__blogs.Pane.prototype = new FLCard();
com__gmmapowell__blogs.Pane.prototype.constructor = com__gmmapowell__blogs.Pane;

com__gmmapowell__blogs.Pane.prototype.name = function(_cxt) {
  return 'com.gmmapowell.blogs.Pane';
}

com__gmmapowell__blogs.Pane.prototype.name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Pane._contract = function(_cxt, _ctr) {
}

com__gmmapowell__blogs.Pane._contract.nfargs = function() { return 1; }

com__gmmapowell__blogs.Pane.prototype._updateDisplay = function(_cxt, _renderTree) {
  this._updateContent(_cxt, _renderTree, 'cards/pane', 'post-title', 1, null, this.state.get('title'), "title");
  this._updateContent(_cxt, _renderTree, 'cards/pane', 'post-content', 1, null, this.state.get('content'), "content");
  return ;
}

com__gmmapowell__blogs.Pane.prototype._updateDisplay.nfargs = function() { return 1; }

com__gmmapowell__blogs.Pane.prototype._destroy = function(_cxt) {
  this._close(_cxt);
  return ;
}

com__gmmapowell__blogs.Pane.prototype._destroy.nfargs = function() { return 0; }

com__gmmapowell__blogs.Pane._C1 = function(_cxt, _incard) {
  this._card = _incard;
  return ;
}

com__gmmapowell__blogs.Index.UpdateList = function(_cxt, _incard) {
  AjaxHandler.call(this, _cxt);
  this.state = _cxt.fields();
  this._card = _incard;
  return ;
}
com__gmmapowell__blogs.Index.UpdateList.prototype = new AjaxHandler();
com__gmmapowell__blogs.Index.UpdateList.prototype.constructor = com__gmmapowell__blogs.Index.UpdateList;

com__gmmapowell__blogs.Index.UpdateList.eval = function(_cxt, _incard) {
  const _v1 = new com__gmmapowell__blogs.Index.UpdateList(_cxt, _incard);
  _v1.state.set('_type', 'com.gmmapowell.blogs.Index.UpdateList');
  return _v1;
}

com__gmmapowell__blogs.Index.UpdateList.eval.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.UpdateList.prototype._clz = function() {
  return 'AjaxHandler';
}

com__gmmapowell__blogs.Index.UpdateList.prototype._clz.nfargs = function() { return -1; }

com__gmmapowell__blogs.Index.UpdateList.prototype._card = function() {
  return this._card;
}

com__gmmapowell__blogs.Index.UpdateList.prototype._card.nfargs = function() { return -1; }

com__gmmapowell__blogs.Pane.UpdateContent = function(_cxt, _incard) {
  AjaxHandler.call(this, _cxt);
  this.state = _cxt.fields();
  this._card = _incard;
  return ;
}
com__gmmapowell__blogs.Pane.UpdateContent.prototype = new AjaxHandler();
com__gmmapowell__blogs.Pane.UpdateContent.prototype.constructor = com__gmmapowell__blogs.Pane.UpdateContent;

com__gmmapowell__blogs.Pane.UpdateContent.eval = function(_cxt, _incard) {
  const _v1 = new com__gmmapowell__blogs.Pane.UpdateContent(_cxt, _incard);
  _v1.state.set('_type', 'com.gmmapowell.blogs.Pane.UpdateContent');
  return _v1;
}

com__gmmapowell__blogs.Pane.UpdateContent.eval.nfargs = function() { return 1; }

com__gmmapowell__blogs.Pane.UpdateContent.prototype._clz = function() {
  return 'AjaxHandler';
}

com__gmmapowell__blogs.Pane.UpdateContent.prototype._clz.nfargs = function() { return -1; }

com__gmmapowell__blogs.Pane.UpdateContent.prototype._card = function() {
  return this._card;
}

com__gmmapowell__blogs.Pane.UpdateContent.prototype._card.nfargs = function() { return -1; }

com__gmmapowell__blogs._Application = function(_cxt, div, baseUri) {
  Application.call(this, _cxt, div, baseUri);
  this.title = null;
  return ;
}
com__gmmapowell__blogs._Application.prototype = new Application();
com__gmmapowell__blogs._Application.prototype.constructor = com__gmmapowell__blogs._Application;

com__gmmapowell__blogs.Post.prototype._field_path = function(_cxt) {
  return this.state.get('path');
}

com__gmmapowell__blogs.Post.prototype._field_path.nfargs = function() { return 0; }

com__gmmapowell__blogs.Post.prototype._field_title = function(_cxt) {
  return this.state.get('title');
}

com__gmmapowell__blogs.Post.prototype._field_title.nfargs = function() { return 0; }

com__gmmapowell__blogs.Project.prototype._field_expanded = function(_cxt) {
  return this.state.get('expanded');
}

com__gmmapowell__blogs.Project.prototype._field_expanded.nfargs = function() { return 0; }

com__gmmapowell__blogs.Project.prototype._field_name = function(_cxt) {
  return this.state.get('name');
}

com__gmmapowell__blogs.Project.prototype._field_name.nfargs = function() { return 0; }

com__gmmapowell__blogs.Project.prototype._field_posts = function(_cxt) {
  return this.state.get('posts');
}

com__gmmapowell__blogs.Project.prototype._field_posts.nfargs = function() { return 0; }

com__gmmapowell__blogs.Home._C1.prototype.nest = function(_cxt, _0, _1) {
  const c = _0;
  const _v1 = _cxt.isA(c, 'com.gmmapowell.blogs.Index');
  if (_cxt.isTruthy(_v1)) {
    const _v2 = Assign.eval(_cxt, this._card, 'index', c);
    const _v3 = _cxt.array(_v2);
    return _v3;
  } else {
    const _v4 = _cxt.isA(c, 'com.gmmapowell.blogs.Pane');
    if (_cxt.isTruthy(_v4)) {
      const _v5 = Assign.eval(_cxt, this._card, 'pane', c);
      const _v6 = _cxt.array(_v5);
      return _v6;
    } else {
      const _v7 = _cxt.array();
      return _v7;
    }
  }
}

com__gmmapowell__blogs.Home._C1.prototype.nest.nfargs = function() { return 2; }

com__gmmapowell__blogs.Home._S0.prototype.requestPost = function(_cxt, _0, _1) {
  const post = _0;
  const _v1 = _cxt.mksend('showPost',_cxt.findContractOnCard(this._card.state.get('pane'), 'com.gmmapowell.blogs.PostDisplayer'),1,null,null);
  const _v2 = _cxt.closure(_v1, post);
  const _v3 = _cxt.array(_v2);
  return _v3;
}

com__gmmapowell__blogs.Home._S0.prototype.requestPost.nfargs = function() { return 2; }

com__gmmapowell__blogs.Home._S0.prototype.showCard = function(_cxt, _0, _1) {
  const name = _0;
  const _v1 = Assign.eval(_cxt, this._card, 'showCard', name);
  const _v2 = _cxt.array(_v1);
  return _v2;
}

com__gmmapowell__blogs.Home._S0.prototype.showCard.nfargs = function() { return 2; }

com__gmmapowell__blogs.Home.prototype.toggleCard = function(_cxt, _0) {
  _0 = _cxt.head(_0);
  if (_cxt.isA(_0, 'ClickEvent')) {
    const ev = _0;
    const _v1 = FLBuiltin.isEqual;
    const _v2 = _cxt.closure(_v1, this.state.get('showCard'), 'index');
    if (_cxt.isTruthy(_v2)) {
      const _v3 = Assign.eval(_cxt, this, 'showCard', 'pane');
      const _v4 = _cxt.array(_v3);
      return _v4;
    } else {
      const _v5 = Assign.eval(_cxt, this, 'showCard', 'index');
      const _v6 = _cxt.array(_v5);
      return _v6;
    }
  } else if (_cxt.isA(_0, 'Error')) {
    return _0;
  } else 
    return FLError.eval(_cxt, 'toggleCard: no matching case');
}

com__gmmapowell__blogs.Home.prototype.toggleCard.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.UpdateList.prototype.message = function(_cxt, _0, _1) {
  const m = _0;
  if (_cxt.isTruthy(this._card.state.get('needData'))) {
    const _v1 = False.eval(_cxt);
    const _v2 = Assign.eval(_cxt, this._card, 'needData', _v1);
    const _v3 = map;
    const _v4 = com__gmmapowell__blogs.Index.UpdateList.prototype.message.makeTitle;
    const _v5 = _cxt.ocurry(1, _v4, this);
    const _v6 = com__gmmapowell__blogs.Index.UpdateList.prototype.message.data;
    const _v7 = _cxt.oclosure(_v6, this, m);
    const _v8 = _cxt.closure(_v3, _v5, _v7);
    const _v9 = Assign.eval(_cxt, this._card, 'indexen', _v8);
    const _v10 = _cxt.array(_v2, _v9);
    return _v10;
  } else {
    const _v11 = _cxt.array();
    return _v11;
  }
}

com__gmmapowell__blogs.Index.UpdateList.prototype.message.nfargs = function() { return 2; }

com__gmmapowell__blogs.Index._C2.prototype.ready = function(_cxt, _0) {
  const _v1 = com__gmmapowell__blogs.Index.UpdateList.eval(_cxt, this._card);
  const _v2 = _cxt.mksend('subscribe',this._card._contracts.required(_cxt, 'ajax'),2,_v1,null);
  const _v3 = FLBuiltin.parseUri;
  const _v4 = _cxt.closure(_v3, '/index.json');
  const _v5 = AjaxOptions.eval(_cxt);
  const _v6 = _cxt.closure(_v2, _v4, _v5);
  const _v7 = _cxt.array(_v6);
  return _v7;
}

com__gmmapowell__blogs.Index._C2.prototype.ready.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype.openClose = function(_cxt, _0) {
  _0 = _cxt.head(_0);
  if (_cxt.isA(_0, 'ClickEvent')) {
    const e = _0;
    const _v1 = FLBuiltin.concat;
    const _v2 = com__gmmapowell__blogs.Index.prototype.openClose.prj;
    const _v3 = _cxt.oclosure(_v2, this, e);
    const _v4 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_name,_v3,0);
    const _v5 = _cxt.closure(_v1, 'project ', _v4);
    const _v6 = Debug.eval(_cxt, _v5);
    const _v7 = _cxt.oclosure(_v2, this, e);
    const _v8 = FLBuiltin.not;
    const _v9 = _cxt.oclosure(_v2, this, e);
    const _v10 = _cxt.mkacor(com__gmmapowell__blogs.Project.prototype._field_expanded,_v9,0);
    const _v11 = _cxt.closure(_v8, _v10);
    const _v12 = Assign.eval(_cxt, _v7, 'expanded', _v11);
    const _v13 = _cxt.array(_v6, _v12);
    return _v13;
  } else if (_cxt.isA(_0, 'Error')) {
    return _0;
  } else 
    return FLError.eval(_cxt, 'openClose: no matching case');
}

com__gmmapowell__blogs.Index.prototype.openClose.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype.selectPost = function(_cxt, _0) {
  _0 = _cxt.head(_0);
  if (_cxt.isA(_0, 'ClickEvent')) {
    const e = _0;
    const _v1 = FLBuiltin.concat;
    const _v2 = com__gmmapowell__blogs.Index.prototype.selectPost.post;
    const _v3 = _cxt.oclosure(_v2, this, e);
    const _v4 = _cxt.mkacor(com__gmmapowell__blogs.Post.prototype._field_path,_v3,0);
    const _v5 = _cxt.closure(_v1, 'post ', _v4);
    const _v6 = Debug.eval(_cxt, _v5);
    const _v7 = _cxt.mksend('requestPost',this._contracts.required(_cxt, 'rh'),1,null,null);
    const _v8 = _cxt.oclosure(_v2, this, e);
    const _v9 = _cxt.closure(_v7, _v8);
    const _v10 = _cxt.mksend('showCard',this._contracts.required(_cxt, 'rh'),1,null,null);
    const _v11 = _cxt.closure(_v10, 'pane');
    const _v12 = _cxt.array(_v6, _v9, _v11);
    return _v12;
  } else if (_cxt.isA(_0, 'Error')) {
    return _0;
  } else 
    return FLError.eval(_cxt, 'selectPost: no matching case');
}

com__gmmapowell__blogs.Index.prototype.selectPost.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.prototype.toggleCard = function(_cxt, _0) {
  _0 = _cxt.head(_0);
  if (_cxt.isA(_0, 'ClickEvent')) {
    const ev = _0;
    const _v1 = _cxt.mksend('showCard',this._contracts.required(_cxt, 'rh'),1,null,null);
    const _v2 = _cxt.closure(_v1, 'pane');
    const _v3 = _cxt.array(_v2);
    return _v3;
  } else if (_cxt.isA(_0, 'Error')) {
    return _0;
  } else 
    return FLError.eval(_cxt, 'toggleCard: no matching case');
}

com__gmmapowell__blogs.Index.prototype.toggleCard.nfargs = function() { return 1; }

com__gmmapowell__blogs.Pane.UpdateContent.prototype.message = function(_cxt, _0, _1) {
  const m = _0;
  const _v1 = _cxt.makeStatic('Html','_ctor_from');
  const _v2 = _cxt.closure(_v1, this._card, m);
  const _v3 = Assign.eval(_cxt, this._card, 'content', _v2);
  const _v4 = _cxt.array(_v3);
  return _v4;
}

com__gmmapowell__blogs.Pane.UpdateContent.prototype.message.nfargs = function() { return 2; }

com__gmmapowell__blogs.Pane._C1.prototype.showPost = function(_cxt, _0, _1) {
  const post = _0;
  const _v1 = _cxt.mkacor(com__gmmapowell__blogs.Post.prototype._field_title,post,0);
  const _v2 = Assign.eval(_cxt, this._card, 'title', _v1);
  const _v3 = _cxt.mkacor(com__gmmapowell__blogs.Post.prototype._field_title,post,0);
  const _v4 = Debug.eval(_cxt, _v3);
  const _v5 = _cxt.mkacor(com__gmmapowell__blogs.Post.prototype._field_path,post,0);
  const _v6 = Debug.eval(_cxt, _v5);
  const _v7 = com__gmmapowell__blogs.Pane.UpdateContent.eval(_cxt, this._card);
  const _v8 = _cxt.mksend('subscribe',this._card._contracts.required(_cxt, 'ajax'),2,_v7,'contentCallback');
  const _v9 = FLBuiltin.parseUri;
  const _v10 = FLBuiltin.concat;
  const _v11 = _cxt.mkacor(com__gmmapowell__blogs.Post.prototype._field_path,post,0);
  const _v12 = _cxt.closure(_v10, _v11, '/content');
  const _v13 = _cxt.closure(_v10, 'projects/', _v12);
  const _v14 = _cxt.closure(_v9, _v13);
  const _v15 = AjaxOptions.eval(_cxt);
  const _v16 = _cxt.closure(_v8, _v14, _v15);
  const _v17 = _cxt.array(_v2, _v4, _v6, _v16);
  return _v17;
}

com__gmmapowell__blogs.Pane._C1.prototype.showPost.nfargs = function() { return 2; }

if (typeof(com__gmmapowell__blogs.Index.UpdateList.prototype.message) === 'undefined') com__gmmapowell__blogs.Index.UpdateList.prototype.message = {};

com__gmmapowell__blogs.Index.UpdateList.prototype.message.data = function(_cxt, _0) {
  const m = _0;
  const _v1 = FLBuiltin.parseJson;
  const _v2 = _cxt.mkacor(AjaxMessage.prototype._field_body,m,0);
  const _v3 = _cxt.closure(_v1, _v2);
  return _v3;
}

com__gmmapowell__blogs.Index.UpdateList.prototype.message.data.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.UpdateList.prototype.message.makePost = function(_cxt, _0) {
  const h = _0;
  const _v1 = FLBuiltin.assoc;
  const _v2 = _cxt.closure(_v1, h, 'title');
  const _v3 = _cxt.closure(_v1, h, 'path');
  const _v4 = com__gmmapowell__blogs.Post.eval(_cxt, _v2, _v3);
  return _v4;
}

com__gmmapowell__blogs.Index.UpdateList.prototype.message.makePost.nfargs = function() { return 1; }

com__gmmapowell__blogs.Index.UpdateList.prototype.message.makeTitle = function(_cxt, _0) {
  const h = _0;
  const _v1 = FLBuiltin.assoc;
  const _v2 = _cxt.closure(_v1, h, 'name');
  const _v3 = map;
  const _v4 = com__gmmapowell__blogs.Index.UpdateList.prototype.message.makePost;
  const _v5 = _cxt.ocurry(1, _v4, this);
  const _v6 = _cxt.closure(_v1, h, 'posts');
  const _v7 = _cxt.closure(_v3, _v5, _v6);
  const _v8 = com__gmmapowell__blogs.Project.eval(_cxt, _v2, _v7);
  return _v8;
}

com__gmmapowell__blogs.Index.UpdateList.prototype.message.makeTitle.nfargs = function() { return 1; }

if (typeof(com__gmmapowell__blogs.Index.prototype.openClose) === 'undefined') com__gmmapowell__blogs.Index.prototype.openClose = {};

com__gmmapowell__blogs.Index.prototype.openClose.prj = function(_cxt, _0) {
  const e = _0;
  const _v1 = _cxt.mkacor(ClickEvent.prototype._field_source,e,0);
  return _v1;
}

com__gmmapowell__blogs.Index.prototype.openClose.prj.nfargs = function() { return 1; }

if (typeof(com__gmmapowell__blogs.Index.prototype.selectPost) === 'undefined') com__gmmapowell__blogs.Index.prototype.selectPost = {};

com__gmmapowell__blogs.Index.prototype.selectPost.post = function(_cxt, _0) {
  const e = _0;
  const _v1 = _cxt.mkacor(ClickEvent.prototype._field_source,e,0);
  return _v1;
}

com__gmmapowell__blogs.Index.prototype.selectPost.post.nfargs = function() { return 1; }

com__gmmapowell__blogs._init = function(_cxt) {
  const _v1 = _cxt.registerCard('com.gmmapowell.blogs.Home', com__gmmapowell__blogs.Home);
  const _v2 = _cxt.registerCard('com.gmmapowell.blogs.Index', com__gmmapowell__blogs.Index);
  const _v3 = _cxt.registerCard('com.gmmapowell.blogs.Pane', com__gmmapowell__blogs.Pane);
  const _v4 = new com__gmmapowell__blogs.PostDisplayer(_cxt);
  const _v5 = _cxt.registerContract('com.gmmapowell.blogs.PostDisplayer', _v4);
  const _v6 = new com__gmmapowell__blogs.RequestHandler(_cxt);
  const _v7 = _cxt.registerContract('com.gmmapowell.blogs.RequestHandler', _v6);
  const _v8 = _cxt.registerStruct('com.gmmapowell.blogs.Index.UpdateList', com__gmmapowell__blogs.Index.UpdateList);
  const _v9 = _cxt.registerStruct('com.gmmapowell.blogs.Pane.UpdateContent', com__gmmapowell__blogs.Pane.UpdateContent);
  const _v10 = _cxt.registerStruct('com.gmmapowell.blogs.Post', com__gmmapowell__blogs.Post);
  const _v11 = _cxt.registerStruct('com.gmmapowell.blogs.Project', com__gmmapowell__blogs.Project);
  if (_cxt.isTruthy(com__gmmapowell__blogs._builtin_init)) {
    com__gmmapowell__blogs._builtin_init(_cxt);
  }
}

com__gmmapowell__blogs._init.nfargs = function() { return 0; }
com__gmmapowell__blogs.Home.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Home._S0.prototype._methods = function() {
  return {
    "requestPost": com__gmmapowell__blogs.Home._S0.prototype.requestPost,
    "showCard": com__gmmapowell__blogs.Home._S0.prototype.showCard
  };
};
com__gmmapowell__blogs.Home._C1.prototype._methods = function() {
  return {
    "nest": com__gmmapowell__blogs.Home._C1.prototype.nest
  };
};
com__gmmapowell__blogs.Index.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Index._C2.prototype._methods = function() {
  return {
    "ready": com__gmmapowell__blogs.Index._C2.prototype.ready
  };
};
com__gmmapowell__blogs.Pane.prototype._methods = function() {
  return {
  };
};
com__gmmapowell__blogs.Pane._C1.prototype._methods = function() {
  return {
    "showPost": com__gmmapowell__blogs.Pane._C1.prototype.showPost
  };
};
com__gmmapowell__blogs.Index.UpdateList.prototype._methods = function() {
  return {
    "message": com__gmmapowell__blogs.Index.UpdateList.prototype.message
  };
};
com__gmmapowell__blogs.Pane.UpdateContent.prototype._methods = function() {
  return {
    "message": com__gmmapowell__blogs.Pane.UpdateContent.prototype.message
  };
};
com__gmmapowell__blogs.Home.prototype._eventHandlers = function() {
  return {
    'cards/home' : [
      { type: 'style', slot: 'menu-2', option: 0, event: ClickEvent, handler: com__gmmapowell__blogs.Home.prototype.toggleCard }
    ]
  };
};
com__gmmapowell__blogs.Index.prototype._eventHandlers = function() {
  return {
    'cards/index' : [
      { type: 'style', slot: 'menu-1', option: 0, event: ClickEvent, handler: com__gmmapowell__blogs.Index.prototype.toggleCard }
    ]
    ,
    'items/project' : [
      { type: 'content', slot: 'title', option: 1, event: ClickEvent, handler: com__gmmapowell__blogs.Index.prototype.openClose }
    ]
    ,
    'items/post' : [
      { type: 'content', slot: 'title', option: 1, event: ClickEvent, handler: com__gmmapowell__blogs.Index.prototype.selectPost }
    ]
  };
};
com__gmmapowell__blogs.Pane.prototype._eventHandlers = function() {
  return {};
};
com__gmmapowell__blogs._Application.prototype._routing = function() {
  return {
    title: 'Ignorance Can Be Strength',
    secure: false,
    cards: [
      { name: 'main', card: com__gmmapowell__blogs.Home },
      { name: 'index', card: com__gmmapowell__blogs.Index },
      { name: 'pane', card: com__gmmapowell__blogs.Pane }
    ],
    enter: [
      { card: 'main', contract: 'Lifecycle', action: 'nest', args: [{ ref: 'index' }] },
      { card: 'main', contract: 'Lifecycle', action: 'nest', args: [{ ref: 'pane' }] }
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
