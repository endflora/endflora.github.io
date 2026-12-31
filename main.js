class Sidebar extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
            <div class="profile" onclick="location.href='/index.html'">
                <img src="/res/pfp.png" class="pfp">
                <div class="namething">
                    <h3 class="username">endflora</h3>
                    <h4 class="pronouns">she/her</h4>
                </div>
            </div>

            <div class="links">
                <a href="https://github.com/endflora">Github</a>
                <a href="https://discord.com/users/901891586814779445">Discord</a>
                <a href="https://fluxer.com/users/1509961067415994368">Fluxer</a>
            </div>

            <hr>

            <div class="sidemain">
                <div class="sideheader">Projects</div>
                <ul>
                    <li>this website</li>
                    <li>...</li>
                </ul>

                <div class="sideheader">Undertale Azure</div>
                <ul>
                    <li><a href="https://gamejolt.com/games/undertale-azure/988880">GameJolt page</a></li>
                    <li><a href="https://discord.gg/heuHGJ6TRt">Discord server</a></li>
                </ul>

                <div class="sideheader">Blog</div>
                <ul>
                    <li><a href="/blog/index.html">View all posts</a></li>
                </ul>

                <div class="sideheader">Cool people</div>
                <div class="site-buttons">
                    <a href="https://duminolax.neocities.org/"><img src="https://file.garden/anXs9Y-1EEBDJNRF/nolax%20booton.gif?v=1786274915191"></a>
                    <a href="https://fantasy9125.neocities.org/"><img src="https://file.garden/Z7JTOu-sDWx7f5ik/fanta_button.gif"></a>
                </div>
            </div>
        `;
    }
}
customElements.define("side-bar", Sidebar);

class MainHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        let title = this.getAttribute('title');

        this.innerHTML = `
            <div class="header">
                <hr>
                <h3>${title}</h3>
                <hr>
            </div>
		`;
    }
}
customElements.define("main-header", MainHeader)

class SideOverlay extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {

        this.innerHTML = `
            <div id="sideOverlay" class="overlay">
                <a href="javascript:void(0)" class="close-button" onclick="closeSide()">&times;</a>
                <side-bar></side-bar>
            </div>
            <button class="open-button" onclick="openSide()">≡</button>
		`;
    }
}
customElements.define("side-overlay", SideOverlay)

function openSide() {
    document.getElementById("sideOverlay").style.width = "100%";
}

function closeSide() {
    document.getElementById("sideOverlay").style.width = "0%";
} 