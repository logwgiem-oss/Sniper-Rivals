import { world, system, EquipmentSlot } from "@minecraft/server";

const ITEM_ID = "sniperrivals:precision_marker";
const COOLDOWN_TICKS = 40;
const WIN_SCORE = 20;
const MAX_RANGE = 80;
const MIN_PLAYERS = 2;
const ROUND_RESET_TICKS = 200;
const SPAWN_DIMENSION = "overworld";
const SPAWN_OFFSET = 2;

const nextShotAt = new Map();
let matchState = "waiting"; // waiting | active | intermission
let roundResetAt = 0;

function objective() {
  let obj = world.scoreboard.getObjective("sr_elims");
  if (!obj) obj = world.scoreboard.addObjective("sr_elims", "Eliminations");
  return obj;
}

function scoreOf(obj, player) {
  try { return obj.getScore(player) ?? 0; } catch { return 0; }
}

function bar(player, message) {
  try { player.onScreenDisplay.setActionBar(message); }
  catch { try { player.sendMessage(message); } catch {} }
}

function safeParticle(dimension, id, location) {
  try { dimension.spawnParticle(id, location); } catch {}
}

function startMatch() {
  const players = world.getAllPlayers();
  if (players.length < MIN_PLAYERS || matchState === "active") return;
  const obj = objective();
  for (const player of players) {
    try { obj.setScore(player, 0); } catch {}
  }
  nextShotAt.clear();
  matchState = "active";
  world.sendMessage("§6§lSNIPER RIVALS §r§7— Free-for-all started! First to 20 tags wins.");
}

function finishMatch(winner) {
  if (matchState !== "active") return;
  matchState = "intermission";
  roundResetAt = system.currentTick + ROUND_RESET_TICKS;
  world.sendMessage(`§6§lSNIPER RIVALS: §e${winner.name} §6wins with ${WIN_SCORE} eliminations!`);
  world.sendMessage("§7New round begins in 10 seconds.");
}

function drawProjectile(player, direction, start, distance) {
  const dimension = player.dimension;
  const length = Math.max(1, Math.min(distance, MAX_RANGE));
  const speed = 3.2; // visual blocks per tick
  const steps = Math.max(1, Math.ceil(length / speed));
  safeParticle(dimension, "minecraft:basic_crit_particle", start);

  // Animated particle bolt. The server raycast below remains authoritative,
  // so this visual travel effect cannot disagree with the hit result.
  let step = 1;
  let task;
  task = system.runInterval(() => {
    const travelled = Math.min(length, step * speed);
    for (let trail = 0; trail < 3; trail++) {
      const d = Math.max(0, travelled - trail * 0.7);
      safeParticle(dimension, "minecraft:basic_crit_particle", {
        x: start.x + direction.x * d,
        y: start.y + direction.y * d,
        z: start.z + direction.z * d
      });
    }
    step++;
    if (step > steps) system.clearRun(task);
  }, 1);
}

function firePrecisionMarker(player) {
  if (matchState !== "active") {
    bar(player, "§7Waiting for a match to start…");
    return;
  }

  const now = system.currentTick;
  const readyAt = nextShotAt.get(player.id) ?? 0;
  if (now < readyAt) {
    bar(player, `§7Ready in ${((readyAt - now) / 20).toFixed(1)}s`);
    return;
  }
  nextShotAt.set(player.id, now + COOLDOWN_TICKS);

  const start = player.getHeadLocation();
  const direction = player.getViewDirection();
  let hits = [];
  try {
    hits = player.getEntitiesFromViewDirection({ maxDistance: MAX_RANGE });
  } catch {
    bar(player, "§cShot check failed in this Bedrock version.");
    return;
  }

  const targetHit = hits.find((hit) =>
    hit.entity &&
    hit.entity.typeId === "minecraft:player" &&
    hit.entity.id !== player.id
  );
  const distance = targetHit?.distance ?? MAX_RANGE;
  drawProjectile(player, direction, start, distance);

  try { player.dimension.playSound("random.orb", start, { volume: 0.45, pitch: 1.35 }); } catch {}

  if (!targetHit) {
    bar(player, "§7Miss — no player tagged");
    return;
  }

  const target = targetHit.entity;
  safeParticle(player.dimension, "minecraft:basic_crit_particle", target.location);
  try {
    target.applyDamage(1000, { damagingEntity: player });
    bar(player, `§aTagged ${target.name} §7| §f2s cooldown`);
  } catch {
    bar(player, "§cTag could not be applied.");
  }
}

world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack.typeId === ITEM_ID) firePrecisionMarker(event.source);
});

world.afterEvents.entityDie.subscribe((event) => {
  const victim = event.deadEntity;
  const attacker = event.damageSource.damagingEntity;
  if (matchState !== "active") return;
  if (!victim || victim.typeId !== "minecraft:player") return;
  if (!attacker || attacker.typeId !== "minecraft:player") return;
  if (victim.id === attacker.id) return;

  const obj = objective();
  obj.addScore(attacker, 1);
  const score = scoreOf(obj, attacker);
  world.sendMessage(`§e${attacker.name} §7tagged §c${victim.name} §8| §a${score}/${WIN_SCORE}`);
  if (score >= WIN_SCORE) finishMatch(attacker);
});

// Respawns return players to the world's configured spawn point.
world.afterEvents.playerSpawn.subscribe((event) => {
  const player = event.player;
  nextShotAt.delete(player.id);
  if (!event.initialSpawn) {
    system.run(() => {
      try {
        const spawn = world.getDefaultSpawnLocation();
        const dimension = world.getDimension(SPAWN_DIMENSION);
        player.teleport(
          { x: spawn.x + SPAWN_OFFSET, y: spawn.y, z: spawn.z + SPAWN_OFFSET },
          { dimension }
        );
        bar(player, "§bRespawned §7— first to 20 wins");
      } catch {}
    });
  }
});

system.runInterval(() => {
  const players = world.getAllPlayers();

  if (matchState === "waiting" && players.length >= MIN_PLAYERS) startMatch();

  if (matchState === "active" && players.length < MIN_PLAYERS) {
    matchState = "waiting";
    world.sendMessage("§7Match paused: waiting for at least 2 players.");
  }

  if (matchState === "intermission" && system.currentTick >= roundResetAt) {
    matchState = "waiting";
    startMatch();
  }

  for (const player of players) {
    let heldItem;
    try {
      const equipment = player.getComponent("minecraft:equippable");
      heldItem = equipment?.getEquipment(EquipmentSlot.Mainhand);
    } catch {
      heldItem = undefined;
    }

    const holdingRifle = heldItem?.typeId === ITEM_ID;
    if (holdingRifle && player.isSneaking) {
      bar(player, "§b◉ SCOPED MODE §7| §fPrecision view");
    } else if (holdingRifle) {
      bar(player, "§7PRECISION RIFLE §8| §fCrouch to scope");
    }
  }
}, 5);

world.afterEvents.playerLeave.subscribe((event) => {
  nextShotAt.delete(event.playerId);
});
