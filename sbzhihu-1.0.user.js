// ==UserScript==
// @name         再看知乎你就吃屎去吧
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  一进知乎就只显示提示，背景全白
// @match        *://*.zhihu.com/*
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';
    document.addEventListener('DOMContentLoaded', function() {
        document.head.innerHTML = ""; // 清空样式表和脚本
        document.documentElement.innerHTML = `
        <div style="text-align:center;margin-top:20%;">
            <h1 style="font-size:48px;">你是傻逼吧</h1>
            <p style="font-size:28px;">Are you sb?</p>
        </div>
    `;
        document.body.style.backgroundColor = "white"; // 背景纯白
    });
})();



