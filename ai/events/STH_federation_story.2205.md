# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2205`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2205](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2205)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2205.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As the \[whaleProbeDiscoveringScienceShip.GetFleetName\]'s hail is transmitted, the probe appears to spring to life. A signal is returned from the vessel of immense power. Initially the \[whaleProbeDiscoveringScienceShip.GetFleetName\]'s computers are unable to translate the transmission, until the ship's biologist is able to identify the composition of the message as bearing a striking similarity to the sound patterns used by a number of now extinct species of Earth whales.

The strength of the signal registers almost off the scale, with the tactical department concerned by the potential capabilities of the probe should it prove hostile.

## Options (3)

1. Match the whale species against our databanks.
2. (Xindi-Aquatic) This sounds familiar...
3. Red alert, weapons online!

## Option 1 of 3: Match the whale species against our databanks.

Button text key: `STH_federation_story.2205.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.2206](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) after 2 days

### Triggers events

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`)

## Option 2 of 3: (Xindi-Aquatic) This sounds familiar...

Button text key: `STH_federation_story.2205.b`

### Shows if

The option is only shown if:

- Target "whaleProbeDiscoveringScienceShipLeader" exists
- **Target "whaleProbeDiscoveringScienceShipLeader":**
  - Is Species: Xindi Aquatic OR Is Species: Xindi-Aquatic

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.2214](https://www.stnewhorizons.org/ai/events/STH_federation_story.2214.md) after 2 days

### Triggers events

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2214.md) (`STH_federation_story.2214`)

## Option 3 of 3: Red alert, weapons online!

Button text key: `STH_federation_story.2205.c`

### Effects

- **Target "whale probe country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes

## Triggered By (1)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`) - via option 1 "Open hailing frequencies."

## Triggers (2)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`) - from option 1
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2214.md) (`STH_federation_story.2214`) - from option 2

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 4: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
