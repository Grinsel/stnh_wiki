# D'Arsay Research Report: Anthropological Summary

- **Type:** Event
- **ID:** `STH_galactic_features.1040`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1040](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** D'Arsay Research Report: Anthropological Summary (text key `STH_galactic_features.1040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_darsayMasaka` ([image](https://www.stnewhorizons.org/pictures/darsayMasaka.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Our initial conclusions concerning the ancient D'Arsay civilisation were incorrect: this was not a single a polity. Instead, it seems that over a 100 million years ago, a collection of small kingdoms and villagers slowly adopted a single syncretic pantheon. Local city gods and creation myths were integrated with one another, allowing for a single unifying ethos to emerge. Before their extinction, all D'Arsay polities shared many ideals in arts, philosophy and theology while still keeping their own unique histories, languages, government and currency.

Despite this individuality, two names continue to appear consistently in almost every article we have recovered from the archive: Masaka and Korgano, the prime goddess and god of the D'Arsay pan-global pantheon. It seems those gods held more than a simple symbolic importance, as those names even appeared on government documents. In addition, major market trends and political decisions were assigned, or even seemingly blamed, on one of those two. Exactly why that remains a mystery. More research is required.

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
