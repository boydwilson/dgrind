// Imports are now handled via <script> tags in index.html for file:// compatibility

import { FileSystemManager } from './file-system-manager.js';

const fsManager = new FileSystemManager();
const appHeader = document.querySelector('app-header');
const noteList = document.querySelector('note-list');

console.log('App initialized');

document.addEventListener('open-folder', async () => {
    const handle = await fsManager.openDirectory();
    if (handle) {
        console.log('Directory opened:', handle.name);
        const files = await fsManager.getFiles();
        noteList.files = files;
    }
});

document.addEventListener('file-selected', async (e) => {
    const { handle } = e.detail;
    console.log('File selected:', handle.name);
    // TODO: Display file content
    const content = await fsManager.readFile(handle);
    console.log('Content preview:', content.slice(0, 100));
});
