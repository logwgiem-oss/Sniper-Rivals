# Sniper Rivals roadmap

## Starter milestone
- [x] Create behavior/resource pack folder structure
- [x] Add custom item definition and survival crafting recipe
- [x] Add two-second server-side cooldown prototype
- [x] Add FFA elimination scoreboard and first-to-20 announcement
- [x] Add editable geometry and animation starter files

## Next milestone: visual polish
- [ ] Create and add PNG item icon and 128x128/256x256 texture atlas
- [ ] Refine the model in Blockbench and export updated Bedrock geometry
- [ ] Tune first-person attachable position and scale
- [ ] Wire idle, use, scoped, and unscoped animation states
- [ ] Add a proper scope overlay and scoped camera presentation

## Next milestone: match systems
- [ ] Add lobby and match-start countdown
- [ ] Reset scores when a new round begins
- [ ] Add respawn handling and spawn protection
- [ ] Add match timer and tie handling
- [ ] Add arena rotation/voting for small and large maps
- [ ] Add optional kill feed and end-of-match scoreboard

## Multiplayer test checklist
- [ ] Two or more players can join the same world
- [ ] Cooldown is enforced on the server
- [ ] A player cannot score by tagging themselves
- [ ] Only player targets count
- [ ] Eliminations increment the correct player's score
- [ ] Match winner is announced at 20 eliminations
- [ ] Scores and winner state reset between rounds
- [ ] Scoped presentation is consistent for all players

## Known limitations
This repository is a prototype scaffold, not a release-ready add-on. Verify the Script API and item component schemas against the exact Bedrock version before publishing. The model geometry is a starter blockout, and the animation JSON is not yet connected to an attachable animation controller. PNG assets and arena worlds still need to be added.
