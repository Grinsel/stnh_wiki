# The Never-Ending Sacrifice

- **Type:** Event
- **ID:** `STH_cardassian_flavour.1`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** The Never-Ending Sacrifice (text key `STH_cardassian_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

And so Maric found himself again before the thieves, their cart filled with the many things they had stolen from the village store. He knew he could turn back, that he could return home to the loving arms of Mela and the children, and who would think less of him?

But he would think less.

The villainous pair had robbed the state itself. Cardassia itself. And that could not be left unpunished, even if it might cost him his life in doing so...

Ulan Corac has published his novel The Never-Ending Sacrifice to universal praise on Cardassia. A defining example of the repetitive epic genre, the chronicle of seven generations of the Ularc family has inspired readers across all Cardassian space and reaffirmed their commitment to family and state.

\[Root.GetRulerTitle\] \[Root.GetRulerName\] has already proposed the work be required reading in all schools.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 25
- Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"theNeverEndingSacrifice"*

## Options (1)

1. Inspiring!

## Option 1 of 1: Inspiring!

Button text key: `STH_cardassian_flavour.1.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"The Never Ending Sacrifice"** for 3600 days
- Add Relic: The Never Ending Sacrifice

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`theNeverEndingSacrifice`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
