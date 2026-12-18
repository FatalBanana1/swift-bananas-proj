# Swift frontend

Run `start.cmd` from the [repository root](../README.md) for the complete app at [127.0.0.1:5000](http://127.0.0.1:5000/).

For live UI updates, leave Flask running and run `npm run dev` in this directory from a second terminal. Open [127.0.0.1:5173](http://127.0.0.1:5173/). Vite forwards `/api` requests to Flask on port 5000.

Run `npm ci --include=dev` after pulling a changed lockfile. Use `npm run build` to regenerate the `build` folder served by Flask. Keep JSX in `.jsx` files.
