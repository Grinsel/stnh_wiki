# Gaudaal's Lament

- **Type:** Event
- **ID:** `STH_bajoran_flavour.1`
- **Listed in:** [Events > STH_bajoran_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_flavour&selectedEvent=STH_bajoran_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_flavour` (faction: bajoran, category: misc, 7 events)
- **Title:** Gaudaal's Lament (text key `STH_bajoran_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_flavour_events.txt`

## Description

Cleansing the mirror in form

of mind with the pollen of the Moreka

you witness the unblemished glory of the Prophets.

You are the trusted emissary

you are the avatar of incomparable strength.

All the unattainable tasks in the world

become easily attainable with your grace.

Akorem Laan grows in fame with each new poem he pens. The Kai in particular is known to find great joy in his works, with Akorem's latest piece Gaudaal's Lament no exception.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- Years passed: fewer than 100

## Options (1)

1. Inspiring.

## Option 1 of 1: Inspiring.

Button text key: `STH_bajoran_flavour.1.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"Gaudaal's Lament"** for 10 years

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
