# V'Ger departs the Sol System

- **Type:** Event
- **ID:** `STH_federation_story.3013`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3013](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** V'Ger departs the Sol System (text key `STH_federation_story.3013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe6` ([image](https://www.stnewhorizons.org/pictures/vger_probe5.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Apparently satisfied with the words from its visitors, the V'Ger probe promptly beamed the crew back to their ship and turns intent on departing the system in search of more knowledge.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "vger probe fleet":**
  - Trigger event [STH_federation_story.3014](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md) after 7 days

## Options (1)

1. Earth is safe.

## Option 1 of 1: Earth is safe.

Button text key: `STH_federation_story.3013.a`

### Effects

- Set country flag *"vger_probe_crisis_resolved_peacefully"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_scientist"* is set
  - +100 Add Experience
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"vger_leader"* is set
  - +500 Add Experience

### Flags set

`vger_probe_crisis_resolved_peacefully`

## Triggered By (1)

Events that fire this event:

- [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`) - via option 4 "Attempt to convince V'Ger that the quest for knowledge is never complete."

## Triggers (1)

Events this event fires:

- [`STH_federation_story.3014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md) - from the event's own effects (not a specific option)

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
- depth 9: [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`) <- **this event**

## Flags set by this event

`vger_probe_crisis_resolved_peacefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
