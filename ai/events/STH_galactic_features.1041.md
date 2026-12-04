# D'Arsay Research Report: Language

- **Type:** Event
- **ID:** `STH_galactic_features.1041`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1041](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1041)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Research Report: Language (text key `STH_galactic_features.1041.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_darsayMasaka` ([image](https://www.stnewhorizons.org/pictures/darsayMasaka.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The D'Arsay group of languages continues to baffle even our most advanced universal translator algorithms and self-learning neural networks. The level of complexity and information density the D'Arsay pictographic script offers might explain the overwhelming corrupting elements we encountered when we first activated the Archive.

Each pictograph can correspond to hundreds of different meaning, depending on subtle nuances of syntax, dialect, mode of approach and even the relative social position of the speaker to the potential reader of the text. Wise scholars and lore-masters often not only play tricks with the use of archaic words, but also archaic rules of grammar and reference modes that can lade a simple-looking text with symbolism and portents. We can only imagine the kind of communication devices and self-learning algorithms that were required to make modern-day D'Arsay culture make any sense to itself. What could this civilisation have evolved to if it ever had the chance and managed to discover Warp technology?

## Trigger Conditions

The event can only fire if:

- **Any Owned Megastructure:**
  - Is Megastructure Type: D'Arsay Array
- **Not:** Country flag *"recentDarsayFluff"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `UNDERSTOOD`

### Effects

- ***Behind the scenes:***
  - Set country flag *"recentDarsayFluff"* (720 days)
- **Add Stored Research:**
  - Type: Society
  - `amount = 50`

### Flags set

`recentDarsayFluff`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`recentDarsayFluff`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
