/**
 *  Platformer3D Engine, a 3D Platforming Engine built using Web Technologies.
 *  Copyright (C) 2021-2026 Codetoil
 *
 *  This program is free software: you can redistribute it and/or modify
 *  it under the terms of the GNU Affero General Public License as published by
 *  the Free Software Foundation, either version 3 of the License, or
 *  (at your option) any later version.
 *
 *  This program is distributed in the hope that it will be useful,
 *  but WITHOUT ANY WARRANTY; without even the implied warranty of
 *  MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 *  GNU Affero General Public License for more details.
 *
 *  You should have received a copy of the GNU Affero General Public License
 *  along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import {GameEngine} from "../common/gameEngine.js";
import {Levelpack, Worlds} from "../levelpack/levelpack.js";
import {World} from "../common/world.js";
import {NamespacedKey} from "../common/namespacedKey.js";
import {WorldServer} from "./worldServer.js";
import {Renderer} from "../common/renderer.js";
import {NullRenderer} from "./nullRenderer.js";

export class GameEngineServer extends GameEngine {
    public readonly ready: Promise<GameEngine> = new Promise((resolve: (gameEngine: GameEngine) => void, reject: (reason?: any) => void): void  => {
        this.initializeEngine(resolve, reject);
    });

    public constructor() {
        super();
    }

    public createRenderer(): Promise<Renderer> {
        return new Promise<Renderer>((resolve: (renderer: Renderer) => void, _reject: (reason?: any) => void) => {
            console.log("Renderer initialized...")
            resolve(new NullRenderer(this));
        })
    }

    public async onLoad(): Promise<void>
    {
        await Levelpack.load();
        const worlds: World[] = await Promise.all([Worlds.TEST].map((worldKey: NamespacedKey): Promise<World> =>
            Levelpack.initializeWorld(this, worldKey)));
        this.worlds.push(...worlds);
    }

    /**
     * Runs the simulation at a fixed {@link NullRenderer.TICKS_PER_SECOND}, so movement doesn't depend on timer jitter.
     */
    public override initializeMainLoop(): void {
        this._started = true;
        const interval: ReturnType<typeof setInterval> = setInterval((): void => {
            if (this.shouldStop()) {
                clearInterval(interval);
                console.error("Stopped game.");
                return;
            }
            try {
                this.worlds.forEach((world: World): void => world.preformTick());
            } catch (e: unknown) {
                console.error(e);
                this._stopped = true;
            }
        }, 1000 / NullRenderer.TICKS_PER_SECOND);
    }

    public createWorld(namespaceKey: NamespacedKey): World {
        return new WorldServer(this, namespaceKey);
    }

    public getName(): string {
        return "Platformer3D Engine Server";
    }
}