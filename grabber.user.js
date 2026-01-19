// ==UserScript==
// @name         YouTube Short Link Extractor
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  Extracts and copies short youtu.be links from a playlist
// @author       You
// @match        https://www.youtube.com/playlist*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Button banana
    const btn = document.createElement('button');
    btn.innerHTML = 'Get Short Links';
    btn.style = 'position:fixed;top:100px;right:20px;z-index:9999;padding:10px;background:#ff0000;color:#fff;border:none;border-radius:5px;cursor:pointer;font-weight:bold;';
    document.body.appendChild(btn);

    btn.onclick = () => {
        let shortLinks = [];
        document.querySelectorAll('a#video-title').forEach(link => {
            if(link.href.includes('watch?v=')) {
                let urlObj = new URL(link.href);
                let videoId = urlObj.searchParams.get("v");
                if(videoId) {
                    shortLinks.push("https://youtu.be/" + videoId);
                }
            }
        });

        if (shortLinks.length > 0) {
            const finalLinks = shortLinks.join('\n');
            navigator.clipboard.writeText(finalLinks).then(() => {
                alert(shortLinks.length + ' Short links copied to clipboard!');
                console.log(finalLinks);
            });
        } else {
            alert('Koi links nahi mile!');
        }
    };
})();
