# Stockfish Compliance

Chess Lab uses Stockfish as an external, server-side analysis engine. The application does not embed a proprietary replacement engine.

When a Stockfish binary is installed on the API server, distribute Chess Lab together with:

1. The Stockfish GPLv3 license and source code used to build the binary.
2. The exact Stockfish version and build/commit identifier.
3. Build instructions and modifications, if the binary is rebuilt or patched.
4. A clear offer or link for receiving corresponding source code.

Official Stockfish source and release information:

- https://github.com/official-stockfish/Stockfish
- https://github.com/official-stockfish/Stockfish/blob/master/Copying.txt
- https://stockfishchess.org/

This repository does not claim that a Stockfish binary or Android native build has been downloaded or embedded until `STOCKFISH_PATH` is configured and an actual binary is provisioned.
The development server used in this environment verified Stockfish 16 from `/usr/games/stockfish`; it is not a verified Stockfish 17 Android package.

The GPLv3 obligation applies to the binary distribution and source correspondence. Consult a GPL-qualified maintainer or legal adviser before commercial publication.
