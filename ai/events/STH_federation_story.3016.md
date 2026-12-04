# V'Ger turns hostile!

- **Type:** Event
- **ID:** `STH_federation_story.3016`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3016](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** V'Ger turns hostile! (text key `STH_federation_story.3016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe2` ([image](https://www.stnewhorizons.org/pictures/vger_probe.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

It appears our attempts to convince V'Ger to continue its mission and leave Earth were not successful and the probe now views our attempts to convince it to leave as a hostile motion.

It reiterates that all life on Earth is an infestation and will be removed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vger_probe_country"* is set
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"vger_probe_fleet"* is set
    - Trigger event [STH_federation_story.3019](https://www.stnewhorizons.org/ai/events/STH_federation_story.3019.md)

## Options (1)

1. We must defend Earth.

## Option 1 of 1: We must defend Earth.

Button text key: `STH_federation_story.3016.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_scientist"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- Set global flag *"vger_becomes_hostile"*
- Set country flag *"vger_becomes_hostile"*

### Flags set

`vger_becomes_hostile`

## Triggered By (1)

Events that fire this event:

- [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`) - via option 4 "Attempt to convince V'Ger that the quest for knowledge is never complete."

## Triggers (1)

Events this event fires:

- [`STH_federation_story.3019`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3019.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- depth 8: [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`)
- depth 9: [V'Ger turns hostile!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) (`STH_federation_story.3016`) <- **this event**

## Flags set by this event

`vger_becomes_hostile`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
