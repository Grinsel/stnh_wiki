# shroud.5040

- **Type:** Event
- **ID:** `shroud.5040`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5040](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5040)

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
  - Has active modifier **Proxy Wars**
- **Then do:**
  - Remove modifier **"Proxy Wars"**
- **Export Trigger Value To Variable:**
  - Trigger: Num Proxy War
  - Variable: Proxy Wars Variable
- **If the following is true:**
  - Set variable *"proxy_wars_variable"* = \[object Object\]
- **Then do:**
  - Apply modifier **"Proxy Wars"** for mult: proxy_wars_variable, -1 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
if = {
    limit = {
        check_variable = {
            which = proxy_wars_variable
            value > 0
        }
    }
    add_modifier = {
        modifier = secret_societies_proxy_war_bonus
        mult = proxy_wars_variable
        days = -1
    }
}
```

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_proxy_war_started`

## Triggered By (2)

Events that fire this event:

- [`shroud.5045`](https://www.stnewhorizons.org/ai/events/shroud.5045.md) - via its own effects (not a specific option)
- [`shroud.5046`](https://www.stnewhorizons.org/ai/events/shroud.5046.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`shroud.5045`](https://www.stnewhorizons.org/ai/events/shroud.5045.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5045`](https://www.stnewhorizons.org/ai/events/shroud.5045.md)
- depth 1: [`shroud.5040`](https://www.stnewhorizons.org/ai/events/shroud.5040.md) <- **this event**
- depth 2: [`shroud.5046`](https://www.stnewhorizons.org/ai/events/shroud.5046.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
