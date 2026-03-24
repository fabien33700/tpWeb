
// Fonctions paint ajoutées aux classes du modèle.

Shape.prototype.paint = function(ctx) {
	ctx.strokeStyle = this.colour;
	ctx.lineWidth = this.lineWidth;
};

Rectangle.prototype.paint = function(ctx) {
	Shape.prototype.paint.call(this, ctx);
	ctx.beginPath();
	ctx.rect(this.getInitX(), this.getInitY(), this.getWidth(), this.getHeight());
	ctx.stroke();
};

Line.prototype.paint = function(ctx) {
	Shape.prototype.paint.call(this, ctx);
	ctx.beginPath();
	ctx.moveTo(this.getX1(), this.getY1());
	ctx.lineTo(this.getX2(), this.getY2());
	ctx.stroke();
};

Drawing.prototype.paint = function(ctx, canvas) {
	ctx.fillStyle = '#F0F0F0';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	this.getForms().forEach(function(shape) {
		shape.paint(ctx);
	});
};
