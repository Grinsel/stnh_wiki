# STH_united_earth_story.10

- **Type:** Event
- **ID:** `STH_united_earth_story.10`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_united_earth_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Target "xindi probe target country" exists
- The source exists
- **The source:**
  - Country flag *"xindi_probe_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - Remember this as target *"solEarth"*
- **If the following is true:**
  - The source's source exists
  - **Not:** Target "xindiProbeDebris" exists
- **Then do:**
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Fromfromfrom
    - **Entity Offset:**
      - `min = 10`
      - `max = 20`
    - **Entity Offset Height:**
      - `min = 10`
      - `max = 15`
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: XindiProbeDebris
    - Remember this globally as target *"xindiProbeDebris"*
- **Otherwise, if:**
  - **Not:** Target "xindiProbeDebris" exists
- **Then do:**
  - **Create Ambient Object:**
    - Type: Alien Probe Debris
    - Location: Event Target:SolEarth
    - **Entity Offset:**
      - `min = 10`
      - `max = 20`
    - **Entity Offset Height:**
      - `min = 10`
      - `max = 15`
  - **Last Created Ambient Object:**
    - Set Ambient Object Flag: XindiProbeDebris
    - Remember this globally as target *"xindiProbeDebris"*
- **Target "xindi probe target country":**
  - **If the following is true:**
    - **Not:** Country flag *"temp_STH_united_earth_story11"* is set
  - **Then do:**
    - Set country flag *"temp_STH_united_earth_story11"* (3 days)
    - **Pick a random owned planet:**
      - **Where:**
        - **The planet:**
          - Has Carrier Flag: Sol Earth
      - **The planet:**
        - **Carrier Event:**
          - Id: STH United Earth Story.11
    - **If the following is true:**
      - Is player-controlled
      - **Not:** Has Special Project: Analyse Debris
    - **Then do:**
      - **Enable special project:**
        - Name: Analyse Debris
        - Location: Event Target:XindiProbeDebris
        - Owner: Event Target:Xindi Probe Target Country
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Science Ship**
          - The leader exists
        - **Weights:**
          - `base = 1`
          - **Modifier:**
            - `factor = 1000`
            - Ship flag *"flag_ship_nx"* is set OR Ship flag *"flag_ship"* is set
        - Trigger event [STH_united_earth_story.14](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) after 30 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md) <- **this event**
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.18.md) (`STH_united_earth_story.18`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md) (`STH_united_earth_story.19`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md) (`STH_united_earth_story.33`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.34.md) (`STH_united_earth_story.34`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md) (`STH_united_earth_story.37`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md) (`STH_united_earth_story.41`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.42.md) (`STH_united_earth_story.42`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.81.md) (`STH_united_earth_story.81`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.82.md) (`STH_united_earth_story.82`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.83.md) (`STH_united_earth_story.83`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.84.md) (`STH_united_earth_story.84`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.85.md) (`STH_united_earth_story.85`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.46.md) (`STH_united_earth_story.46`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.48.md) (`STH_united_earth_story.48`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.86.md) (`STH_united_earth_story.86`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.87.md) (`STH_united_earth_story.87`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.70.md) (`STH_united_earth_story.70`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.71.md) (`STH_united_earth_story.71`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.72.md) (`STH_united_earth_story.72`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.51.md) (`STH_united_earth_story.51`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.74.md) (`STH_united_earth_story.74`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md) (`STH_united_earth_story.75`)

## Flags set by this event

`temp_STH_united_earth_story11`, `xindiProbeDebris`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
