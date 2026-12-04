# STH_andorian_flavour.10

- **Type:** Event
- **ID:** `STH_andorian_flavour.10`
- **Listed in:** [Events > STH_andorian_flavour](groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.10](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Source file:** `STH_andorian_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- Years passed: more than 3
- Target "vulcan high command" exists
- Country flag *"andorian_empire"* is set
- Has Established Contact: Event Target:United Earth
- Sth Reg Galaxy Maps: **yes**
- **None of the following:**
  - **For any country where:**
    - Country flag *"syrrannite_crisis"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_andorian_flavour.11](STH_andorian_flavour.11.md) after 40 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Weytahn](STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](STH_andorian_flavour.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andorian_flavour.10`](STH_andorian_flavour.10.md) <- **this event**
- depth 1: [Weytahn](STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 3: [Vulcan hands Weytahn to Andoria](STH_andorian_flavour.32.md) (`STH_andorian_flavour.32`)
- depth 4: [Andorian troops on Paan Mokar](STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 4: [Troops successfully deployed to Weytahn](STH_andorian_flavour.31.md) (`STH_andorian_flavour.31`)
- depth 5: [Andor seizes former colony](STH_andorian_flavour.15.md) (`STH_andorian_flavour.15`)
- depth 5: [Vulcan escalates Weytahn conflict](STH_andorian_flavour.16.md) (`STH_andorian_flavour.16`)
- depth 5: [Raid unsuccessful](STH_andorian_flavour.19.md) (`STH_andorian_flavour.19`)
- depth 5: [Andorian forces captured](STH_andorian_flavour.21.md) (`STH_andorian_flavour.21`)
- depth 5: [Our forces removed from Weytahn](STH_andorian_flavour.22.md) (`STH_andorian_flavour.22`)
- depth 5: [Incoming communication from Vulcan](STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`)
- depth 6: [Andor declares war](STH_andorian_flavour.17.md) (`STH_andorian_flavour.17`)
- depth 6: [Andor and Vulcan go to war](STH_andorian_flavour.18.md) (`STH_andorian_flavour.18`)
- depth 6: [Andoria backs down](STH_andorian_flavour.20.md) (`STH_andorian_flavour.20`)
- depth 6: [Andor withdraws from Weytahn](STH_andorian_flavour.23.md) (`STH_andorian_flavour.23`)
- depth 6: [`STH_andorian_flavour.25`](STH_andorian_flavour.25.md)
- depth 7: [`STH_andorian_flavour.27`](STH_andorian_flavour.27.md)
- depth 8: [Andoria to keep Weytahn](STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`)
- depth 9: [Weytahn Demilitarised](STH_andorian_flavour.33.md) (`STH_andorian_flavour.33`)
- depth 9: [Weytahn not Demilitarised](STH_andorian_flavour.34.md) (`STH_andorian_flavour.34`)
- depth 9: [Negotiations](STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`)
- depth 10: [Vulcan to keep Weytahn](STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`)
- depth 11: [`STH_andorian_flavour.29`](STH_andorian_flavour.29.md)

---

[Events index](index.md) | [All areas](../index.md)
