# Gallitep labor camp

- **Type:** Event
- **ID:** `STH_occupation_situation.45`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.45](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Gallitep labor camp (text key `STH_occupation_situation.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Our latest labor camp, Gallitep is ready to open its doors to a Bajoran workforce for the first time, this marks a new and exciting period in our occupation of Bajor as both a reminder to the natives that we are their better in every way and that there are fates worse than death when it comes to disobeying our commands.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Sth Bajoran Occupation Set Gallitep: **yes**
- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.46](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.46.md) after 6 days

### Triggers events

- [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.46.md) (`STH_occupation_situation.46`)

## Triggers (1)

Events this event fires:

- [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.46.md) (`STH_occupation_situation.46`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.45.md) (`STH_occupation_situation.45`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.45.md) (`STH_occupation_situation.45`) <- **this event**
- depth 1: [Gallitep labor camp](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.46.md) (`STH_occupation_situation.46`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
