class AppHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
        this.setupEventListeners();
    }

    toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        if (currentTheme === 'cozy-cat') {
            body.removeAttribute('data-theme');
        } else {
            body.setAttribute('data-theme', 'cozy-cat');
        }
    }

    setupEventListeners() {
        const themeBtn = this.shadowRoot.querySelector('#theme-toggle');
        themeBtn.addEventListener('click', () => this.toggleTheme());

        const openBtn = this.shadowRoot.querySelector('#open-folder');
        openBtn.addEventListener('click', () => {
            this.dispatchEvent(new CustomEvent('open-folder', {
                bubbles: true,
                composed: true
            }));
        });
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                h1 {
                    font-size: 1.5rem;
                    margin: 0;
                    font-weight: 700;
                    letter-spacing: -0.5px;
                }
                .actions {
                    display: flex;
                    gap: 8px;
                }
                button {
                    background: none;
                    border: 1px solid var(--border-color, #ccc);
                    color: var(--text-primary, inherit);
                    padding: 6px 12px;
                    border-radius: 4px;
                    cursor: pointer;
                    font-family: inherit;
                }
                button:hover {
                    background-color: rgba(255, 255, 255, 0.1);
                }
            </style>
            <h1>Just Notes</h1>
            <div class="actions">
                <button id="open-folder">Open Folder</button>
                <button id="theme-toggle">Theme</button>
            </div>
        `;
    }
}

customElements.define('app-header', AppHeader);
