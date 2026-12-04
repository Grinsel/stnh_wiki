# The Fifth Scroll

- **Type:** Event
- **ID:** `STH_garidian.1`
- **Listed in:** [Events > STH_garidian](https://www.stnewhorizons.org/ai/events/groups/sth-garidian.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_garidian&selectedEvent=STH_garidian.1](https://www.stnewhorizons.org/events.html?namespace=STH_garidian&selectedEvent=STH_garidian.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_garidian` (faction: generic, category: misc, 1 events)
- **Title:** The Fifth Scroll (text key `STH_garidian.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `GFX_evt_alien_propaganda` ([image](https://www.stnewhorizons.org/pictures/alien_propaganda.webp))
- **Source file:** `STH_garidian_flavour_events.txt`

## Description

Thousand years ago the Lawgiver wrote four scrolls in order to establish the structure of Garidian society. The scrolls define such things as the Garidian code of honor, government, religion, as well as the privileges of the Patrician class.

There is an old legend about the fifth scroll that was supposed to outline privileges and responsibilities of the Plebeian class. However, as the legend states, the Lawgiver was forced to leave the planet before he could reveal the fifth scroll.

This story has recently become especially popular among the lower classes of Garidians.

## Trigger Conditions

The event can only fire if:

- Country flag *"garidian_republic"* is set
- **Not:** Country flag *"fifth_scroll_completed"* is set
- Years passed: more than 5
- Enterprise Era: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fifth_scroll_completed"*

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

### Effects

- **Pick a random owned planet:**
  - Apply modifier **"Discontent among the Plebeian class."** for 720 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Flags set by this event

`fifth_scroll_completed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
