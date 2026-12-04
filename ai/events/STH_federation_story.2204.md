# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2204`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2204](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The \[From.GetName\] has entered the \[whaleProbeSpawnSystem.GetName\] system, its sensors confirming the profile of the probe that the local monitoring stations had recorded. The vessel appears almost completely inactive.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"whale_probe_communicated"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"whale_probe_communicated"*

## Options (2)

1. Open hailing frequencies.
2. Red alert, weapons online!

## Option 1 of 2: Open hailing frequencies.

Button text key: `STH_federation_story.2204.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.2205](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) after 2 days

### Triggers events

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`)

## Option 2 of 2: Red alert, weapons online!

Button text key: `STH_federation_story.2204.b`

### Effects

- ***Behind the scenes:***
  - **Target "whale probe country":**
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Triggered By (2)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`) - via option 2 "Alert the \[whaleProbeSpawnSystemScienceShip.GetName\], it's already in system."
- [`STH_federation_story.2203`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2203.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`) - from option 1

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`) <- **this event**

## Flags set by this event

`whale_probe_communicated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
