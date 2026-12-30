import {generate} from '../src/land.js';
import {Walkable} from '../src/walk.js';
import {courts} from '../src/courts.js';
import {forest} from '../src/woods.js';

// Use the same placement functions as the renderer, without a GPU.
export function makeValley(){
    const world=new Walkable(generate());
    const r={add:mesh=>mesh,shader:(v,f,uniforms)=>({uniforms})};
    const field={stamp(){}};
    forest(r,world,field);
    courts(r,null,world,field);
    return world;
}
