# STH_first_contact.1000

- **Type:** Event
- **ID:** `STH_first_contact.1000`
- **Listed in:** [Events > STH_first_contact](https://www.stnewhorizons.org/ai/events/groups/sth-first-contact.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_first_contact&selectedEvent=STH_first_contact.1000](https://www.stnewhorizons.org/events.html?namespace=STH_first_contact&selectedEvent=STH_first_contact.1000)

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

- **The source:**
  - Country flag *"warpcapable_age"* is set OR Country flag *"static_minorRace"* is set OR Country flag *"static_primitive"* is set OR Country flag *"start_77_static_primitive"* is set
- Country flag *"first_contact_completed"* is set
- *@from = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Trigger event [STH_warpcapable.2](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md)
  - Remember this as target *"contact_empire"*
- Trigger event [STH_warpcapable.2](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`)
- depth 3: [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`)
- depth 4: [`STH_first_contact.1000`](https://www.stnewhorizons.org/ai/events/STH_first_contact.1000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
