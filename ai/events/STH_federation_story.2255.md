# Whale Population

- **Type:** Event
- **ID:** `STH_federation_story.2255`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2255](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2255)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Whale Population (text key `STH_federation_story.2255.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Following a battle that raged for days, the alien probe has been destroyed along with any hope of understanding its intentions.

The wreckage of the probe is proving difficult to analyse, the materials used in its construction being beyond anything Starfleet has encountered before. Despite the difficulty, the debris looks set to provide a treasure trove of insight for the material sciences.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: WhaleProbeTimeTravelStar
  - Remember this as target *"timeTravelStar"*
- **If the following is true:**
  - Has Special Project: Search For Whales
- **Then do:**
  - **Abort Special Project:**
    - Type: Search For Whales
    - Location: Event Target:TimeTravelStar
- **If the following is true:**
  - Has Special Project: Search For Whales
- **Then do:**
  - **Abort Special Project:**
    - Type: Search For Whales
    - Location: Event Target:TimeTravelStar
- Set country flag *"whale_probe_crisis_resolved_forcefully"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.2255.a`

### Effects

- Medium Plus Fixed Minerals Reward: **yes**
- Small Scaling Energy Reward: **yes**
- **Large Scaling Research Reward:**
  - Research Type: Engineering Research
- **Small Scaling Research Reward:**
  - Research Type: Physics Research
- Add Relic: Whale Probe Sphere

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.2254`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2254.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.2254`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2254.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.2254`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2254.md)
- depth 1: [Whale Population](https://www.stnewhorizons.org/ai/events/STH_federation_story.2255.md) (`STH_federation_story.2255`) <- **this event**

## Flags set by this event

`whale_probe_crisis_resolved_forcefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
