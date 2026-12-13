# Sniper Rivals (Minecraft Bedrock)

A Minecraft Bedrock free-for-all minigame built around a fictional precision-tag rifle.

## Match rules
- Free-for-all multiplayer; at least two players to start.
- First player to **20 eliminations** wins.
- A successful hit eliminates another player in this minigame.
- **2-second cooldown**, unlimited uses, no ammunition and no reloading.
- Crouch while holding the rifle to display scoped mode; stand to return to normal mode.
- Players receive the rifle automatically when they join/spawn and at match start.
- Respawns return players near the world's configured default spawn.
- A new round starts after a 10-second winner intermission.
- Includes build plans for both compact and large arenas.

## Project contents
- `Sniper_Rivals_BP/`: rifle item, recipe, and Script API match logic.
- `Sniper_Rivals_RP/`: custom 3D rifle geometry, attachable, textures, and crouch animation controller.
- `docs/GAMEPLAY.md`: setup, rules, controls, and testing.
- `Maps/README.md`: Crossfire and Overlook arena build plans.
- `.github/workflows/package-addon.yml`: validates pack JSON and builds a downloadable `.mcaddon` artifact on GitHub Actions.

## Requirements
Targets Minecraft Bedrock 1.21.80+ and `@minecraft/server` 2.0.0.

## Install
1. Download the `Sniper-Rivals.mcaddon` artifact from the repository's latest successful **Actions** run.
2. Open the downloaded file with Minecraft to import the Behavior Pack and Resource Pack.
3. Create a world and activate both packs in the world settings.
4. Set the world's default spawn point inside your arena.
5. Join with at least one other player. The match starts automatically.
6. Optional: display eliminations with `/scoreboard objectives setdisplay sidebar sr_elims`.

For development, copy the two pack folders into the matching Bedrock development pack directories.

## Controls
- Hold the Rival Precision Rifle and use it to fire.
- Each shot creates an animated particle tracer. Hit detection uses the server-side view check.
- Crouch while holding the rifle to show scoped mode; stand to return to normal mode.
- There is no ammunition or reload mechanic.

## Important limitations
- The scoped state is currently a HUD indicator, **not** a real camera zoom or circular scope overlay. Bedrock's stable Script API does not provide a general-purpose per-player camera FOV control for this implementation.
- The tracer is visual; hit detection resolves immediately using a view raycast. It is not a physical travelling projectile.
- The map folder contains detailed build plans, not finished `.mcworld` files.
- The 3D model is an editable Blockbench starter and may need first-person attachable transform/UV polish.
- The add-on has not been launched in a live Bedrock multiplayer world here. Validate gameplay, particles, inventory delivery, respawns, and API compatibility on your exact Bedrock version/device before publishing.

## Arena plans
See [Maps/README.md](Maps/README.md) for the compact Crossfire arena and larger Overlook arena.
