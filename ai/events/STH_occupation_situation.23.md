# STH_occupation_situation.23

- **Type:** Event
- **ID:** `STH_occupation_situation.23`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.23](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.23)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Current Stage: The Occupation.
  - Has Situation Flag: Situation Bajoran Occupation S1 Cooldown

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Timed Situation Flag:**
  - Flag: Situation Bajoran Occupation S1 Cooldown
  - `days = 100`
- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - Has Situation Flag: Situation Bajoran Occupation S1 Vedek
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.27](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) after 40 days (random delay up to 15 days)
    - **Set Timed Situation Flag:**
      - Flag: Situation Bajoran Occupation S1 Vedek
      - `days = 2000`
  - **20:**
    - **Modifier:**
      - `factor = 0`
      - **Any Galaxy Planet:**
        - Has Carrier Flag: Planet Bajor
        - Has active modifier **Valiant Citizens**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.35](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.35.md) after 20 days (random delay up to 15 days)
  - **20:**
    - **Modifier:**
      - `factor = 0`
      - **Any Galaxy Planet:**
        - Has Carrier Flag: Planet Bajor
        - Has active modifier **Terror Victims**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.34](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.34.md) after 20 days (random delay up to 15 days)
  - **20:**
    - **Modifier:**
      - `factor = 0`
      - **Any Galaxy Planet:**
        - Has Carrier Flag: Planet Bajor
        - Has active modifier **Unrest (Pacifist Attraction)**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.33](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.33.md) after 20 days (random delay up to 15 days)
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - **Not:** Has Situation Flag: Situation Bajoran Occupation Gallitep
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.47](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.47.md) after 20 days (random delay up to 15 days)
  - **5:**
    - **Modifier:**
      - `factor = 1.5`
      - Has Situation Flag: Situation Bajoran Occupation Gallitep
    - **Modifier:**
      - `factor = 0`
      - **Not:** Has Situation Flag: Situation Bajoran Occupation Resistance
    - **Pick a random country:**
      - **Where:**
        - Country flag *"bajoran_republic"* is set
      - Trigger event [STH_occupation_situation.48](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) after 5 days (random delay up to 2 days)
  - **30:**

## Triggers (6)

Events this event fires:

- [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`) - from the event's own effects (not a specific option)
- [Pacifists Voice their Concern](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.33.md) (`STH_occupation_situation.33`) - from the event's own effects (not a specific option)
- [Explosions Heard](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.34.md) (`STH_occupation_situation.34`) - from the event's own effects (not a specific option)
- [Riots Averted](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.35.md) (`STH_occupation_situation.35`) - from the event's own effects (not a specific option)
- [News from Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.47.md) (`STH_occupation_situation.47`) - from the event's own effects (not a specific option)
- [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_occupation_situation.23`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.23.md) <- **this event**
- depth 1: [Religious Leader Speaks Out](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.27.md) (`STH_occupation_situation.27`)
- depth 1: [Pacifists Voice their Concern](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.33.md) (`STH_occupation_situation.33`)
- depth 1: [Explosions Heard](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.34.md) (`STH_occupation_situation.34`)
- depth 1: [Riots Averted](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.35.md) (`STH_occupation_situation.35`)
- depth 1: [News from Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.47.md) (`STH_occupation_situation.47`)
- depth 1: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.48.md) (`STH_occupation_situation.48`)
- depth 2: [Bajoran Dissent](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.28.md) (`STH_occupation_situation.28`)
- depth 2: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.49.md) (`STH_occupation_situation.49`)
- depth 2: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.50.md) (`STH_occupation_situation.50`)
- depth 3: [Vedek Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.29.md) (`STH_occupation_situation.29`)
- depth 3: [Population Arrested](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.30.md) (`STH_occupation_situation.30`)
- depth 3: [\[BajoranReligiousLeader.GetName\] Executed](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.31.md) (`STH_occupation_situation.31`)
- depth 3: [A message from Cardassia](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.32.md) (`STH_occupation_situation.32`)
- depth 3: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.51.md) (`STH_occupation_situation.51`)
- depth 3: [Liberation of Gallitep](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.52.md) (`STH_occupation_situation.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
