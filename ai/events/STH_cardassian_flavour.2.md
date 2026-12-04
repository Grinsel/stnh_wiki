# Enigma Tales

- **Type:** Event
- **ID:** `STH_cardassian_flavour.2`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.2](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Enigma Tales (text key `STH_cardassian_flavour.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Ulim heard the door chime and finished the glass of Kanar he clutched before switching off the lock. Turning at last, he saw the silhouette bold against the brightness of the hallway beyond, an elegant dark matter cloud before a supernova.

He placed the Kanar bottle in the desk drawer and discreetly pulled out his disruptor before turning on the room illumination.

'Come on in.'

She slid forward, the side-strands of her hair swaying, before at last sitting on the edge of Ulim's desk.

'I'm told you're an Investigator. A good one. Well, I know someone you really should be investigating...'

Golu Shoggoth's 'Enigma Tales' series of novels have enjoyed widespread acclaim across the Cardassian Union. The genre focuses on the work of dedicated, if sometimes flawed, Public Investigators and their unceasing efforts to uncover the crimes of the guilty.

While \[Root.GetRulerTitle\] \[Root.GetRulerName\] has refrained from endorsing the works publicly, with many believing a concern for the less than perfect personal characteristics of Shoggoth's protagonists, the people are nonetheless given to new appreciation for the work of our criminal investigators.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 50
- Country flag *"cardassian_union"* is set
- Country flag *"theNeverEndingSacrifice"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"enigmaTales"*

## Options (1)

1. Fascinating!

## Option 1 of 1: Fascinating!

Button text key: `STH_cardassian_flavour.2.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- Apply modifier **"Enigma Tales"** for 3600 days
- Add Relic: Enigma Tales

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`enigmaTales`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
