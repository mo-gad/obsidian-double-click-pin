/* double-click-pin: double-click a tab to pin/unpin it */

const { Plugin } = require("obsidian");

module.exports = class DoubleClickPinPlugin extends Plugin {
    async onload() {
        const onDblClick = (event) => {
            const tab = event.target.closest(".workspace-tab-header");
            if (!tab) return;
            // ignore the close button (a dblclick there would close the tab)
            if (event.target.closest(".workspace-leaf-close-button")) return;
            let leaf = null;
            this.app.workspace.iterateAllLeaves((l) => {
                if (l.tabHeaderEl === tab) leaf = l;
            });
            if (!leaf) return;
            leaf.togglePinned();
            event.preventDefault();
            event.stopPropagation();
        };
        this.registerDomEvent(document, "dblclick", onDblClick);
    }
};
