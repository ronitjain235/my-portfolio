"use client";

import { Shell, Window, HexLights } from "./Shell";
import { Desk, Chair } from "./Desk";
import { Bed, Bookshelf, Clock, Frames, NeonSign, Plant, RobotPet, RugArea, SocialShelf } from "./Props";

/** The whole procedural diorama. */
export function Room() {
  return (
    <Shell>
      <Window />
      <HexLights />
      <NeonSign />
      <Frames />
      <Desk />
      <Chair />
      <Bookshelf />
      <Clock />
      <Bed />
      <SocialShelf />
      <RugArea />
      <RobotPet />
      <Plant position={[3.4, 0, -3.4]} scale={1.3} />
    </Shell>
  );
}
