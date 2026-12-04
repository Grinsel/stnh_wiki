# Robotic Uprising

- **Type:** Event
- **ID:** `preftl.1020`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1020](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Robotic Uprising (text key `preftl.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM.capital_scope`
- **Picture:** `GFX_evt_organic_oppression` ([image](https://www.stnewhorizons.org/pictures/organic_oppression.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

The alien civilization on \[From.Capital.GetName\] is under attack from robotic drones. Their experiments into AI have had disastrous results.

## Options (3)

1. Acknowledged.
2. They were overreaching.
3. Curious...

## Option 1 of 3: Acknowledged.

Button text key: `preftl.1020.a`

### Shows if

The option is only shown if:

- Is not Spiritualist
- Is not a Machine Empire

## Option 2 of 3: They were overreaching.

Button text key: `preftl.1020.spiritualist`

### Shows if

The option is only shown if:

- Is Spiritualist

## Option 3 of 3: Curious...

Button text key: `preftl.1020.machine`

### Shows if

The option is only shown if:

- Has authority type **Machine Intelligence**

## Triggered By (1)

Events that fire this event:

- [`preftl.1015`](https://www.stnewhorizons.org/ai/events/preftl.1015.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl.1010`](https://www.stnewhorizons.org/ai/events/preftl.1010.md)
- depth 1: [`preftl.1015`](https://www.stnewhorizons.org/ai/events/preftl.1015.md)
- depth 2: [Robotic Uprising](https://www.stnewhorizons.org/ai/events/preftl.1020.md) (`preftl.1020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
