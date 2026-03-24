
// La création d'un Dnd requière un canvas et un interacteur.
// L'interacteur viendra dans un second temps donc ne vous en souciez pas au départ.
function DnD(canvas, interactor) {
	this.initX = 0;
	this.initY = 0;
	this.finalX = 0;
	this.finalY = 0;
	this.pressed = false;

	this.onMouseDown = function(evt) {
		var pos = getMousePosition(canvas, evt);
		this.pressed = true;
		this.initX = pos.x;
		this.initY = pos.y;
		console.log("mousedown:", pos.x, pos.y);
		if (interactor) interactor.onInteractionStart(this);
	}.bind(this);

	this.onMouseMove = function(evt) {
		if (!this.pressed) return;
		var pos = getMousePosition(canvas, evt);
		this.finalX = pos.x;
		this.finalY = pos.y;
		console.log("mousemove:", pos.x, pos.y);
		if (interactor) interactor.onInteractionUpdate(this);
	}.bind(this);

	this.onMouseUp = function(evt) {
		if (!this.pressed) return;
		var pos = getMousePosition(canvas, evt);
		this.pressed = false;
		this.finalX = pos.x;
		this.finalY = pos.y;
		console.log("mouseup:", pos.x, pos.y);
		if (interactor) interactor.onInteractionEnd(this);
	}.bind(this);

	canvas.addEventListener('mousedown', this.onMouseDown, false);
	canvas.addEventListener('mousemove', this.onMouseMove, false);
	canvas.addEventListener('mouseup', this.onMouseUp, false);
};


// Place le point de l'événement evt relativement à la position du canvas.
function getMousePosition(canvas, evt) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top
  };
};
