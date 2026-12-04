# V'Ger departs sensor range.

- **Type:** Event
- **ID:** `STH_federation_story.3015`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3015](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** V'Ger departs sensor range. (text key `STH_federation_story.3015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vgerprobe6` ([image](https://www.stnewhorizons.org/pictures/vger_probe5.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Our long-range tracking station reports back that it can no longer detect the V'Ger probe, it appears to have vanished to continue its mission.

Our scientists report back that before it left V'Ger transferred a vast quantity of data back to our databanks!

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_federation_story.3015.a`

### Effects

- Set country flag *"vger_probe_crisis_resolved_peacefully"*
- **Randomly choose one of:**
  - **10:**
    - **Large Scaling Research Reward:**
      - Research Type: Engineering Research
  - **10:**
    - **Medium Scaling Research Reward:**
      - Research Type: Physics Research
  - **10:**
    - **Medium Scaling Research Reward:**
      - Research Type: Society Research
  - **10:**
    - **Large Scaling Research Reward:**
      - Research Type: Physics Research
  - **10:**
    - **Very Large Scaling Research Reward:**
      - Research Type: Engineering Research

### Flags set

`vger_probe_crisis_resolved_peacefully`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.3014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 11.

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
- depth 9: [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`)
- depth 10: [`STH_federation_story.3014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md)
- depth 11: [V'Ger departs sensor range.](https://www.stnewhorizons.org/ai/events/STH_federation_story.3015.md) (`STH_federation_story.3015`) <- **this event**

## Flags set by this event

`vger_probe_crisis_resolved_peacefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
