# shroud.5050

- **Type:** Event
- **ID:** `shroud.5050`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5050](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Repeat while:**
  - Count: Local Num Attackers
  - **Where:**
    - **Not:** Country flag *"proxy_war_busted"* is set
  - **:**
    - +10 Chance
    - Set country flag *"proxy_war_busted"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_proxy_war_started`

## Flags set by this event

`proxy_war_busted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
