# Sniper Rivals (Minecraft Bedrock)

A Minecraft Bedrock free-for-all minigame built around a fictional precision-tag rifle.

## Match rules
- Free-for-all multiplayer
- First player to **20 eliminations** wins
- A successful tag eliminates the target in the Minecraft minigame
- **2-second cooldown**, infinite uses, no ammo and no reloading
- Crouch to enter the displayed scoped mode; standing returns to normal view
- Respawns return players to the world's configured spawn point
- A new round starts after a 10-second winner intermission
- Designed for both compact and large arenas

## What's included
- Sniper_Rivals_BP: item, recipe and Script API match logic
- Sniper_Rivals_RP: custom 3D rifle geometry, attachable, textures and crouch animation controller
- docs/GAMEPLAY.md: setup, rules and testing checklist
- Maps/README.md: build plans for a small and a large arena

## Requirements
Targets Minecraft Bedrock 1.21.80+ and @minecraft/server 2.0.0. If your installed Bedrock build uses a newer stable API, update the dependency in the behavior-pack manifest and test the API calls.

## Install for development
1. Copy both pack folders into the matching Bedrock development_behavior_packs and development_resource_packs directories.
2. Create a world and activate both packs.
3. Set the world's spawn point inside your chosen arena (the script uses the default world spawn for respawns).
4. Enable the Script API experiments only if required by your game build.
5. Join with at least one other player. The round starts automatically when two or more players are online.

## Controls
- Hold the Rival Precision Rifle and use it to fire.
- Each shot creates a short particle tracer; hit detection is checked server-side along the player's view.
- Crouch for the scoped-mode status indicator.
- No ammo management or reload action exists.

## Important implementation notes
This is a source project, not a prebuilt or in-game-certified .mcaddon. The 3D model is an editable Blockbench starter and may need first-person attachable transform adjustments for your target device. The particle projectile is a visual tracer while the authoritative hit check is an instant view raycast; it is not a physical moving projectile. The crouch state currently shows a scoped-mode indicator rather than a true camera zoom or full-screen scope overlay.

Test multiplayer line-of-sight, particle visibility, respawns, and scoring on the exact Bedrock version you plan to host. See the gameplay guide and map plans before publishing.
