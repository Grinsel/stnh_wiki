# Vedek Assembly

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.133`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.133](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.133)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Vedek Assembly (text key `STH_bajoran_mechanics.133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

Attempting to consult the Orb of Prophecy and Change, \[Root.GetRulerTitle\] \[Root.GetRulerName\] spends hours in the Orb Chamber only to see nothing.

News of the \[Root.GetRulerTitle\]'s failure to be judged worthy by the Prophets soon spreads.

## Options (1)

1. It is the Prophets' will.

## Option 1 of 1: It is the Prophets' will.

Button text key: `STH_bajoran_mechanics.133.a`

### Effects

- Apply modifier **"Failed Orb Experience"** for 100 days
- ***Behind the scenes:***
  - **If the following is true:**
    - Set variable *"bajoranPiety"* = \[object Object\]
  - **Then do:**
    - Set variable *"bajoranPiety"* = -10
  - ***Behind the scenes:***
    - Apply modifier **"Relic Activation Cooldown"** for 100 days

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    if = {
        limit = {
            check_variable = {
                which = bajoranPiety
                value > 9
            }
        }
        change_variable = {
            which = bajoranPiety
            value = -10
        }
    }
    hidden_effect = {
        add_modifier = {
            modifier = relic_activation_cooldown
            days = 100
        }
    }
}
```

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
