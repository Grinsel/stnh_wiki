# The Art of the Bribe

- **Type:** Event
- **ID:** `STH_ferengi_flavour.100`
- **Listed in:** [Events > STH_ferengi_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.100](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_flavour` (faction: ferengi, category: misc, 13 events)
- **Title:** The Art of the Bribe (text key `STH_ferengi_flavour.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ferenginar` ([image](https://www.stnewhorizons.org/pictures/ferenginar.webp))
- **Source file:** `STH_ferengi_flavour_events.txt`

## Description

To this day, if I feel a Liquidator is under-bribing me, I'll open a channel, even if it's only for 5 slips or a strip of Latinum, and I'll complain.

People say to me, 'What are you bothering for, over a few slips?'

My answer is that the day I can't open a channel and make a two-slip transmission to save a strip of Latinum is the day I'm going to close up shop.

The Art of the Bribe is taking \[Root.Capital.GetName\] by storm, ghost-written by Trunt, the CEO of a minor orbital housing outfit Trunt Industries.

The unhelpful advice coupled with Trunt's style of speech common to the Bowog Bog region of \[Root.Capital.GetName\] has resulted in the book being widely regarded as one of the funniest pieces of Ferengi literature, however unintentional.

## Trigger Conditions

The event can only fire if:

- Species class is **Humanoid**
- Years passed: more than 40

## Options (1)

1. Outstanding.

## Option 1 of 1: Outstanding.

Button text key: `STH_ferengi_flavour.100.a`

### Effects

- Colossal Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Energy Credits
  - `value = 18`
  - `min = 250`
  - `max = 5000`
- Apply modifier **"The Art of the Bribe"** for 10 years

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
