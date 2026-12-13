import { world, system } from "@minecraft/server";

const ITEM_ID = "sniperrivals:precision_marker";
const COOLDOWN_TICKS = 40; // 2 seconds at 20 ticks per second
const WIN_SCORE = 20;
const MAX_RANGE = 80;

const nextShotAt = new Map();
const announcedWinners = new Set();

function getOrCreateObjective() {
  let objective = world.scoreboard.getObjective("sr_elims");
  if (!objective) {
    objective = world.scoreboard.addObjective("sr_elims", "Eliminations");
  }
  return objective;
}

function getScore(objective, player) {
  try {
    return objective.getScore(player) ?? 0;
  } catch {
    return 0;
  }
}

function notify(player, message) {
  try {
    player.onScreenDisplay.setActionBar(message);
  } catch {
    player.sendMessage(message);
  }
}

function tryPrecisionTag(player) {
  const now = system.currentTick;
  const readyAt = nextShotAt.get(player.id) ?? 0;

  if (now < readyAt) {
    const seconds = ((readyAt - now) / 20).toFixed(1);
    notify(player, `§7Ready in ${seconds}s`);
    return;
  }

  nextShotAt.set(player.id, now + COOLDOWN_TICKS);

  // This is a Minecraft minigame raycast against player entities only.
  // It is not a real-world weapon simulation.
  let hits = [];
  try {
    hits = player.getEntitiesFromViewDirection({ maxDistance: MAX_RANGE });
  } catch (error) {
    notify(player, "§cCould not perform the view check in this game version.");
    return;
  }

  const targetHit = hits.find((hit) =>
    hit.entity &&
    hit.entity.typeId === "minecraft:player" &&
    hit.entity.id !== player.id
  );

  if (!targetHit) {
    notify(player, "§7No player tagged");
    return;
  }

  const target = targetHit.entity;
  try {
    // Minigame elimination: use Minecraft entity damage, attributed to the shooter.
    target.applyDamage(1000, {
      damagingEntity: player
    });
    notify(player, `§aTagged ${target.name}`);
  } catch {
    notify(player, "§cTag could not be applied.");
  }
}

world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack.typeId !== ITEM_ID) return;
  tryPrecisionTag(event.source);
});

world.afterEvents.entityDie.subscribe((event) => {
  const victim = event.deadEntity;
  const attacker = event.damageSource.damagingEntity;

  if (!victim || victim.typeId !== "minecraft:player") return;
  if (!attacker || attacker.typeId !== "minecraft:player") return;
  if (victim.id === attacker.id) return;

  const objective = getOrCreateObjective();
  objective.addScore(attacker, 1);

  const score = getScore(objective, attacker);
  world.sendMessage(`§e${attacker.name} §7tagged §c${victim.name} §8| §a${score}/${WIN_SCORE}`);

  if (score >= WIN_SCORE && !announcedWinners.has(attacker.id)) {
    announcedWinners.add(attacker.id);
    world.sendMessage(`§6§lSNIPER RIVALS: ${attacker.name} wins the match!`);
  }
});

// Presentation placeholder: crouching indicates scoped mode.
// A dedicated client-side scope overlay/camera implementation is a later step.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    if (player.isSneaking) {
      notify(player, "§bSCOPED MODE §7| §fPrecision view");
    }
  }
}, 5);

world.afterEvents.playerLeave.subscribe((event) => {
  nextShotAt.delete(event.playerId);
  announcedWinners.delete(event.playerId);
});
