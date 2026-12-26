# Add a server

The list is short on purpose. A server belongs here when it is made by Flisk, or when all of these are true:

- The company behind the product makes and runs it.
- Very many people use that product.
- It works today, and its own documentation says how to add it.

## How

1. Add it to `servers.json`. Official servers go in `others`, in the order of the alphabet.
2. Run `node build.mjs`. It writes `README.md`, so do not edit that file by hand.
3. Run `node --test` and `node build.mjs --live`.
4. Open a pull request with a link to the documentation of the server.
