class NoteList extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    set files(fileHandles) {
        this._files = fileHandles;
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .empty-state {
                    text-align: center;
                    color: var(--text-secondary, #888);
                    margin-top: 40px;
                }
                ul {
                    list-style: none;
                    padding: 0;
                }
                li {
                    padding: 8px 12px;
                    border-bottom: 1px solid var(--border-color, #eee);
                    cursor: pointer;
                    transition: background-color 0.2s;
                }
                li:hover {
                    background-color: var(--bg-secondary, #f0f0f0);
                }
            </style>
            ${!this._files || this._files.length === 0 ? `
                <div class="empty-state">
                    <h2>No notes yet</h2>
                    <p>Open a folder to see your files.</p>
                </div>
            ` : `
                <ul>
                    ${this._files.map(file => `
                        <li data-name="${file.name}">
                            ${file.name}
                        </li>
                    `).join('')}
                </ul>
            `}
        `;

        this.shadowRoot.querySelectorAll('li').forEach(li => {
            li.addEventListener('click', (e) => {
                const name = e.target.dataset.name;
                const handle = this._files.find(f => f.name === name);
                this.dispatchEvent(new CustomEvent('file-selected', {
                    detail: { handle },
                    bubbles: true,
                    composed: true
                }));
            });
        });
    }
}

customElements.define('note-list', NoteList);
