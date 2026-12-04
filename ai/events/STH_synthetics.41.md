# Zhat Vash: Day of Annihilation

- **Type:** Event
- **ID:** `STH_synthetics.41`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.41](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Zhat Vash: Day of Annihilation (text key `STH_synthetics.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_zhatVash2` ([image](https://www.stnewhorizons.org/pictures/zhatVash2.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Ganmadan was what ancestral Romulans called the Day of Annihilation, an event in which all life everywhere would be destroyed. The story of Ganmadan shared a common theme with the Human stories of Ragnarok and the Judgment Day and, like those stories, was an ancient myth. However, to the Zhat Vash this is no mere children's story, the time of Ganmadan is here, the synthetic world of Coppelius has been discovered and so begins our final battle against those who would destroy us... we must defend the organic way of life.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (3)

1. Understood.
2. Send the Zhat Vash's fleet.
3. This is just a story.

## Option 1 of 3: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Target "synthetic revolution country":**
  - Trigger event [STH_synthetics.42](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) (`STH_synthetics.42`)

## Option 2 of 3: Send the Zhat Vash's fleet.

Button text key: `STH_synthetics.41.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Set global flag *"sth_synthetics_coppelius_romulan_player"*
- Set country flag *"sth_synthetics_coppelius_romulan_player"*
- **Create a point of interest:**
  - Id: Coppelius Location
  - Name: Coppelius
  - Desc: Coppelius Location
  - Event Chain: Picard 1 Chain
  - Location: Event Target:Coppelius Planet

### Flags set

`sth_synthetics_coppelius_romulan_player`

## Option 3 of 3: This is just a story.

Button text key: `STH_synthetics.41.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- ***Behind the scenes:***
  - **Target "synthetic revolution country":**
    - Trigger event [STH_synthetics.42](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) after 3 days

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) (`STH_synthetics.42`)

## Triggered By (1)

Events that fire this event:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) (`STH_synthetics.42`) - from option 1, option 3

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- depth 13: [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`sth_synthetics_coppelius_romulan_player`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
