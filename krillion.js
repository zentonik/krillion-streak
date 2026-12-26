// ==UserScript==
// @name        Krillion streak
// @namespace   https://github.com/zentonik
// @match       https://krillion.io/*
// @grant       none
// @version     1.0
// @author      Zenton
// @description unlock streaks icons without having the streak
// ==/UserScript==

function tier(which) {
    var buttons = document.querySelectorAll('button[class*="CharacterControl-module__6oQ2ua__key"]');

    var button = null;
    if (typeof which === "number") {
        button = buttons[which];
    } else {
        for (var i = 0; i < buttons.length; i++) {
            var pic = buttons[i].querySelector("img");
            if (pic && pic.src.indexOf(which) !== -1) {
                button = buttons[i];
                break;
            }
        }
    }

    if (!button) {
    console.log("cant find tier" + which);
    return;
    }

var keys = Object.keys(button);
var reactKey = null;

for (var j = 0; j < keys.length; j++) {
    if (keys[j].indexOf("__reactProps$") === 0) {
        reactKey = keys[j];
        break;
    }
}

var props = button[reactKey];
if (props && props.onClick) {
    props.onClick({
        preventDefault: function() {},
        stopPropagation: function() {}
    });
}
}

window.tier = tier;