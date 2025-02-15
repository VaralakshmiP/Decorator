var PlainText = /** @class */ (function () {
    function PlainText() {
    }
    PlainText.prototype.formatText = function (content) {
        return content;
    };
    return PlainText;
}());
var BoldText = /** @class */ (function () {
    function BoldText(plainText) {
        this.plainText = plainText;
    }
    BoldText.prototype.formatText = function (content) {
        return this.plainText.formatText("<b>".concat(content, "</b>"));
    };
    return BoldText;
}());
var ItalicText = /** @class */ (function () {
    function ItalicText(plainText) {
        this.plainText = plainText;
    }
    ItalicText.prototype.formatText = function (content) {
        return this.plainText.formatText("<i>".concat(content, "</i>"));
    };
    return ItalicText;
}());
var UnderlineText = /** @class */ (function () {
    function UnderlineText(plainText) {
        this.plainText = plainText;
    }
    UnderlineText.prototype.formatText = function (content) {
        return this.plainText.formatText("<u>".concat(content, "</u>"));
    };
    return UnderlineText;
}());
var StrikeText = /** @class */ (function () {
    function StrikeText(plainText) {
        this.plainText = plainText;
    }
    StrikeText.prototype.formatText = function (content) {
        return this.plainText.formatText("<s>".concat(content, "</s>"));
    };
    return StrikeText;
}());
var plainText = new PlainText();
console.log(plainText.formatText('This plain'));
var boldContent = new BoldText(plainText);
console.log(boldContent.formatText('This bold'));
var italiccontent = new ItalicText(plainText);
console.log(italiccontent.formatText('This italic'));
var underlineWithBold = new UnderlineText(new BoldText(plainText));
console.log(underlineWithBold.formatText('underline with bold'));
var strikeWithBoldItalic = new StrikeText(new BoldText(new ItalicText(plainText)));
console.log(strikeWithBoldItalic.formatText('Strike Bold Italic'));
