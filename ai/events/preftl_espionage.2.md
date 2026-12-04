# preftl_espionage.2

- **Type:** Event
- **ID:** `preftl_espionage.2`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.2](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Active Preftl Spynetwork: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **80:**
  - **1:**
    - **Modifier:**
      - `factor = 0`
      - Is a normal country
      - Is an Assimilator empire
      - Has policy: *"interference_subtle"* OR Has policy: *"interference_not_allowed"* OR Country flag *"united_federation_of_planets"* is set
    - Trigger event [preftl_espionage.1000](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md) after 1 days (random delay up to 20 days)
  - **1:**
    - **Modifier:**
      - `factor = 0`
      - Is not a normal country
      - Is an Assimilator empire
      - Has policy: *"interference_subtle"* OR Has policy: *"interference_not_allowed"* OR Country flag *"united_federation_of_planets"* is set
    - Trigger event [preftl_espionage.1100](https://www.stnewhorizons.org/ai/events/preftl_espionage.1100.md) after 1 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md) - from the event's own effects (not a specific option)
- [`preftl_espionage.1100`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md) <- **this event**
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md)
- depth 1: [`preftl_espionage.1100`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1100.md)
- depth 2: [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`)
- depth 2: [\[prelude_to_war_planet.GetName\]: Growing Tensions](https://www.stnewhorizons.org/ai/events/preftl_espionage.1110.md) (`preftl_espionage.1110`)
- depth 3: [\[rogue_agent_planet.GetName\]: Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1002.md) (`preftl_espionage.1002`)
- depth 4: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/preftl_espionage.1003.md) (`preftl_espionage.1003`)
- depth 5: [\[rogue_agent_planet.GetName\]: Operatives Hunted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1005.md) (`preftl_espionage.1005`)
- depth 5: [\[rogue_agent_planet.GetName\]: Media Witch Hunt](https://www.stnewhorizons.org/ai/events/preftl_espionage.1006.md) (`preftl_espionage.1006`)
- depth 5: [\[rogue_agent_planet.GetName\]: Mass Arrests](https://www.stnewhorizons.org/ai/events/preftl_espionage.1007.md) (`preftl_espionage.1007`)
- depth 5: [\[rogue_agent_planet.GetName\]: Rogue Agent Sighted](https://www.stnewhorizons.org/ai/events/preftl_espionage.1010.md) (`preftl_espionage.1010`)
- depth 6: [\[rogue_agent_planet.GetName\]: Agent Lost](https://www.stnewhorizons.org/ai/events/preftl_espionage.1021.md) (`preftl_espionage.1021`)
- depth 6: [\[rogue_agent_planet.GetName\]: Rogue Agent Eliminated](https://www.stnewhorizons.org/ai/events/preftl_espionage.1023.md) (`preftl_espionage.1023`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
