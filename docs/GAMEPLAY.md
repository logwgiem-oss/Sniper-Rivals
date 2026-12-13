# Gameplay and setup guide

## Match flow
1. The match waits until at least two players are online.
2. When it starts, each online player's elimination score is reset to zero.
3. Players compete in free-for-all. The first player to reach 20 eliminations wins.
4. The game announces the winner and pauses for 10 seconds.
5. A fresh round starts automatically if at least two players remain online.

## Rifle
- Item identifier: sniperrivals:precision_marker
- Display name: Rival Precision Rifle
- Cooldown: 40 ticks (2 seconds)
- Ammo: unlimited; no reload mechanic
- Range: 80 blocks for the view check
- Damage: elimination-level Minecraft damage against another player
- Projectile presentation: a short particle tracer along the view direction
- Crouch: shows the scoped-mode action-bar indicator

The tracer is visual. Hit detection is performed by the server-side view raycast, so the visible effect and the hit result happen in the same shot rather than a simulated travel-time projectile.

## Respawns and spawn location
Set the world's default spawn point inside the arena before the match. Respawning players are sent back near that point. For a fair FFA arena, place the world spawn in a protected central lobby or configure a dedicated spawn system before using this in a public server.

## Scoreboard
The behavior script creates the sr_elims objective automatically. You can also display it with the vanilla scoreboard command:

    /scoreboard objectives setdisplay sidebar sr_elims

## Test checklist
- Start with two or more players and confirm the match begins.
- Fire at a player within range and behind an unobstructed view.
- Confirm a miss does not award a point.
- Confirm the 2-second cooldown is enforced.
- Confirm a respawn returns to the arena spawn.
- Confirm the winner is announced at 20 and a new round begins after the intermission.
- Repeat on the server's actual Bedrock version and device types.
