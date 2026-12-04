# Whale Population

- **Type:** Event
- **ID:** `STH_federation_story.2253`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2253](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2253)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Whale Population (text key `STH_federation_story.2253.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe7` ([image](https://www.stnewhorizons.org/pictures/whaleProbe7.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The humpback whales returned from the past appear to be thriving in Earth's present day waters. While the two appear to be a breeding pair, efforts to restore their population will be challenging though not impossible with the use of advanced genetic techniques.

Already teams across the \[Root.GetName\] are making progress in communicating with the whales, and scientists expect a substantial boost to the Terran marine sciences.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Earth
  - Remember this as target *"sol_earth"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_federation_story.2253.a`

### Effects

- **Target "sol earth":**
  - Apply modifier **"Humpback Whale Population"**
  - Add deposit: **Humpback Whales**
- Set country flag *"whale_probe_crisis_resolved_peacefully"*
- Remove country flag *"wrath_of_khan_era_crisis_ongoing"*
- Add Research Option: Cetacean Studies

### Flags set

`whale_probe_crisis_resolved_peacefully`

## Triggered By (1)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2251.md) (`STH_federation_story.2251`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2224.md) (`STH_federation_story.2224`)
- depth 5: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`)
- depth 6: [`STH_federation_story.2250`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2250.md)
- depth 7: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2251.md) (`STH_federation_story.2251`)
- depth 8: [Whale Population](https://www.stnewhorizons.org/ai/events/STH_federation_story.2253.md) (`STH_federation_story.2253`) <- **this event**

## Flags set by this event

`whale_probe_crisis_resolved_peacefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
