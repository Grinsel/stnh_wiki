# Relics of the Sundering

- **Type:** Event
- **ID:** `STH_romulan_story.600`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.600](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Relics of the Sundering (text key `STH_romulan_story.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_relicsOfTheSundering1` ([image](https://www.stnewhorizons.org/pictures/relicsOfTheSundering1.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

Despite months of searching for any more sign of vessels from the Sundering, sensors have picked up nothing that could possibly be another vessel. It appears that we have uncovered all there is to uncover.

This epic project and the recovery of five of the eleven ships is unheard of, and triumphal parades are being held throughout the streets and cities of \[Root.Capital.GetName\], bringing our people closer together.

This truly is a great time to be a \[Root.GetSpeciesName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"sundering_1_complete"* is set
- Country flag *"sundering_2_complete"* is set
- Country flag *"sundering_3_complete"* is set
- Country flag *"sundering_4_complete"* is set
- Country flag *"sundering_5_complete"* is set

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_romulan_story.600.a`

### Effects

- End event chain: *"relics_of_the_sundering_chain"*
- Large Scaling Unity Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `relics_of_the_sundering_chain`

- **Title:** none in the data
- **Counters:** `relics_of_the_sundering_chain_ships` (goal )
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (16):** [The Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.500.md) (`STH_romulan_story.500`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.510.md) (`STH_romulan_story.510`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.511.md) (`STH_romulan_story.511`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.512.md) (`STH_romulan_story.512`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.520.md) (`STH_romulan_story.520`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.521.md) (`STH_romulan_story.521`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.522.md) (`STH_romulan_story.522`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.530.md) (`STH_romulan_story.530`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.531.md) (`STH_romulan_story.531`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.532.md) (`STH_romulan_story.532`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.540.md) (`STH_romulan_story.540`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.541.md) (`STH_romulan_story.541`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.542.md) (`STH_romulan_story.542`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.550.md) (`STH_romulan_story.550`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.551.md) (`STH_romulan_story.551`), [Relics of the Sundering](https://www.stnewhorizons.org/ai/events/STH_romulan_story.552.md) (`STH_romulan_story.552`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
