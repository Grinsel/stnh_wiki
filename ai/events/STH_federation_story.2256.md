# STH_federation_story.2256

- **Type:** Event
- **ID:** `STH_federation_story.2256`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2256](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2256)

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

- Country flag *"whale_probe_crisis"* is set
- **Not:** Country flag *"whale_probe_route_issued"* is set
- **None of these:**
  - Country flag *"whale_probe_crisis_resolved_peacefully"* is set
  - Country flag *"whale_probe_crisis_resolved_forcefully"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Sol Earth
- **Any one of:**
  - Target "whale probe fleet" exists
  - **For any country where:**
    - Country flag *"whale_probe_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"whale_probe_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "whale probe fleet" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"whale_probe_country"* is set
      - **For any owned fleet where:**
        - Fleet flag *"whale_probe_fleet"* is set
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"whale_probe_fleet"* is set
      - Remember this globally as target *"whale_probe_fleet"*
- **If the following is true:**
  - Target "whale probe fleet" exists
  - **Target "whale probe fleet":**
    - Fleet flag *"whale_probe_fleet"* is set
    - **None of the following:**
      - **The star system:**
        - **Any System Planet:**
          - Has Carrier Flag: Sol Earth
- **Then do:**
  - **Target "whale probe fleet":**
    - Trigger event [STH_federation_story.2202](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md)
- depth 4: [`STH_federation_story.2256`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2256.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
