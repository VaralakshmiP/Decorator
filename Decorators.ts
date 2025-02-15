interface TextFormatter {
    formatText(string): string;
}

class PlainText implements TextFormatter {
    formatText(content): string {
        return content;
    }
}

class BoldText implements TextFormatter {
    public plainText: PlainText;
    constructor(plainText: PlainText) {
        this.plainText = plainText;
    }
    formatText(content): string {
        return this.plainText.formatText(`<b>${content}</b>`)
    }
}
class ItalicText implements TextFormatter {
    public plainText: PlainText;
    constructor(plainText: PlainText) {
        this.plainText = plainText;
    }
    formatText(content): string {
        return this.plainText.formatText(`<i>${content}</i>`)
    }
}
class UnderlineText implements TextFormatter {
    public plainText: PlainText;
    constructor(plainText: PlainText) {
        this.plainText = plainText;
    }
    formatText(content): string {
        return this.plainText.formatText(`<u>${content}</u>`)
    }
}

class StrikeText implements TextFormatter {
    public plainText: PlainText;
    constructor(plainText: PlainText) {
        this.plainText = plainText;
    }
    formatText(content): string {
        return this.plainText.formatText(`<s>${content}</s>`)
    }
}
const plainText = new PlainText();
console.log(plainText.formatText('This plain'));
const boldContent = new BoldText(plainText);
console.log(boldContent.formatText('This bold'));
const italiccontent = new ItalicText(plainText);
console.log(italiccontent.formatText('This italic'));

const underlineWithBold = new UnderlineText(new BoldText(plainText));
console.log(underlineWithBold.formatText('underline with bold'));

const strikeWithBoldItalic = new StrikeText(new BoldText(new ItalicText(plainText)))
console.log(strikeWithBoldItalic.formatText('Strike Bold Italic'))

