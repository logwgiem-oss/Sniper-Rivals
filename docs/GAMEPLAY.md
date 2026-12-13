# Gameplay and setup guide

## Match flow
1. The match waits until at least two players are online.
2. At match start, all online players' elimination scores reset to zero and each player receives the rifle if they do not already have one.
3. Players compete in free-for-all. The first player to reach 20 eliminations wins.
4. The game announces the winner and pauses for 10 seconds.
5. A fresh round starts automatically if at least two players remain online.

## Rifle and controls
- Item identifier: `sniperrivals:precision_marker`
- Display name: Rival Precision Rifle
- Fire input: use the item while holding it
- Cooldown: 40 ticks (2 seconds)
- Ammo: unlimited; no reload mechanic
- View-check range: 80 blocks
- Hit: elimination-level damage against another player
- Crouch while holding rifle: scoped-mode HUD indicator
- Stand while holding rifle: normal-mode HUD indicator

The rifle is automatically supplied when a player spawns and at match start. The script avoids adding a duplicate if the player already has one in their inventory.

## Shot behavior
The script checks the player's view direction on the server, selects the first player returned by the view query, and applies elimination-level damage. A particle tracer animates along the shot direction for presentation. The tracer is not a physical projectile and does not add travel time to hit detection.

## Respawns and spawn location
Set the world's default spawn point inside the arena before the match. Respawning players are sent near that point. Build a protected spawn hub with several exits so players do not emerge into a direct firing lane.

## Scoreboard
The behavior pack creates the `sr_elims` objective automatically. Display it with:

    /scoreboard objectives setdisplay sidebar sr_elims

## Arena layouts
- **Crossfire:** compact industrial training yard, approximately 48 × 48 blocks.
- **Overlook:** larger abandoned research outpost, approximately 112 × 112 blocks.

See [../Maps/README.md](../Maps/README.md) for build specifications.

## Multiplayer test checklist
- Confirm both packs activate without content-log errors.
- Join with two or more players and confirm the match starts.
- Confirm players receive one rifle without repeated duplicates.
- Confirm a shot at a visible player within range awards one elimination.
- Confirm walls/solid obstructions prevent tags as expected on your Bedrock version.
- Confirm a miss does not award a point.
- Confirm the 2-second cooldown is enforced and then clears.
- Confirm crouching/standing changes the HUD indicator.
- Confirm respawns return players to the arena.
- Confirm the winner is announced at 20 and the next round starts after 10 seconds.
