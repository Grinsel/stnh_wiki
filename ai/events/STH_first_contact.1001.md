# STH_first_contact.1001

- **Type:** Event
- **ID:** `STH_first_contact.1001`
- **Listed in:** [Events > STH_first_contact](https://www.stnewhorizons.org/ai/events/groups/sth-first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_first_contact&selectedEvent=STH_first_contact.1001](https://www.stnewhorizons.org/events.html?namespace=STH_first_contact&selectedEvent=STH_first_contact.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_first_contact` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_first_contacts.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Global flag *"relicsOfTheSundering"* is set
- **The source:**
  - Country flag *"corillian_remnant_country"* is set
- Country flag *"first_contact_completed"* is set
- *@from = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The capital planet -> The star system:**
    - Remember this as target *"198"*
    - `_eridani_system = true`
- **Pick a random owned ship:**
  - **Where:**
    - Is Civilian: **yes**
  - Trigger event [STH_romulan_story.500](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md)

## Triggers (1)

Events this event fires:

- [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_first_contact.1001`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1001.md) <- **this event**
- depth 1: [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`)
- depth 2: [Corillian Remnant](https://www.stnewhorizons.org/ai/events/STH_romulan_story.501.md) (`STH_romulan_story.501`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
