# Labor Camps Open

- **Type:** Event
- **ID:** `STH_occupation_situation.43`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.43](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Labor Camps Open (text key `STH_occupation_situation.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terok_nor` ([image](https://www.stnewhorizons.org/pictures/terok_nor.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

In horrifying news reports are coming in across Bajor that the Cardassians have opened up several Labor Camps across the planet, pulling in Bajoran's as slaves from local farms and population centres far and wide.

We are now little more than slaves on our planet forced to work in the most terrible of conditions.

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- Bajoran Under Cardassian Occupation: **yes**
- Bajoran Occupation Delayed Event Can Fire: **yes**

## Options (1)

1. May the Prophets help us!

## Option 1 of 1: May the Prophets help us!

Button text key: `STH_occupation_situation.43.a`

### Effects

- **The capital planet:**
  - **Add Holding:**
    - Holding: Labour Camps
    - Owner: Event Target:Cardassian Union
- Apply modifier **"Labor Camps"** for 40 years
- **Target "cardassian union":**
  - Trigger event [STH_occupation_situation.44](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) after 6 days

### Triggers events

- [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`)

## Triggered By (1)

Events that fire this event:

- [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`) - via option 1 "Terok Nor is contructed."

## Triggers (1)

Events this event fires:

- [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.40.md) (`STH_occupation_situation.40`)
- depth 1: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.41.md) (`STH_occupation_situation.41`)
- depth 2: [Terok Nor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.42.md) (`STH_occupation_situation.42`)
- depth 2: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.43.md) (`STH_occupation_situation.43`) <- **this event**
- depth 3: [Labor Camps Open](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.44.md) (`STH_occupation_situation.44`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
