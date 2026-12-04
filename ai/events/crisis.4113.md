# Crisis Repealed

- **Type:** Event
- **ID:** `crisis.4113`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4113](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** Crisis Repealed (text key `crisis.4110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_diplomatic_visit` ([image](https://www.stnewhorizons.org/pictures/diplomatic_visit.webp))
- **Source file:** `nemesis_crisis_events.txt`

## Description

The Galactic Imperium has repealed the resolution declaring us a "crisis" and all Imperial forces have been ordered to stand down. Their \[gal_emperor.GetRulerTitle\] has commanded the cessation of all hostilities against us... for now.

## Options (2)

1. So they came to their senses.
2. They fear us!

## Option 1 of 2: So they came to their senses.

Button text key: `crisis.4111.a`

### Shows if

The option is only shown if:

- Is not homicidal
- **Not:** Has ascension perk **The Weak will Perish**

## Option 2 of 2: They fear us!

Button text key: `crisis.4111.b`

### Shows if

The option is only shown if:

- Is homicidal OR Has ascension perk **The Weak will Perish**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
