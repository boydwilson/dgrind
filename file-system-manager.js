export class FileSystemManager {
    constructor() {
        this.directoryHandle = null;
    }

    async openDirectory() {
        try {
            this.directoryHandle = await window.showDirectoryPicker();
            return this.directoryHandle;
        } catch (err) {
            console.error('Error opening directory:', err);
            return null;
        }
    }

    async getFiles() {
        if (!this.directoryHandle) return [];
        const files = [];
        for await (const entry of this.directoryHandle.values()) {
            if (entry.kind === 'file') {
                files.push(entry);
            }
        }
        return files.sort((a, b) => a.name.localeCompare(b.name));
    }

    async readFile(fileHandle) {
        const file = await fileHandle.getFile();
        return await file.text();
    }
}
