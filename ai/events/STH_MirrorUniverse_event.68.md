# \[terran_mirrorMirror_colony_country.GetName\]

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.68`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.68](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.68)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** \[terran_mirrorMirror_colony_country.GetName\] (text key `STH_MirrorUniverse_event.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Greetings, Captain \[Root.GetLeaderName\]. I am the Speaker for the \[terran_mirrorMirror_colony_country.GetName\]. Although we do not currently have the technology to travel the stars, we are aware that there is life on planets other than our own, and we have been visited many times before asking for the permission to mine a resource on our world that has little value to us. We have declined every time and this time will be no different.

We have heard tales of your barbaric empire from others who have visited us, and have warned us that if we did not side with them that eventually you would come, and we would have no choice but to surrender. However, we will not allow you, or anyone else, to invade or enslave our people.

We kindly ask now that you leave this world, and never return...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Set leader flag *"terran_mirrorMirror_captain"*
    - Remember this globally as target *"terran_mirrorMirror_captain"*

## Options (3)

1. You were warned about us?
2. We can take this world by force!
3. Very well, you leave me no choice...

## Option 1 of 3: You were warned about us?

Button text key: `STH_MirrorUniverse_event.68.a`

### Effects

- **Response text:** Oh yes, we have been visited by numerous other races that warned us of the Terran Empire. Nonetheless, we will not allow our world to be mined by others for a resource that is obviously very valuable to spacefaring civilisations.
- *Dialog only - no gameplay effects*

## Option 2 of 3: We can take this world by force!

Button text key: `STH_MirrorUniverse_event.68.b`

### Effects

- **Response text:** Whilst we have no use for the resource you so badly want, we are aware of its destructive properties. If you were to try and take it by force, you would no doubt accidently destroy it. Otherwise you or someone else would have done so by now. This is what keeps our planet safe, the fact that in order to obtain this resource it needs to be handed over willingly, not taken by force...
- *Dialog only - no gameplay effects*

## Option 3 of 3: Very well, you leave me no choice...

Button text key: `STH_MirrorUniverse_event.68.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.69](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md)

### Triggers events

- [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)

## Triggers (1)

Events this event fires:

- [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`) <- **this event**
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 2: [Attempted Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.71.md) (`STH_MirrorUniverse_event.71`)
- depth 2: [Disobeying Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.72.md) (`STH_MirrorUniverse_event.72`)
- depth 3: [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`)
- depth 3: [Another Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.74.md) (`STH_MirrorUniverse_event.74`)
- depth 3: [Necessary Measures](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.75.md) (`STH_MirrorUniverse_event.75`)
- depth 3: [Escaped!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.76.md) (`STH_MirrorUniverse_event.76`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.77.md) (`STH_MirrorUniverse_event.77`)
- depth 5: [No Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.79.md) (`STH_MirrorUniverse_event.79`)
- depth 5: [Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.80.md) (`STH_MirrorUniverse_event.80`)

## Flags set by this event

`terran_mirrorMirror_captain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
