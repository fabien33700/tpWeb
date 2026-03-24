
var editingMode = { rect: 0, line: 1 };

function Pencil(ctx, drawing, canvas) {
	this.ctx = ctx;
	this.drawing = drawing;
	this.canvas = canvas;
	this.currEditingMode = editingMode.rect;
	this.currLineWidth = 5;
	this.currColour = '#000000';
	this.currentShape = null;

	// Liaison des widgets aux attributs du Pencil
	document.getElementById('butRect').addEventListener('change', function() {
		this.currEditingMode = editingMode.rect;
	}.bind(this));

	document.getElementById('butLine').addEventListener('change', function() {
		this.currEditingMode = editingMode.line;
	}.bind(this));

	document.getElementById('spinnerWidth').addEventListener('change', function(evt) {
		this.currLineWidth = parseInt(evt.target.value);
	}.bind(this));

	document.getElementById('colour').addEventListener('change', function(evt) {
		this.currColour = evt.target.value;
	}.bind(this));

	new DnD(canvas, this);
}

Pencil.prototype.onInteractionStart = function(dnd) {
	switch (this.currEditingMode) {
		case editingMode.rect:
			this.currentShape = new Rectangle(dnd.initX, dnd.initY, 0, 0, this.currLineWidth, this.currColour);
			break;
		case editingMode.line:
			this.currentShape = new Line(dnd.initX, dnd.initY, dnd.initX, dnd.initY, this.currLineWidth, this.currColour);
			break;
	}
	this.drawing.paint(this.ctx, this.canvas);
};

Pencil.prototype.onInteractionUpdate = function(dnd) {
	if (!this.currentShape) return;
	switch (this.currEditingMode) {
		case editingMode.rect:
			this.currentShape.setWidth(dnd.finalX - this.currentShape.getInitX());
			this.currentShape.setHeight(dnd.finalY - this.currentShape.getInitY());
			break;
		case editingMode.line:
			this.currentShape.setX2(dnd.finalX);
			this.currentShape.setY2(dnd.finalY);
			break;
	}
	// Redessiner le dessin existant puis la forme en cours
	this.drawing.paint(this.ctx, this.canvas);
	this.currentShape.paint(this.ctx);
};

Pencil.prototype.onInteractionEnd = function(dnd) {
	if (!this.currentShape) return;
	switch (this.currEditingMode) {
		case editingMode.rect:
			this.currentShape.setWidth(dnd.finalX - this.currentShape.getInitX());
			this.currentShape.setHeight(dnd.finalY - this.currentShape.getInitY());
			break;
		case editingMode.line:
			this.currentShape.setX2(dnd.finalX);
			this.currentShape.setY2(dnd.finalY);
			break;
	}
	this.drawing.addForm(this.currentShape);
	this.currentShape = null;
	this.drawing.paint(this.ctx, this.canvas);
};
