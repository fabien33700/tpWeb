
// Classe de base : Shape
function Shape(lineWidth, colour) {
	this.lineWidth = lineWidth;
	this.colour = colour;
}

// Classe Rectangle
function Rectangle(initX, initY, width, height, lineWidth, colour) {
	Shape.call(this, lineWidth, colour);
	this.initX = initX;
	this.initY = initY;
	this.width = width;
	this.height = height;
}
Rectangle.prototype = new Shape();

Rectangle.prototype.getInitX = function() { return this.initX; };
Rectangle.prototype.getInitY = function() { return this.initY; };
Rectangle.prototype.getWidth  = function() { return this.width; };
Rectangle.prototype.getHeight = function() { return this.height; };
Rectangle.prototype.setWidth  = function(w) { this.width = w; };
Rectangle.prototype.setHeight = function(h) { this.height = h; };

// Classe Line
function Line(x1, y1, x2, y2, lineWidth, colour) {
	Shape.call(this, lineWidth, colour);
	this.x1 = x1;
	this.y1 = y1;
	this.x2 = x2;
	this.y2 = y2;
}
Line.prototype = new Shape();

Line.prototype.getX1 = function() { return this.x1; };
Line.prototype.getY1 = function() { return this.y1; };
Line.prototype.getX2 = function() { return this.x2; };
Line.prototype.getY2 = function() { return this.y2; };
Line.prototype.setX2 = function(x) { this.x2 = x; };
Line.prototype.setY2 = function(y) { this.y2 = y; };

// Classe Drawing
function Drawing() {
	this.forms = new Array();
}

Drawing.prototype.getForms = function() { return this.forms; };

Drawing.prototype.addForm = function(form) { this.forms.push(form); };

Drawing.prototype.removeForm = function(form) {
	var idx = this.forms.indexOf(form);
	if (idx > -1) this.forms.splice(idx, 1);
};
