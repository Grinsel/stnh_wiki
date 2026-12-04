# preftl_espionage.1000

- **Type:** Event
- **ID:** `preftl_espionage.1000`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1000](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1000)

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

- Is a regular empire
- Is player-controlled
- **For any country where:**
  - Country type is **Primitive**
  - Is not a Gestalt Consciousness
  - Is Pre Industrial: **no**
  - Country flag *"preftl_espionage_operation_targeted_by"* is set
  - *@root = true*
  - **Not:** Country flag *"ongoing_preftl_espionage_chain"* is set
- **Not:** Country flag *"rogue_agent_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Primitive**
    - Is Pre Industrial: **no**
    - Country flag *"preftl_espionage_operation_targeted_by"* is set
    - *@root = true*
    - **Not:** Country flag *"ongoing_preftl_espionage_chain"* is set
  - Set country flag *"ongoing_preftl_espionage_chain"*
  - Remember this as target *"rogue_agent_country"*
  - **The capital planet:**
    - Remember this as target *"rogue_agent_planet"*
- **Pick a random spy network:**
  - **Where:**
    - **The owner:**
      - Is the same as The root scope
    - **Target:**
      - Is the same as Target "rogue agent country"
  - **The leader:**
    - Remember this as target *"rogue_agent_spymaster"*
    - Exile leader as: rogue_agent_spymaster
- Set country flag *"rogue_agent_chain"*
- Trigger event [preftl_espionage.1001](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md)

## Triggered By (1)

Events that fire this event:

- [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[rogue_agent_planet.GetName\]: Rogue Agent](https://www.stnewhorizons.org/ai/events/preftl_espionage.1001.md) (`preftl_espionage.1001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl_espionage.2`](https://www.stnewhorizons.org/ai/events/preftl_espionage.2.md)
- depth 1: [`preftl_espionage.1000`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1000.md) <- **this event**

## Flags set by this event

`ongoing_preftl_espionage_chain`, `rogue_agent_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
