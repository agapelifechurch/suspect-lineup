# Suspect Lineup

A deduction mini-game for an art-heist escape room, played in two roles:

- **Security Board** (`#security`): flip down suspects, request intel, make an arrest.
- **Research Terminal** (`#curator`): search the museum records and answer Security's yes/no questions.

It's a single static page. Open it on an iPad and tap **Share → Add to Home Screen**; after that it runs offline.

**Game master reset:** press and hold the title for 3 seconds.

To change the reward text or the penalty times, edit `CONFIG` near the top of `index.html`. If you change the site, bump `VERSION` in `sw.js` so iPads download the new copy.
