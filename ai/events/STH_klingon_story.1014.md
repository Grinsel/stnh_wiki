# Augmented Realities

- **Type:** Event
- **ID:** `STH_klingon_story.1014`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1014](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Augmented Realities (text key `STH_klingon_story.1014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The Human Augment virus has been cured, and our people have returned to their original appearance. We are \[Root.GetSpeciesName\] name again!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"augmentVirus"*
- Klingon Augments Inactive: **yes**
- End event chain: *"augmented_realities_chain"*

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_story.1014.a`

### Effects

- Remove modifier **"Augment Virus"**
- Medium Fixed Influence Reward: **yes**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `augmented_realities_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonAugmentProject`
- **Source file:** `STH_klingon_event_chains.txt`
- **Other events referring to it (2):** [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`), [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
