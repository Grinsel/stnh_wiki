# 'qul naj'

- **Type:** Event
- **ID:** `STH_klingon_flavour.100`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** 'qul naj' (text key `STH_klingon_flavour.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

qaStaHvIS vIja' HeH 'etlh, SuS pegh pe''egh, chIm'e' 'e'.

Hagh be'Hom. Hurgh jIb pemHov bot.

rur lam yav juS poH.

K'Ratak's epic novel 'qul naj' has inspired billions across the \[Root.GetName\]. The story describes a young warrior's pilgrimage to the fire mountains, with the text praised for its elegance and harsh beauty.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- Years passed: more than 15

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_flavour.100.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"'qul naj'"** for 10 years

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
