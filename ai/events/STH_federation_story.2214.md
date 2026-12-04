# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2214`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2214](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2214.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The modulation of the sounds transmitted by the alien probe are vaguely familiar to Captain \[whaleProbeDiscoveringScienceShipLeader.GetName\], who is reminded of several ancient Xindi-Aquatic folk tales.

The legends tell of a race of star travellers who swam in the oceans of many worlds, befriending the native races they encountered.

The stories end with a promise to send their 'Ul-tccc-ooo' - a term that loosely translates to 'Golems' - to greet the children of the water-peoples.

\[whaleProbeDiscoveringScienceShipLeader.GetName\] proposes that perhaps the folk tales have an element of truth in them? Regardless, the universal translator proves unable to interpret the song.

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `STH_federation_story.2214.a`

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = 500`
- Set global flag *"xindi_aquatic_whale_probe_interact"*

### Flags set

`xindi_aquatic_whale_probe_interact`

## Triggered By (1)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`) - via option 2 "(Xindi-Aquatic) This sounds familiar..."

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 4: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2214.md) (`STH_federation_story.2214`) <- **this event**

## Flags set by this event

`xindi_aquatic_whale_probe_interact`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
