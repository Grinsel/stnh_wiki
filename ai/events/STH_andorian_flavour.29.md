# STH_andorian_flavour.29

- **Type:** Event
- **ID:** `STH_andorian_flavour.29`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.29](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_andorian_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_earth"* is set
    - Is player-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
    - Trigger event [STH_andorian_flavour.30](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md)
- **If the following is true:**
  - **For any country where:**
    - Country flag *"vulcan_high_command"* is set
    - Is player-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"vulcan_high_command"* is set
    - Trigger event [STH_andorian_flavour.30](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md)
- **If the following is true:**
  - **For any country where:**
    - Country flag *"andorian_empire"* is set
    - Is player-controlled
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Trigger event [STH_andorian_flavour.30](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md)
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
    - Trigger event [STH_andorian_flavour.30](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md)

## Triggers (1)

Events this event fires:

- [Vulcan to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`)
- depth 6: [`STH_andorian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md)
- depth 7: [`STH_andorian_flavour.27`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.27.md)
- depth 8: [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`)
- depth 9: [Negotiations](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`)
- depth 10: [Vulcan to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`)
- depth 11: [`STH_andorian_flavour.29`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.29.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
