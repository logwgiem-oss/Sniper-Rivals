import { world, system, EasingType } from "@minecraft/server";

const zoomedPlayers = new Set();

system.runInterval(() => {
    for (const player of world.getAllPlayers()) {
        const equippable = player.getComponent("minecraft:equippable");
        const mainhand = equippable?.getEquipment("Mainhand");
        const holdingRifle = mainhand?.typeId?.includes("precision_marker") ?? false;

        const isScoped = player.isSneaking && holdingRifle;
        const alreadyZoomed = zoomedPlayers.has(player.id);

        if (isScoped && !alreadyZoomed) {
            zoomedPlayers.add(player.id);

            player.camera.setFov({
                fov: 30,
                easeOptions: {
                    easeTime: 0.2,
                    easeType: EasingType.OutQuad
                }
            });

            player.onScreenDisplay.setTitle("scope_overlay", {
                fadeInDuration: 0,
                stayDuration: 999999,
                fadeOutDuration: 0
            });
        } 
        else if (!isScoped && alreadyZoomed) {
            zoomedPlayers.delete(player.id);

            player.camera.setFov({
                easeOptions: {
                    easeTime: 0.2,
                    easeType: EasingType.Linear
                }
            });

            player.onScreenDisplay.setTitle(" ", {
                fadeInDuration: 0,
                stayDuration: 1,
                fadeOutDuration: 0
            });
        }
    }
}, 2);
