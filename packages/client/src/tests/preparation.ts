// jsdom ne sait pas peindre : la toile rend « rien », comme un navigateur sans canvas.
HTMLCanvasElement.prototype.getContext = (() => null) as unknown as HTMLCanvasElement['getContext'];
