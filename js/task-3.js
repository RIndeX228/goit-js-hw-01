function getElementWidth(content, padding, border) {
    var contentWidth = parseFloat(content);
    var paddingWidth = parseFloat(padding);
    var borderWidth = parseFloat(border);

    return contentWidth + 2 * (paddingWidth + borderWidth);
}

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200
