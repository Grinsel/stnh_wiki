# shroud.5035

- **Type:** Event
- **ID:** `shroud.5035`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5035](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Secret Societies Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"playing_both_sides_demand"* is set
- **Then do:**
  - Remove country flag *"playing_both_sides_demand"*
- Set country flag *"playing_both_sides_demand"* (3600 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_proxy_war_started`

## Flags set by this event

`playing_both_sides_demand`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
