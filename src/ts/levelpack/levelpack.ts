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
// TODO Dynamically load information instead of hardcoding
import {NamespacedKey} from "../common/namespacedKey.js";
import {Move, MoveLevel} from "../common/move.js";
import {Collidable, CollidableCategory} from "../common/collidable.js";
import {GameEngine} from "../common/gameEngine.js";
import {World} from "../common/world.js";
import {Skill} from "../common/skill";
import {Item} from "../common/item";

export class Levelpack {
    public static readonly VERSION: number = 0;

    public readonly _moveLevels: MoveLevel[] = [];
    private readonly _moves: Move[] = [];
    private readonly _skills: Skill[] = [];
    private readonly _items: Item[] = [];
    private readonly _collidableTypes: CollidableCategory[] = [];
    private readonly _worlds: NamespacedKey[] = [];
    public frozenMoveLevels!: readonly MoveLevel[];
    private frozenMoves!: readonly Move[];
    private frozenSkills!: readonly Skill[];
    private frozenItems!: readonly Item[];
    private frozenCollidableTypes!: readonly CollidableCategory[];
    private frozenWorlds!: readonly NamespacedKey[];
    private _initialWorld!: NamespacedKey;
    private gameEngine!: GameEngine;

    public static load(gameEngine: GameEngine): Promise<Levelpack> {
        return new Promise<Levelpack>((resolve: (levelpack: Levelpack) => void, _reject: (reason?: any) => void): void => {
            console.debug("Loading levelpack...");
            let levelpack = new Levelpack();
            levelpack.gameEngine = gameEngine;
            // TODO Load world data from files
            console.debug("(TEMP: HARDCODED)");
            levelpack._moveLevels.push(new MoveLevel(new NamespacedKey("game3d", "regular")));
            levelpack._moveLevels.push(new MoveLevel(new NamespacedKey("game3d", "super")));
            levelpack._moveLevels.push(new MoveLevel(new NamespacedKey("game3d", "ultra")));
            levelpack._collidableTypes.push(new CollidableCategory(new NamespacedKey("game3d", "ground")));
            levelpack._collidableTypes.push(new CollidableCategory(new NamespacedKey("game3d", "wall")));
            levelpack._worlds.push(new NamespacedKey("game3d", "test"));
            levelpack._initialWorld = new NamespacedKey("game3d", "test");
            console.debug("Done loading, freezing levelpack...")
            levelpack.frozenMoveLevels = Object.freeze(levelpack._moveLevels);
            levelpack.frozenMoves = Object.freeze(levelpack._moves);
            levelpack.frozenSkills = Object.freeze(levelpack._skills);
            levelpack.frozenItems = Object.freeze(levelpack._items);
            levelpack.frozenCollidableTypes = Object.freeze(levelpack._collidableTypes);
            levelpack.frozenWorlds = Object.freeze(levelpack._worlds);
            resolve(levelpack);
        });
    }

    public initializeWorld(namespacedKey: NamespacedKey): Promise<World> {
        return new Promise<World>(
            (resolve: (world: World) => void, reject: (reason?: any) => void): void => {
                console.debug(`Reading world ${namespacedKey}...`);
                let world: World;

                if (this._worlds.includes(namespacedKey)) throw new Error("World could not be found.");
                world = this.gameEngine.createWorld(namespacedKey);
                let ground: CollidableCategory = this._collidableTypes.find((value: CollidableCategory) =>
                    (value.key.namespace == "game3d" && value.key.key == "ground")) as CollidableCategory;
                let wall: CollidableCategory = this._collidableTypes.find((value: CollidableCategory) =>
                    (value.key.namespace == "game3d" && value.key.key == "wall")) as CollidableCategory;
                world.loadWorld().then((): void => {
                    //Collidable
                    console.debug("(TEMP: Collidable)");
                    /*const ground: BABYLON.Mesh = BABYLON.MeshBuilder.CreatePlane(
                        "ground",
                        {width: 20.0, height: 20.0},
                        world.babylonScene
                    );
                    ground.material = new BABYLON.StandardMaterial("groundMat", world.babylonScene);
                    (ground.material as BABYLON.StandardMaterial).diffuseColor =
                        new BABYLON.Color3(1, 1, 1);
                    ground.material.backFaceCulling = false;
                    ground.position = new BABYLON.Vector3(5, -10, -15);
                    ground.rotation = new BABYLON.Vector3(Math.PI / 2, 0, 0);*/
                    world.collidables.push(new Collidable(ground));

                    console.debug("(TEMP: Wall)");
                    /*const wall: BABYLON.Mesh = BABYLON.MeshBuilder.CreateBox(
                        "wall",
                        {width: 15, height: 15, depth: 0.75},
                        world.babylonScene
                    );
                    wall.material = new BABYLON.StandardMaterial("wallMat", world.babylonScene);
                    (wall.material as BABYLON.StandardMaterial).diffuseColor =
                        new BABYLON.Color3(1, 1, 1);
                    wall.material.backFaceCulling = false;
                    wall.position = new BABYLON.Vector3(3.2, -2.5, -15);
                    wall.rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);*/
                    world.collidables.push(new Collidable(wall));

                    console.debug("(TEMP: Wall2)")
                    /*const wall2: BABYLON.Mesh = BABYLON.MeshBuilder.CreateBox(
                        "wall2",
                        {width: 15, height: 15, depth: 0.75},
                        world.babylonScene
                    );
                    wall2.material = wall.material;
                    wall2.position = new BABYLON.Vector3(6.8, -2.5, -15);
                    wall2.rotation = new BABYLON.Vector3(0, Math.PI / 2, 0);*/
                    world.collidables.push(new Collidable(wall));

                    console.debug("(TEMP: Platform)");
                    /*const platform = BABYLON.MeshBuilder.CreateBox(
                        "platform1",
                        {width: 5.0, depth: 5.0, height: 0.5},
                        world.babylonScene
                    );
                    platform.material = wall.material;
                    platform.position = new BABYLON.Vector3(17, -10, -10);*/
                    world.collidables.push(new Collidable(ground));

                    console.debug("(TEMP: DBox)");
                    /*const dbox = BABYLON.MeshBuilder.CreateBox(
                        "dbox",
                        {width: 1, height: 2, depth: 1},
                        world.babylonScene
                    );
                    dbox.position = wall.position;
                    dbox.material = new BABYLON.StandardMaterial("dboxMat", world.babylonScene);
                    (dbox.material as BABYLON.StandardMaterial).diffuseColor =
                        new BABYLON.Color3(0, 1, 1);
                    dbox.material.backFaceCulling = false;
                    dbox.setEnabled(false);*/

                    // Lights
                    console.debug("Initializing Lights...");
                    /*new BABYLON.HemisphericLight(
                        "hemi",
                        new BABYLON.Vector3(0, 1, 0),
                        world.babylonScene
                    );*/
                    resolve(world);
                }).catch((e: Error) => {
                    reject(e);
                });
            }
        );
    }

    public get moveLevel(): readonly MoveLevel[] {
        return this.frozenMoveLevels;
    }

    public get moves(): readonly Move[] {
        return this.frozenMoves;
    }

    public get skills(): readonly Skill[] {
        return this.frozenSkills;
    }

    public get items(): readonly Item[] {
        return this.frozenItems;
    }

    public get collidableTypes(): readonly CollidableCategory[] {
        return this.frozenCollidableTypes;
    }

    public get worlds(): readonly NamespacedKey[] {
        return this.frozenWorlds;
    }

    public get initialWorld(): NamespacedKey {
        return this._initialWorld;
    }
}
