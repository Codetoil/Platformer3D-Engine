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

import {World} from "./world.js";
import {VERSION} from "./version.js";
import {NamespacedKey} from "./namespacedKey.js";
import {Renderer} from "./renderer.js";

/**
 * Base class for the Game Engine
 */
export abstract class GameEngine {
    public readonly worlds: World[] = [];
    protected _renderer!: Renderer;
    protected _started: boolean = false;
    protected _stopped: boolean = false;

    public get renderer(): Renderer
    {
        return this._renderer;
    }

    public abstract createRenderer(): Promise<Renderer>;


    public abstract getName(): string;

    public get started(): boolean
    {
        return this._started;
    }
    public get stopped(): boolean
    {
        return this._stopped;
    }


    public abstract onLoad(): Promise<void>;

    public abstract createWorld(namespaceKey: NamespacedKey): World;

    public initializeEngine(resolve: (value: GameEngine) => void, reject: (reason?: any) => void): void {
        console.info(`Starting ${this.getName()} Version ${VERSION}`)
        this.onLoad()
            .then(() => this.createRenderer())
            .then((renderer: Renderer): void => {
                this._renderer = renderer;
                resolve(this);
            }, (error) => reject(error));
    }

    public initializeMainLoop(): void {

        /*this._babylonEngine.runRenderLoop(() => {
            if (!this.shouldStop()) {
                try {
                    this.worlds.forEach(world => {
                        world.babylonScene.render();
                    });
                } catch (e: any) {
                    console.error(e);
                    this._stopped = true;
                }
            } else if (this._babylonEngine) {
                this._babylonEngine.stopRenderLoop();
                console.error("Stopped game.");
            }
        });*/
    }

    public shouldStop(): boolean {
        return !this._started || this._stopped;
    }
}