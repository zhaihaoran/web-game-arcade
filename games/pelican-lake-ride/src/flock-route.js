import * as T from 'three';

export const FLOCK_TRIGGER = 12;
export const FLIGHT_DURATION = 64;

// The local cross-track axis points toward land. Keep the whole V offshore,
// including the outside wingtip of the fourth pair, while following lake bends.
export function sampleFlock(world, section, seconds, index) {
  const time = T.MathUtils.clamp(seconds, 0, FLIGHT_DURATION);
  const launchAt=section+29;
  const shoreForward=world.point(launchAt+1).sub(world.point(launchAt)).setY(0).normalize();
  const shoreRight=new T.Vector3(shoreForward.z,0,-shoreForward.x);
  const near=Math.min(time,16),departure=Math.max(0,time-16);
  const advance=near*(2.2+2.8*near/16)+7.8*departure;
  const outward=.30*time+1.85*(departure-3*(1-Math.exp(-departure/3)));
  const forward=shoreForward.clone().multiplyScalar(time<16?2.2+.35*time:7.8)
    .addScaledVector(shoreRight,-.30-1.85*(1-Math.exp(-departure/3))).normalize();
  const right=new T.Vector3(forward.z,0,-forward.x);
  const center=world.point(launchAt,world.bankWidth(launchAt)-56)
    .addScaledVector(shoreForward,advance).addScaledVector(shoreRight,-outward);
  const rank = Math.ceil(index / 2);
  const side = index === 0 ? 0 : index % 2 ? -1 : 1;
  const position = center.addScaledVector(forward, -rank * 3.2)
    .addScaledVector(right, side * rank * 2.85);
  const launch = Math.max(0, time - .21 * rank);
  const climb = T.MathUtils.smoothstep(launch, 0, 6.8);
  position.y = -1.05 + .26 + climb * (9.5 + rank * .19) + Math.max(0,time-14)*.63 + .065 * climb * Math.sin(time * 2.6 + index);
  return {position, heading: Math.atan2(forward.x, forward.z), lift: T.MathUtils.smoothstep(launch, .8, 5.2)};
}
