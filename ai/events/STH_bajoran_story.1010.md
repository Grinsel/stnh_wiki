# Explore the Denorios Belt

- **Type:** Event
- **ID:** `STH_bajoran_story.1010`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1010](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** Explore the Denorios Belt (text key `STH_bajoran_story.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The source of the neutrino disturbances has been discovered, a stable wormhole linking \[bajoran_system.GetName\] with the Gamma Quadrant! Many believe this to be the Celestial Temple of prophecy.

Regardless of the nature of the phenomenon, the wormhole will change the strategic balance of the entire sector.

**Condition** (this text is used if):

- Species class is **Humanoid**

## Description variant 2 of 2

The source of the neutrino disturbances has been discovered, a stable wormhole linking \[bajoran_system.GetName\] with the Gamma Quadrant! The wormhole will almost certainly change the strategic balance of the entire sector.

**Condition** (this text is used if):

- **Not:** Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"bajoran_wormhole_discovered"*
- Trigger event [STH_quadrant_isolation.3](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md)
- Add Seen Bypass Type: Wormhole
- Set country flag *"encountered_first_wormhole"*
- Set country flag *"wormhole_discoverer"*
- Remember this as target *"wormhole_discoverer"*
- **Target "bajoran system":**
  - **If the following is true:**
    - Has Natural Wormhole: **no**
  - **Then do:**
    - **Spawn Natural Wormhole:**
      - Bypass Type: Wormhole
      - Random Pos: **no**
      - +100 Orbit Angle
      - -150 Orbit Distance
- **Target "idran system":**
  - **If the following is true:**
    - Has Natural Wormhole: **no**
  - **Then do:**
    - **Spawn Natural Wormhole:**
      - Bypass Type: Wormhole
      - Random Pos: **no**
      - +360 Orbit Angle
      - +20 Orbit Distance
    - Link Wormholes: Event Target:Bajoran System
    - Remove star flag *"idran_system_restricted"*
    - Remove modifier **"Sealed System"**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Apply opinion modifier *"triggered_alpha_invaders"* towards Target "wormhole discoverer"
- **For every country:**
  - **Where:**
    - Is a normal country
    - **Not:** Is the same as ROOT
  - **If the following is true:**
    - Has communications with ROOT
  - **Then do:**
    - Trigger event [STH_bajoran_story.1011](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1011.md) after 28 days (random delay up to 7 days)
  - **Otherwise, if:**
    - **Any Owned Starbase:**
      - **The star system:**
        - **Distance:**
          - Source: Event Target:Idran System
          - Min Distance: at least 0
          - Max Distance: at most 150
  - **Then do:**
    - Trigger event [STH_bajoran_story.1012](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1012.md) after 28 days (random delay up to 7 days)

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_bajoran_story.1010.a`

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"idran_system"* is set
  - Remove star flag *"idran_system_restricted"*
  - Remove modifier **"Sealed System"**
- **Pick a random system:**
  - **Where:**
    - Star flag *"idran_system_restricted"* is set
  - Remove star flag *"idran_system_restricted"*
  - Remove modifier **"Sealed System"**

## After Effects

Executed after the player has picked an option (whichever it is):

- *Log: "STH_bajoran_story.1010 ended"*

## Triggered By (1)

Events that fire this event:

- [The Emissary](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1017.md) (`STH_bajoran_story.1017`) - via option 1 "The Wormhole is open."

## Triggers (3)

Events this event fires:

- [Bajoran Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1011.md) (`STH_bajoran_story.1011`) - from the event's own effects (not a specific option)
- [Idran Wormhole](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1012.md) (`STH_bajoran_story.1012`) - from the event's own effects (not a specific option)
- [`STH_quadrant_isolation.3`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [`STH_quadrant_isolation.1`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.1.md)
- depth 11: [`STH_quadrant_isolation.3`](https://www.stnewhorizons.org/ai/events/STH_quadrant_isolation.3.md)
- depth 12: [Explore the Denorios Belt](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.1010.md) (`STH_bajoran_story.1010`) <- **this event**

## Flags set by this event

`bajoran_wormhole_discovered`, `encountered_first_wormhole`, `wormhole_discoverer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
