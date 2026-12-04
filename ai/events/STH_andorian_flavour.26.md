# Negotiations

- **Type:** Event
- **ID:** `STH_andorian_flavour.26`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.26](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.26)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Negotiations (text key `STH_andorian_flavour.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_3` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn3.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

\[weytahn_ue_leader.GetName\] has reported back from Weytahn, they were successfully able to locate the Andorian forces and bring the Andorians and the Vulcans to the negotiating table. Although both sides were initially reluctant to the idea of relenquishing control of the planet, the promise of peace and avoiding a large scale war seems to have convinced both sides to look for a diplomatic solution.

The question of who retains control of the planet will be heavily influenced by our input.

The Andorians were the first species to colonise and own the planet, however its location on Vulcan's doorstep make this a strategically important world.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"weytahn_ue_leader"*

## Options (2)

1. Andoria has the original claim.
2. The risk to Vulcan is too high.

## Option 1 of 2: Andoria has the original claim.

Button text key: `STH_andorian_flavour.26.a`

### Effects

- **The leader:**
  - +250 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Set country flag *"weytahn_vulcan"*
  - Trigger event [STH_andorian_flavour.28](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`)

### Flags set

`weytahn_vulcan`

## Option 2 of 2: The risk to Vulcan is too high.

Button text key: `STH_andorian_flavour.26.b`

### Effects

- **The leader:**
  - +200 Add Experience
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Set country flag *"weytahn_vulcan"*
  - Trigger event [STH_andorian_flavour.30](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) after 3 days

### Triggers events

- [Vulcan to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`)

### Flags set

`weytahn_vulcan`

## Triggers (2)

Events this event fires:

- [Andoria to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.28.md) (`STH_andorian_flavour.28`) - from option 1
- [Vulcan to keep Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.30.md) (`STH_andorian_flavour.30`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 9.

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
- depth 9: [Negotiations](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.26.md) (`STH_andorian_flavour.26`) <- **this event**

## Flags set by this event

`weytahn_vulcan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
