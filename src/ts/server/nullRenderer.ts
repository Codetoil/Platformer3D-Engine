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

import {Renderer} from "../common/renderer.js";
import {GameEngine} from "../common/gameEngine.js";
import {NamespacedKey} from "../common/namespacedKey.js";

export class NullRenderer extends Renderer {
    public static readonly TICKS_PER_SECOND: number = 60;

    public constructor(game: GameEngine) {
        super(game, new NamespacedKey("platformer3d_engine", "server_renderer"));
    }

    /**
     * The server ticks at a fixed rate, so every tick is exactly one tick long (in milliseconds).
     */
    public override get deltaTime(): number {
        return 1000 / NullRenderer.TICKS_PER_SECOND;
    }
}