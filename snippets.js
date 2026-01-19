var shortLinks = [];
document.querySelectorAll('a#video-title').forEach(link => {
    // Check agar link mein video ID hai
    if(link.href.includes('watch?v=')) {
        // ID extract karo
        let urlObj = new URL(link.href);
        let videoId = urlObj.searchParams.get("v");
        // Short link banao
        if(videoId) {
            shortLinks.push("https://youtu.be/" + videoId);
        }
    }
});
// Saare links copyable format mein print karo
console.log(shortLinks.join('\n'));
copy(shortLinks.join('\n')); // Ye line khud hi links copy kar degi
alert(shortLinks.length + " links copy ho chuke hain!");
