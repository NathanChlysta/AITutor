console.log("nav.js is loaded");
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM is ready");
    fetch('nav.html')
        .then((res) => {
            if (!res.ok) throw new Error(`Failed to fetch nav.html: ${res.statusText}`);
            return res.text();
        })
        .then((text) => {
            let oldelem = document.querySelector("script#replace_with_navbar");
            if (oldelem) {
                let newelem = document.createElement("div");
                newelem.innerHTML = text;
                oldelem.parentNode.replaceChild(newelem, oldelem);
            } else {
                console.error("Placeholder script tag not found.");
            }
        })
        .catch((err) => console.error(err));
});
