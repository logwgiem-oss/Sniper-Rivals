# Sniper Rivals (Minecraft Bedrock)

A Minecraft Bedrock multiplayer minigame starter project.

## Game rules
- Free-for-all
- Fictional, Minecraft-only precision-tag item
- A successful hit on another player counts as an elimination
- 2-second use cooldown
- No ammunition or reloading
- Normal view and crouch-to-scope presentation
- First to 20 eliminations wins
- Designed for both small and large arena maps

## Repository layout
- `Sniper_Rivals_BP/`: item, recipe, and server-side minigame script
- `Sniper_Rivals_RP/`: attachable, editable Bedrock geometry, animation starter, and texture setup
- `docs/`: implementation and testing notes

## Requirements
This starter targets Minecraft Bedrock 1.21.80+ and the stable `@minecraft/server` 2.0.0 Script API. Check the current Bedrock creator documentation if your installed game version requires a different module version.

## Install for development
1. Copy both pack folders into the matching Bedrock `development_behavior_packs` and `development_resource_packs` directories.
2. Create a world and activate both packs.
3. Enable Beta APIs only if your chosen game build requires them for the selected Script API version.
4. Join with at least one other player to test multiplayer scoring.

## Important starter limitations
- The script provides the core FFA scoring, 20-point win condition, and a two-second server-side cooldown.
- The current raycast implementation is a simple prototype and needs in-game multiplayer testing for range, line-of-sight, and balance.
- The model is editable starter geometry. Refine its proportions and UVs in Blockbench.
- The included animation file is a starting point; first-person attachable positioning and crouch/scope transitions still need to be wired and tested in the target Bedrock version.
- The scope overlay and true camera zoom are not yet implemented. The current script reports the crouched/scoped state in the action bar as a placeholder.
- Arena maps are not included yet; add your own small and large maps under `Maps/`.

## Controls
- Use the Precision Marker item to perform a shot.
- Crouch to indicate scoped mode; stand to return to normal mode.
- The item has no ammo counter and cannot be reloaded.

## Development
See [docs/ROADMAP.md](docs/ROADMAP.md) for the next implementation steps.
