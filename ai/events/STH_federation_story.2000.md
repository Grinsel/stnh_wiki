# STH_federation_story.2000

- **Type:** Event
- **ID:** `STH_federation_story.2000`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2000](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Is Tng Era: **no**
- Years passed: at least 124
- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set OR Country flag *"confederacy_of_earth"* is set
- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Global flag *"STH_canon_mode_on"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_federation_story.2001](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) after 360 days (random delay up to 100 days)
    - **50:**
      - Trigger event [STH_federation_story.3000](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) after 360 days (random delay up to 100 days)
- **If the following is true:**
  - Global flag *"STH_canon_mode_on"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_federation_story.2001](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) after 900 days (random delay up to 100 days)
    - **50:**
      - Trigger event [STH_federation_story.3000](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) after 360 days (random delay up to 100 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`
- `on_game_start_country`

## Triggers (2)

Events this event fires:

- [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md) - from the event's own effects (not a specific option)
- [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md) <- **this event**
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2201.md) (`STH_federation_story.2201`)
- depth 3: [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 3: [Strange Vessel approaching Human homeworld](https://www.stnewhorizons.org/ai/events/STH_federation_story.3002.md) (`STH_federation_story.3002`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.2209`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md)
- depth 4: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2213.md) (`STH_federation_story.2213`)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2214.md) (`STH_federation_story.2214`)
- depth 5: [V'Ger at a standstill](https://www.stnewhorizons.org/ai/events/STH_federation_story.3006.md) (`STH_federation_story.3006`)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- depth 7: [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md) (`STH_federation_story.3018`)
- depth 8: [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`)
- depth 8: [`STH_federation_story.3019`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3019.md)
- depth 9: [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3012.md) (`STH_federation_story.3012`)
- depth 9: [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`)
- depth 9: [V'Ger turns hostile!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) (`STH_federation_story.3016`)
- depth 9: [V'Ger and \[vger_scientist.GetName\] vanish!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3017.md) (`STH_federation_story.3017`)
- depth 10: [`STH_federation_story.3014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md)
- depth 11: [V'Ger departs sensor range.](https://www.stnewhorizons.org/ai/events/STH_federation_story.3015.md) (`STH_federation_story.3015`)
- depth 4: [`STH_federation_story.2256`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2256.md)
- depth 4: [`STH_federation_story.2203`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2203.md)
- depth 6: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2208.md) (`STH_federation_story.2208`)
- depth 7: [`STH_federation_story.2207`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2207.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
